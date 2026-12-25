import json
from pathlib import Path

data = json.loads(Path("lighthouse-mobile-devtools.json").read_text(encoding="utf-8"))
audit = data["audits"].get("errors-in-console", {})
print(audit.get("title"), audit.get("score"))
details = audit.get("details") or {}
for item in details.get("items") or []:
    print(item)
