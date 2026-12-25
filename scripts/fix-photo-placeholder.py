from pathlib import Path

path = Path("src/components/Photo.tsx")
text = path.read_text(encoding="utf-8")
old = '''  const placeholder =
    "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%271%27 height=%271%27/%3E";
'''
new = '''  const placeholder =
    "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
'''
if old not in text:
    raise SystemExit("placeholder block not found")
path.write_text(text.replace(old, new, 1), encoding="utf-8")
print("updated")
