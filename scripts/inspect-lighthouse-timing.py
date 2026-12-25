import json
from pathlib import Path

data = json.loads(Path("lighthouse-mobile.json").read_text(encoding="utf-8"))
audits = data["audits"]
items = audits.get("network-requests", {}).get("details", {}).get("items", [])
print("start  end    dur   pri        size  type     url")
for item in sorted(items, key=lambda x: x.get("networkRequestTime") or 0):
    start = item.get("networkRequestTime") or 0
    end = item.get("networkEndTime") or 0
    print(
        f"{start:6.0f} {end:6.0f} {end-start:6.0f} {str(item.get('priority','')):10} "
        f"{item.get('transferSize') or 0:6} {str(item.get('resourceType','')):8} {item.get('url','')[-70:]}"
    )
print("lcp", audits["largest-contentful-paint"]["numericValue"])
print("observed", audits["metrics"]["details"]["items"][0].get("observedLargestContentfulPaint"))
print("diagnostics", audits.get("diagnostics", {}).get("details", {}).get("items", [{}])[0])
lcp_breakdown = audits.get("largest-contentful-paint-element")
print("lcp audit keys", list((audits.get("largest-contentful-paint") or {}).keys())[:12])
for key in (
    "largest-contentful-paint",
    "first-contentful-paint",
    "speed-index",
    "interactive",
    "total-blocking-time",
    "max-potential-fid",
):
    audit = audits.get(key) or {}
    print(key, "score", audit.get("score"), audit.get("displayValue"))
