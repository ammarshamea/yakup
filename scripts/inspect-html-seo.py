from pathlib import Path

html = Path("out/index.html").read_text(encoding="utf-8")
for needle in (
    "LocalBusiness",
    "FAQPage",
    "aggregateRating",
    "application/ld+json",
    "Cairo Fallback",
    "size-adjust",
    "canonical",
    "lang=\"ar\"",
    "dir=\"rtl\"",
    "restaurant-day",
    "intro-slats",
    "wa.me/963969824071",
):
    print(f"{needle}: {html.count(needle)}")
