import json
from pathlib import Path

for name in ("lighthouse-mobile-devtools.json", "lighthouse-desktop.json", "lighthouse-mobile.json"):
    data = json.loads(Path(name).read_text(encoding="utf-8"))
    print("=" * 40, name)
    bp = data["categories"]["best-practices"]
    print("bp", round(bp["score"] * 100))
    for ref in bp.get("auditRefs", []):
        audit = data["audits"].get(ref["id"], {})
        score = audit.get("score")
        if score is not None and score < 1:
            print(" ", ref["id"], score, audit.get("title"), audit.get("displayValue"))
