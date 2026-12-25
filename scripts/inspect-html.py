from pathlib import Path
import gzip

html = Path("out/index.html").read_text(encoding="utf-8")
raw = Path("out/index.html").read_bytes()
print("html bytes", len(raw), "gzip", len(gzip.compress(raw)))
print("inline style", "<style" in html)
print("css link", 'rel="stylesheet"' in html)
print("restaurant-day", "restaurant-day" in html)
print("intro-slats", "intro-slats" in html)
print("slat-1", 'id="slat-1"' in html)
print("dir ltr social", 'dir="ltr"' in html)
print("hero preload 800 media", 'hero-night-800.avif" type="image/avif" media=' in html or "max-width: 900px" in html)
print("skip-intro boot", "yakup-intro-seen" in html)
print("LocalBusiness", "LocalBusiness" in html)
print("FAQPage", "FAQPage" in html)
print("aggregateRating", "aggregateRating" in html)
print("lang dir", 'lang="ar"' in html, 'dir="rtl"' in html)
