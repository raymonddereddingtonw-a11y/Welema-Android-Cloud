import os
from http.server import ThreadingHTTPServer
from server import WelemaHandler

PORT = int(os.environ.get("PORT", "8080"))

print("WELEMA MINING - CLOUD")
print(f"Porta: {PORT}")

server = ThreadingHTTPServer(
    ("0.0.0.0", PORT),
    WelemaHandler
)

server.serve_forever()
