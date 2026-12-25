import json
from pathlib import Path

data = json.loads(Path(r"e:\project\yakup\lighthouse-mobile-nointro.json").read_text(encoding="utf-8"))
audit = data["audits"]["mainthread-work-breakdown"]
print(audit.get("displayValue"))
print(json.dumps(audit.get("details"), ensure_ascii=False)[:3000])
print("--- boot ---")
boot = data["audits"]["bootup-time"]
print(boot.get("displayValue"))
print(json.dumps(boot.get("details"), ensure_ascii=False)[:2500])
print("--- lcp element ---")
print(json.dumps(data["audits"]["largest-contentful-paint-element"].get("details"), ensure_ascii=False)[:2500])
