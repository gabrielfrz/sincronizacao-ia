import java.util.*;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.locks.*;

public class LiveBenchmark {
  static final int KEYS=50_000;
  interface Index{Integer get(int k);void put(int k,int v);}
  static TreeMap<Integer,Integer> seeded(){TreeMap<Integer,Integer> m=new TreeMap<>();for(int i=0;i<KEYS;i++)m.put(i,i);return m;}
  static class Monitor implements Index{final TreeMap<Integer,Integer> m=seeded();public synchronized Integer get(int k){return m.get(k);}public synchronized void put(int k,int v){m.put(k,v);}}
  static class RW implements Index{final TreeMap<Integer,Integer> m=seeded();final ReentrantReadWriteLock l=new ReentrantReadWriteLock();public Integer get(int k){l.readLock().lock();try{return m.get(k);}finally{l.readLock().unlock();}}public void put(int k,int v){l.writeLock().lock();try{m.put(k,v);}finally{l.writeLock().unlock();}}}
  static class Stamped implements Index{final TreeMap<Integer,Integer> m=seeded();final StampedLock l=new StampedLock();public Integer get(int k){long s=l.readLock();try{return m.get(k);}finally{l.unlockRead(s);}}public void put(int k,int v){long s=l.writeLock();try{m.put(k,v);}finally{l.unlockWrite(s);}}}
  static Index make(String s){return switch(s){case"monitor"->new Monitor();case"rw_lock"->new RW();default->new Stamped();};}
  static int key(Random r,String d){if(d.equals("hotspot")&&r.nextDouble()<.8)return r.nextInt(KEYS/100);return r.nextInt(KEYS);}
  static double run(String strategy,int threads,int reads,String dist,long ms,long seed)throws Exception{
    Index index=make(strategy);CountDownLatch ready=new CountDownLatch(threads),start=new CountDownLatch(1);AtomicLong ops=new AtomicLong();Thread[] ws=new Thread[threads];
    for(int t=0;t<threads;t++){final int id=t;ws[t]=new Thread(()->{Random r=new Random(seed+id*1_000_003L);long local=0;ready.countDown();try{start.await();}catch(Exception e){return;}long end=System.nanoTime()+ms*1_000_000L;while(System.nanoTime()<end){int k=key(r,dist);if(r.nextInt(100)<reads)index.get(k);else index.put(k,k);local++;}ops.addAndGet(local);});ws[t].start();}
    ready.await();long begin=System.nanoTime();start.countDown();for(Thread w:ws)w.join();double seconds=(System.nanoTime()-begin)/1e9;return ops.get()/seconds;
  }
  public static void main(String[] a)throws Exception{
    int threads=Integer.parseInt(a[0]),reads=Integer.parseInt(a[1]);String dist=a[2];long ms=Long.parseLong(a[3]);String[] ss={"monitor","rw_lock","stamped_lock"};Map<String,Double> out=new LinkedHashMap<>();long seed=20261202L;
    for(String s:ss){run(s,threads,reads,dist,120,seed);out.put(s,run(s,threads,reads,dist,ms,seed));}
    String machine=System.getProperty("os.name")+" | "+Runtime.getRuntime().availableProcessors()+" CPUs | Java "+System.getProperty("java.version");
    System.out.printf(Locale.US,"{\"machine\":\"%s\",\"results\":{\"monitor\":{\"throughput\":%.3f},\"rw_lock\":{\"throughput\":%.3f},\"stamped_lock\":{\"throughput\":%.3f}}}%n",machine.replace("\\","\\\\").replace("\"","\\\""),out.get("monitor"),out.get("rw_lock"),out.get("stamped_lock"));
  }
}
