from pathlib import Path

svg = Path("public/brand/logo-intro.svg").read_text(encoding="utf-8")
for name in (
    "intro-shadow",
    "intro-slats",
    "slat-1",
    "slat-2",
    "slat-3",
    "intro-wordmark",
    "intro-arc",
    "intro-arabic",
):
    print(name, f'id="{name}"' in svg)
print("bytes", Path("public/brand/logo-intro.svg").stat().st_size)
print("reversed", Path("public/brand/logo-reversed.svg").stat().st_size)
