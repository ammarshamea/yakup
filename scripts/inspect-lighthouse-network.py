import json
from pathlib import Path

data = json.loads(Path("lighthouse-mobile.json").read_text(encoding="utf-8"))
audits = data["audits"]
net = audits.get("network-requests", {}).get("details", {}).get("items", [])
print("requests", len(net))
for item in sorted(net, key=lambda x: -(x.get("transferSize") or 0)):
    size = item.get("transferSize") or 0
    print(f"{size:8} {item.get('resourceType','?'):10} {item.get('url','')[-100:]}")
print("byte-weight", audits.get("total-byte-weight", {}).get("numericValue"))
print("bootup", audits.get("bootup-time", {}).get("displayValue"))
print("mainthread", audits.get("mainthread-work-breakdown", {}).get("displayValue"))
print("render-blocking", audits.get("render-blocking-resources", {}).get("displayValue"), audits.get("render-blocking-resources", {}).get("score"))
lcp = audits.get("largest-contentful-paint-element") or {}
print("lcp score", lcp.get("score"), lcp.get("displayValue"))
items = (lcp.get("details") or {}).get("items") or []
if items:
    node = items[0].get("node") or items[0]
    print("lcp node", json.dumps(node, ensure_ascii=False)[:600])
diag = audits.get("diagnostics", {}).get("details", {}).get("items", [{}])[0]
print("doc transfer", diag.get("mainDocumentTransferSize"), "requests", diag.get("numRequests"))
metrics = audits.get("metrics", {}).get("details", {}).get("items", [{}])[0]
for k in (
    "observedLargestContentfulPaint",
    "observedFirstContentfulPaint",
    "observedLoad",
    "observedDomContentLoaded",
    "observedSpeedIndex",
):
    print(k, metrics.get(k))
print("benchmark", data.get("environment", {}).get("benchmarkIndex"))
