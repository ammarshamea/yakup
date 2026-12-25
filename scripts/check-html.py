from pathlib import Path

h = Path(r"e:\project\yakup\out\index.html").read_text(encoding="utf-8")
print("intro class", 'class="intro"' in h)
print("boot skip logic", "yakup-intro-seen" in h and "prefers-reduced-motion" in h)
print("always skip", 'classList.add("skip-intro")}}catch' in h and "yakup-intro-seen" not in h)
print("pattern", "pattern-mark.svg" in Path(r"e:\project\yakup\out\_next\static\chunks").joinpath(
    next(Path(r"e:\project\yakup\out\_next\static\chunks").glob("*.css")).name
).read_text(encoding="utf-8") or "pattern-mark" in h)
css = next(Path(r"e:\project\yakup\out\_next\static\chunks").glob("*.css")).read_text(encoding="utf-8")
print("css pattern", "pattern-mark.svg" in css)
print("css blur", "backdrop-filter" in css)
print("hero preload", 'href="/img/hero-night-800.avif"' in h)
