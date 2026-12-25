import json
from pathlib import Path

for name in ("lighthouse-mobile.json", "lighthouse-mobile-2.json", "lighthouse-desktop.json"):
    data = json.loads(Path(name).read_text(encoding="utf-8"))
    audits = data["audits"]
    print("=" * 60)
    print(name)
    boot = audits.get("bootup-time", {})
    print("bootup", boot.get("displayValue"), "score", boot.get("score"))
    for item in (boot.get("details") or {}).get("items") or []:
        print(f"  {item.get('total', 0):7.1f}ms scripting={item.get('scripting', 0):6.1f} {str(item.get('url', ''))[-80:]}")
    unused = audits.get("unused-javascript", {})
    print("unused-js", unused.get("displayValue"), "score", unused.get("score"))
    cls = audits.get("layout-shifts", {}) or audits.get("cumulative-layout-shift", {})
    print("cls audit", audits.get("cumulative-layout-shift", {}).get("displayValue"))
    shifts = audits.get("layout-shifts", {})
    print("layout-shifts", shifts.get("displayValue"), shifts.get("score"))
    for item in (shifts.get("details") or {}).get("items") or []:
        node = item.get("node") or {}
        print("  shift", item.get("score"), node.get("snippet") or node.get("nodeLabel") or item)
    long_tasks = audits.get("long-tasks", {})
    print("long-tasks", long_tasks.get("displayValue"))
    for item in ((long_tasks.get("details") or {}).get("items") or [])[:8]:
        print("  task", item.get("duration"), str(item.get("url", ""))[-70:])
    main = audits.get("mainthread-work-breakdown", {})
    print("mainthread", main.get("displayValue"))
    for item in (main.get("details") or {}).get("items") or []:
        print(f"  {item.get('duration', 0):7.1f} {item.get('groupLabel')}")
    print("dom-size", audits.get("dom-size", {}).get("displayValue"))
    print("font-display", audits.get("font-display", {}).get("score"))
    print("uses-rel-preconnect", audits.get("uses-rel-preconnect", {}).get("score"))
    third = audits.get("third-party-summary", {})
    print("third-party", third.get("displayValue"))
