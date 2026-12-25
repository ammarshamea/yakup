import json
import sys
from pathlib import Path

path = Path(sys.argv[1] if len(sys.argv) > 1 else r"e:\project\yakup\lighthouse-mobile.json")
data = json.loads(path.read_text(encoding="utf-8"))
for key in ["layout-shifts", "layout-shift-elements", "cls-culprits-insight", "non-composited-animations", "unsized-images"]:
    audit = data["audits"].get(key)
    if not audit:
        continue
    print("====", key, audit.get("displayValue"), "score", audit.get("score"))
    print(json.dumps(audit.get("details"), ensure_ascii=False)[:3500])
    print()
