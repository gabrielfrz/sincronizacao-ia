import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.SplittableRandom;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.locks.ReentrantReadWriteLock;
import java.util.concurrent.locks.StampedLock;

public final class LiveBenchmark {
    private static final int STRIPES = 64;
    private static final int KEY_SPACE = 16_384;
    private static final int SAMPLE_EVERY = 256;
    private static final int MAX_SAMPLES_PER_THREAD = 20_000;
    private static final int WARMUP_MILLIS = 120;

    private interface Store {
        int read(int key);
        void write(int key, int delta);
    }

    private abstract static class AbstractStore implements Store {
        final int[] values = new int[KEY_SPACE];
        final int operationSpan;

        AbstractStore(int operationSpan) {
            this.operationSpan = operationSpan;
        }

        int stripe(int key) {
            return Math.floorMod(key, STRIPES);
        }

        int sumValues(int key) {
            int sum = 0;
            for (int offset = 0; offset < operationSpan; offset++) {
                int index = Math.floorMod(key + offset * STRIPES, values.length);
                sum += values[index];
            }
            return sum;
        }

        void addValues(int key, int delta) {
            for (int offset = 0; offset < operationSpan; offset++) {
                int index = Math.floorMod(key + offset * STRIPES, values.length);
                values[index] += delta;
            }
        }
    }

    private static final class MonitorStore extends AbstractStore {
        private final Object[] locks = new Object[STRIPES];

        MonitorStore(int operationSpan) {
            super(operationSpan);
            Arrays.setAll(locks, ignored -> new Object());
        }

        public int read(int key) {
            synchronized (locks[stripe(key)]) {
                return sumValues(key);
            }
        }

        public void write(int key, int delta) {
            synchronized (locks[stripe(key)]) {
                addValues(key, delta);
            }
        }
    }

    private static final class ReadWriteStore extends AbstractStore {
        private final ReentrantReadWriteLock[] locks = new ReentrantReadWriteLock[STRIPES];

        ReadWriteStore(int operationSpan) {
            super(operationSpan);
            Arrays.setAll(locks, ignored -> new ReentrantReadWriteLock());
        }

        public int read(int key) {
            ReentrantReadWriteLock lock = locks[stripe(key)];
            lock.readLock().lock();
            try {
                return sumValues(key);
            } finally {
                lock.readLock().unlock();
            }
        }

        public void write(int key, int delta) {
            ReentrantReadWriteLock lock = locks[stripe(key)];
            lock.writeLock().lock();
            try {
                addValues(key, delta);
            } finally {
                lock.writeLock().unlock();
            }
        }
    }

    private static final class StampedStore extends AbstractStore {
        private final StampedLock[] locks = new StampedLock[STRIPES];

        StampedStore(int operationSpan) {
            super(operationSpan);
            Arrays.setAll(locks, ignored -> new StampedLock());
        }

        public int read(int key) {
            StampedLock lock = locks[stripe(key)];
            long stamp = lock.tryOptimisticRead();
            int value = sumValues(key);
            if (!lock.validate(stamp)) {
                stamp = lock.readLock();
                try {
                    value = sumValues(key);
                } finally {
                    lock.unlockRead(stamp);
                }
            }
            return value;
        }

        public void write(int key, int delta) {
            StampedLock lock = locks[stripe(key)];
            long stamp = lock.writeLock();
            try {
                addValues(key, delta);
            } finally {
                lock.unlockWrite(stamp);
            }
        }
    }

    private record Result(long operations, double throughput, double p95LatencyUs, int errors) {}

    private static Store newStore(String strategy, int operationSpan) {
        return switch (strategy) {
            case "monitor" -> new MonitorStore(operationSpan);
            case "rw_lock" -> new ReadWriteStore(operationSpan);
            case "stamped_lock" -> new StampedStore(operationSpan);
            default -> throw new IllegalArgumentException("Estratégia desconhecida: " + strategy);
        };
    }

    private static int chooseKey(SplittableRandom random, String distribution) {
        if ("hotspot".equals(distribution) && random.nextDouble() < 0.99) {
            return 0;
        }
        return random.nextInt(KEY_SPACE);
    }

