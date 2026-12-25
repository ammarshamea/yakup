import json
import sys
from pathlib import Path

path = Path(sys.argv[1])
if not path.is_absolute():
    path = Path(__file__).resolve().parents[1] / path
data = json.loads(path.read_text(encoding="utf-8"))
audits = data["audits"]

for key in [
    "largest-contentful-paint-element",
    "lcp-discovery-insight",
    "lcp-breakdown-insight",
    "image-delivery-insight",
    "uses-responsive-images",
    "render-blocking-insight",
    "network-dependency-tree-insight",
    "unused-javascript",
    "legacy-javascript",
]:
    audit = audits.get(key)
    if not audit:
        print("MISSING", key)
        continue
    print("====", key, "====")
    print("title:", audit.get("title"))
    print("score:", audit.get("score"), "display:", audit.get("displayValue"))
    details = audit.get("details")
    if details:
        print(json.dumps(details, ensure_ascii=False)[:4000])
    print()
