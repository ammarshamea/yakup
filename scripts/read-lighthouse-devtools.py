import json
from pathlib import Path

path = Path("lighthouse-mobile-devtools.json")
data = json.loads(path.read_text(encoding="utf-8"))
cats = data.get("categories", {})
audits = data.get("audits", {})
settings = data.get("configSettings", {})
print("formFactor", settings.get("formFactor"), "throttling", settings.get("throttlingMethod"))
print("benchmarkIndex", data.get("environment", {}).get("benchmarkIndex"))
for key in ("performance", "accessibility", "best-practices", "seo"):
    score = (cats.get(key) or {}).get("score")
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
