import json,subprocess,sys,webbrowser
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path

ROOT=Path(__file__).resolve().parent
class Handler(SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path.rstrip("/")!="/api/benchmark":
            payload=json.dumps({"error":"Rota de benchmark não encontrada"},ensure_ascii=False).encode()
            self.send_response(404);self.send_header("Content-Type","application/json; charset=utf-8");self.send_header("Content-Length",str(len(payload)));self.end_headers();self.wfile.write(payload);return
        try:
            size=int(self.headers.get("Content-Length","0")); data=json.loads(self.rfile.read(size))
            threads=int(data["threads"]); read=int(data["readRatio"]); dist=data["distribution"]; duration=int(data["duration"])
            if threads not in (1,2,4,8,12) or read not in (50,80,95) or dist not in ("uniform","hotspot") or duration not in (300,600,1000): raise ValueError("Parâmetros inválidos")
            proc=subprocess.run(["java","-cp",str(ROOT),"LiveBenchmark",str(threads),str(read),dist,str(duration)],cwd=ROOT,capture_output=True,text=True,timeout=30)
            if proc.returncode: raise RuntimeError(proc.stderr.strip() or "Falha no Java")
            payload=proc.stdout.strip().splitlines()[-1].encode()
            self.send_response(200);self.send_header("Content-Type","application/json; charset=utf-8");self.send_header("Content-Length",str(len(payload)));self.end_headers();self.wfile.write(payload)
        except Exception as exc:
            payload=json.dumps({"error":str(exc)},ensure_ascii=False).encode()
            self.send_response(500);self.send_header("Content-Type","application/json; charset=utf-8");self.send_header("Content-Length",str(len(payload)));self.end_headers();self.wfile.write(payload)
    def log_message(self,fmt,*args): print(fmt%args)
if __name__=="__main__":
    import os;os.chdir(ROOT);port=int(sys.argv[1]) if len(sys.argv)>1 else 8765
    try:
        server=ThreadingHTTPServer(("127.0.0.1",port),Handler)
    except OSError:
        print(f"A porta {port} já está em uso. Feche a janela antiga do servidor e tente novamente.")
        raise SystemExit(1)
    url=f"http://localhost:{port}"
    print(f"Bancada disponível em {url}")
    webbrowser.open(url)
    server.serve_forever()
