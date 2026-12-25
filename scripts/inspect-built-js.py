from pathlib import Path
import re

html = Path("out/index.html").read_text(encoding="utf-8")
print("html bytes", Path("out/index.html").stat().st_size)
print("use client leftovers", "LogoIntro" in html)
scripts = re.findall(r'<script[^>]+src="([^"]+)"', html)
print("external scripts", len(scripts))
for src in scripts:
    print(" ", src)
print("inline scripts", html.count("<script"))
print("lightbox hidden", 'class="lightbox"' in html and "hidden" in html)
print("aluminum-roof", html.count("aluminum-roof"))
print("restaurant-day", html.count("restaurant-day"))
print("hero 1280 preload", "/img/hero-night-1280.avif" in html)
chunks = list(Path("out/_next/static/chunks").glob("*.js"))
total = 0
for path in sorted(chunks, key=lambda p: -p.stat().st_size):
    size = path.stat().st_size
    total += size
    print(f"{size:8} {path.name}")
print("js total", total)
