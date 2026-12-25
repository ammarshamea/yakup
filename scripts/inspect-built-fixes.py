from pathlib import Path

html = Path("out/index.html").read_text(encoding="utf-8")
print("decoding sync", html.count('decoding="sync"'))
print("decoding async", html.count('decoding="async"'))
print("menu close", "mobile-nav a" in html)
print("has lightbox hide", "body:has(.lightbox)" in html)
print("skip intro boot", "yakup-intro-seen" in html)
print("hero decoding snippet:")
idx = html.find("hero-night")
print(html[idx : idx + 400] if idx >= 0 else "missing")
