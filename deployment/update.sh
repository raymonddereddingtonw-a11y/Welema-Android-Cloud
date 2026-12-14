#!/data/data/com.termux/files/usr/bin/bash

set -eu

ROOT="$HOME/WELEMA-MINING"
BACKUP="$ROOT/backups"
DATE="$(date +%Y%m%d_%H%M%S)"

cd "$ROOT" || exit 1
mkdir -p "$BACKUP"

if [ -f project.json ]; then
    cp project.json "$BACKUP/project_$DATE.json"
fi

python - <<'PY'
import json
from pathlib import Path

file = Path("project.json")
data = json.loads(file.read_text(encoding="utf-8"))

assert data["name"] == "Welema Mining"
assert data["algorithm"] == "SHA-256d"

print("Manifesto validado.")
print("Versão:", data["version"])
PY

echo "WELEMA UPDATE MANAGER"
echo "Backup realizado."
echo "Nenhum ficheiro original foi apagado."
echo "Validação concluída."
