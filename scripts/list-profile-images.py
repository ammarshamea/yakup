import fitz
from pathlib import Path

pdf = fitz.open(
    r"c:\Users\MSI\.cursor\projects\e-project-yakup\attachments\f0e95fd0-541a-41cd-9f85-f9eeb70132b8\hoc.agency.yakup-company-profile-2026-12.pdf"
)
out = Path(r"e:\project\yakup\_extract\profile-images")
out.mkdir(parents=True, exist_ok=True)

seen = set()
for page_index, page in enumerate(pdf, start=1):
    print(f"PAGE {page_index}")
    for img in page.get_images(full=True):
        xref = img[0]
        w, h = img[2], img[3]
        print(f"  xref={xref} {w}x{h} bpc={img[4]} cs={img[5]}")
        if xref in seen:
            continue
        seen.add(xref)
        info = pdf.extract_image(xref)
        ext = info["ext"]
        path = out / f"p{page_index:02d}-x{xref}-{w}x{h}.{ext}"
        path.write_bytes(info["image"])
