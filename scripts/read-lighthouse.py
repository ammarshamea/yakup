import json
import sys
from pathlib import Path

path = Path(sys.argv[1] if len(sys.argv) > 1 else "lighthouse-mobile.json")
if not path.is_absolute():
    path = Path(__file__).resolve().parents[1] / path
data = json.loads(path.read_text(encoding="utf-8"))
cats = data.get("categories") or {}
audits = data["audits"]

def score(name):
    cat = cats.get(name)
    if not cat or cat.get("score") is None:
        return None
    return round(cat["score"] * 100)

print("file", path.name)
print("categories", list(cats))
print("perf", score("performance"))
print("a11y", score("accessibility"))
print("bp", score("best-practices"))
print("seo", score("seo"))
for key in [
    "largest-contentful-paint",
    "cumulative-layout-shift",
    "interactive",
    "total-blocking-time",
    "speed-index",
    "first-contentful-paint",
    "max-potential-fid",
    "total-byte-weight",
    "bootup-time",
    "unused-javascript",
    "render-blocking-resources",
    "uses-responsive-images",
    "offscreen-images",
    "modern-image-formats",
    "uses-optimized-images",
    "font-display",
    "largest-contentful-paint-element",
    "layout-shifts",
    "cls-culprits-insight",
    "lcp-discovery-insight",
    "network-dependency-tree-insight",
]:
    audit = audits.get(key)
    if not audit:
        continue
    print(
        f"{key}: score={audit.get('score')} value={audit.get('displayValue')} numeric={audit.get('numericValue')}"
    )

print("--- failed ---")
for key, audit in audits.items():
    mode = audit.get("scoreDisplayMode")
    sc = audit.get("score")
    if sc is not None and sc < 1 and mode in {"binary", "numeric", "metricSavings"}:
        print(f"{key}: {audit.get('title')} | {audit.get('displayValue')}")
