from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlparse
import json
import time

ROOT = Path(__file__).resolve().parents[1]
FRONTEND = ROOT / "frontend"
PORT = 18760

class WelemaHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(FRONTEND), **kwargs)

    def do_GET(self):
        path = urlparse(self.path).path

        if path == "/health":
            return self.send_json({
                "service": "WELEMA MINING",
                "status": "ONLINE"
            })

        if path == "/api/status":
            return self.send_json({
                "timestamp": time.time(),
                "hashrate": "NÃO MEDIDO",
                "engine": "NOT_CONFIGURED",
                "blockchain": "NOT_CONNECTED",
                "target": "3 EH/s",
                "message": "Infraestrutura inicial. Nenhuma mineração confirmada."
            })

        if path == "/":
            self.path = "/index.html"

        return super().do_GET()

    def send_json(self, data):
        body = json.dumps(data, ensure_ascii=False).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

if __name__ == "__main__":
    print("WELEMA MINING")
    print(f"Servidor: http://127.0.0.1:{PORT}")
    print("Parar: CTRL+C")
    server = ThreadingHTTPServer(("127.0.0.1", PORT), WelemaHandler)
    server.serve_forever()
