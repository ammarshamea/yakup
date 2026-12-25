import json
import sys
from pathlib import Path

path = Path(sys.argv[1])
if not path.is_absolute():
    path = Path(__file__).resolve().parents[1] / path
data = json.loads(path.read_text(encoding="utf-8"))
audits = data["audits"]
metrics = audits.get("metrics", {}).get("details", {}).get("items", [{}])[0]
keys = [
    "observedFirstContentfulPaint",
    "observedLargestContentfulPaint",
    "observedSpeedIndex",
    "observedCumulativeLayoutShift",
    "observedLoad",
    "observedDomContentLoaded",
    "observedFirstMeaningfulPaint",
    "largestContentfulPaint",
    "firstContentfulPaint",
    "speedIndex",
    "interactive",
    "totalBlockingTime",
]
for key in keys:
    if key in metrics:
        print(f"{key}: {metrics[key]}")
print("throttling", data.get("configSettings", {}).get("throttling"))
print("formFactor", data.get("configSettings", {}).get("formFactor"))