    private static Result runOnce(
            String strategy,
            int threads,
            double readRatio,
            String distribution,
            int operationSpan,
            int durationMillis,
            long seed,
            boolean sampleLatency) throws InterruptedException {

        Store store = newStore(strategy, operationSpan);
        ExecutorService pool = Executors.newFixedThreadPool(threads);
        CountDownLatch ready = new CountDownLatch(threads);
        CountDownLatch start = new CountDownLatch(1);
        CountDownLatch done = new CountDownLatch(threads);
        AtomicInteger errors = new AtomicInteger();
        long[] operationCounts = new long[threads];
        long[][] latencySamples = sampleLatency
                ? new long[threads][MAX_SAMPLES_PER_THREAD]
                : new long[threads][0];
        int[] sampleCounts = new int[threads];
        long[] deadlineNanos = new long[1];

        for (int worker = 0; worker < threads; worker++) {
            final int workerId = worker;
            pool.submit(() -> {
                SplittableRandom random = new SplittableRandom(seed + workerId * 1_000_003L);
                ready.countDown();
                try {
                    start.await();
                    int checksum = 0;
                    long localOperations = 0;
                    int localSamples = 0;
                    while (System.nanoTime() < deadlineNanos[0]) {
                        int key = chooseKey(random, distribution);
                        boolean read = random.nextDouble() < readRatio;
                        boolean measure = sampleLatency
                                && localOperations % SAMPLE_EVERY == 0
                                && localSamples < MAX_SAMPLES_PER_THREAD;
                        long before = measure ? System.nanoTime() : 0;
                        if (read) {
                            checksum ^= store.read(key);
                        } else {
                            store.write(key, 1);
                        }
                        if (measure) {
                            latencySamples[workerId][localSamples++] = System.nanoTime() - before;
                        }
                        localOperations++;
                    }
                    operationCounts[workerId] = localOperations;
                    sampleCounts[workerId] = localSamples;
                    if (checksum == Integer.MIN_VALUE) {
                        System.out.print("");
                    }
                } catch (Throwable failure) {
                    errors.incrementAndGet();
                } finally {
                    done.countDown();
                }
            });
        }

        ready.await();
        long started = System.nanoTime();
        deadlineNanos[0] = started + TimeUnit.MILLISECONDS.toNanos(durationMillis);
        start.countDown();
        done.await();
        double elapsedSeconds = (System.nanoTime() - started) / 1_000_000_000.0;
        pool.shutdown();
        pool.awaitTermination(1, TimeUnit.MINUTES);

        int usedSamples = Arrays.stream(sampleCounts).sum();
        double p95LatencyUs = 0;
        if (usedSamples > 0) {
            long[] samples = new long[usedSamples];
            int destination = 0;
            for (int worker = 0; worker < threads; worker++) {
                System.arraycopy(latencySamples[worker], 0, samples, destination, sampleCounts[worker]);
                destination += sampleCounts[worker];
            }
            Arrays.sort(samples);
            int p95Index = Math.min(samples.length - 1, (int) Math.ceil(samples.length * 0.95) - 1);
            p95LatencyUs = samples[p95Index] / 1_000.0;
        }

        long operations = Arrays.stream(operationCounts).sum();
        return new Result(operations, operations / elapsedSeconds, p95LatencyUs, errors.get());
    }

    private static String jsonText(String value) {
        return value.replace("\\", "\\\\").replace("\"", "\\\"");
    }

    public static void main(String[] args) throws Exception {
        if (args.length != 5) {
            throw new IllegalArgumentException(
                    "Uso: LiveBenchmark <threads> <leitura%> <uniform|hotspot> <operationSpan> <duraçãoMs>");
        }
        Locale.setDefault(Locale.US);
        int threads = Integer.parseInt(args[0]);
        int readsPercent = Integer.parseInt(args[1]);
        String distribution = args[2];
        int operationSpan = Integer.parseInt(args[3]);
        int durationMillis = Integer.parseInt(args[4]);
        double readRatio = readsPercent / 100.0;
        String[] strategies = {"monitor", "rw_lock", "stamped_lock"};
        Map<String, Result> results = new LinkedHashMap<>();
        long seed = 20_261_206L + threads * 10_000L + readsPercent + operationSpan * 101L;

        for (String strategy : strategies) {
            runOnce(strategy, threads, readRatio, distribution, operationSpan, WARMUP_MILLIS, seed, false);
            results.put(
                    strategy,
                    runOnce(strategy, threads, readRatio, distribution, operationSpan, durationMillis, seed, true));
        }

        String machine = System.getProperty("os.name") + " | "
                + Runtime.getRuntime().availableProcessors() + " CPUs | Java "
                + System.getProperty("java.version");
        StringBuilder json = new StringBuilder();
        json.append("{\"machine\":\"").append(jsonText(machine)).append("\",");
        json.append("\"parameters\":{")
                .append("\"threads\":").append(threads).append(',')
                .append("\"readRatio\":").append(String.format(Locale.US, "%.4f", readRatio)).append(',')
                .append("\"distribution\":\"").append(distribution).append("\",")
                .append("\"operationSpan\":").append(operationSpan).append("},");
        json.append("\"results\":{");
        for (int index = 0; index < strategies.length; index++) {
            String strategy = strategies[index];
            Result result = results.get(strategy);
            if (index > 0) json.append(',');
            json.append('\"').append(strategy).append("\":{")
                    .append("\"throughput\":").append(String.format(Locale.US, "%.3f", result.throughput())).append(',')
                    .append("\"p95LatencyUs\":").append(String.format(Locale.US, "%.3f", result.p95LatencyUs())).append(',')
                    .append("\"operations\":").append(result.operations()).append(',')
                    .append("\"errors\":").append(result.errors())
                    .append('}');
        }
        json.append("}}");
        System.out.println(json);
    }
}
