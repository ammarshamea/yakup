import json
from pathlib import Path

files = [
    "lighthouse-mobile.json",
    "lighthouse-mobile-2.json",
    "lighthouse-desktop.json",
]

for name in files:
    path = Path(name)
    if not path.exists():
        print(f"MISSING {name}")
        continue
    data = json.loads(path.read_text(encoding="utf-8"))
    cats = data.get("categories", {})
    audits = data.get("audits", {})
    env = data.get("environment", {})
    settings = data.get("configSettings", {})
    print("=" * 60)
    print(name)
    print("formFactor", settings.get("formFactor"), "throttling", settings.get("throttlingMethod"))
    print("benchmarkIndex", env.get("benchmarkIndex"))
    for key in ("performance", "accessibility", "best-practices", "seo"):
        cat = cats.get(key) or {}
        score = cat.get("score")
        print(f"  {key}: {None if score is None else round(score * 100)}")
    for audit_id in (
        "first-contentful-paint",
        "largest-contentful-paint",
        "cumulative-layout-shift",
        "total-blocking-time",
        "speed-index",
        "interactive",
        "total-byte-weight",
    ):
        audit = audits.get(audit_id) or {}
        print(f"  {audit_id}: {audit.get('displayValue')} ({audit.get('numericValue')})")
    metrics = audits.get("metrics", {}).get("details", {}).get("items", [{}])[0]
    print("  observed LCP", metrics.get("observedLargestContentfulPaint"))
    print("  observed FCP", metrics.get("observedFirstContentfulPaint"))
