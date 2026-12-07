import json
import subprocess
import sys
import webbrowser
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from time import perf_counter
from uuid import uuid4


ROOT = Path(__file__).resolve().parent
ALLOWED_DURATIONS = {300, 600, 1000}
ALLOWED_DISTRIBUTIONS = {"uniform", "hotspot"}


class Handler(SimpleHTTPRequestHandler):
    def send_json(self, status: int, data: dict) -> None:
        payload = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def do_POST(self) -> None:
        if self.path.rstrip("/") != "/api/benchmark":
            self.send_json(404, {"error": "Rota de benchmark não encontrada"})
            return

        try:
            size = int(self.headers.get("Content-Length", "0"))
            data = json.loads(self.rfile.read(size))
            threads = int(data["threads"])
            read_ratio = int(data["readRatio"])
            distribution = str(data["distribution"])
            operation_span = int(data["operationSpan"])
            duration = int(data["duration"])

            if not 1 <= threads <= 16:
                raise ValueError("Threads deve estar entre 1 e 16")
            if not 20 <= read_ratio <= 95:
                raise ValueError("Leitura deve estar entre 20% e 95%")
            if distribution not in ALLOWED_DISTRIBUTIONS:
                raise ValueError("Distribuição inválida")
            if not 1 <= operation_span <= 512:
                raise ValueError("Tamanho da operação deve estar entre 1 e 512")
            if duration not in ALLOWED_DURATIONS:
                raise ValueError("Duração inválida")

            command = [
                "java",
                "-cp",
                str(ROOT),
                "LiveBenchmark",
                str(threads),
                str(read_ratio),
                distribution,
                str(operation_span),
                str(duration),
            ]
            execution_id = uuid4().hex[:8].upper()
            started_at = datetime.now(timezone.utc)
            started_timer = perf_counter()
            process = subprocess.run(
                command,
                cwd=ROOT,
                capture_output=True,
                text=True,
                timeout=45,
                check=False,
            )
            if process.returncode:
                raise RuntimeError(process.stderr.strip() or "Falha no benchmark Java")
            result = json.loads(process.stdout.strip().splitlines()[-1])
            finished_at = datetime.now(timezone.utc)
            result["execution"] = {
                "id": execution_id,
                "startedAt": started_at.isoformat().replace("+00:00", "Z"),
                "finishedAt": finished_at.isoformat().replace("+00:00", "Z"),
                "elapsedMs": round((perf_counter() - started_timer) * 1000),
                "command": "java LiveBenchmark " + " ".join(command[4:]),
                "freshRun": True,
            }
            self.send_json(200, result)
        except (KeyError, TypeError, ValueError, json.JSONDecodeError) as error:
            self.send_json(400, {"error": str(error)})
        except subprocess.TimeoutExpired:
            self.send_json(504, {"error": "O benchmark excedeu o tempo limite"})
        except Exception as error:
            self.send_json(500, {"error": str(error)})

    def end_headers(self) -> None:
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def log_message(self, format_string: str, *args) -> None:
        print(format_string % args)


def main() -> None:
    import os

    os.chdir(ROOT)
    arguments = [argument for argument in sys.argv[1:] if argument != "--no-browser"]
    port = int(arguments[0]) if arguments else 8765
    try:
        server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    except OSError:
        print(f"A porta {port} já está em uso. Feche a janela antiga do servidor e tente novamente.")
        raise SystemExit(1)

    url = f"http://localhost:{port}"
    print(f"Bancada de IA disponível em {url}")
    if "--no-browser" not in sys.argv:
        webbrowser.open(url)
    server.serve_forever()


if __name__ == "__main__":
    main()
