from pathlib import Path
import re

html = Path("out/index.html").read_text(encoding="utf-8")
i = html.find("@font-face")
print(html[i : i + 2200])
print("---PRELOAD---")
for tag in re.findall(r"<link rel=\"preload\"[^>]*>", html):
    print(tag)
print("---STYLE COUNT---", html.count("<style"))
print("---CSS LINK---", "stylesheet" in html)
print("html bytes", Path("out/index.html").stat().st_size)
