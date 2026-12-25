"""Extract Yakup logo vectors and compress project photos from source PDFs."""

from __future__ import annotations

import os
from pathlib import Path

import fitz
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
BRAND_PDF = Path(
    r"c:\Users\MSI\.cursor\projects\e-project-yakup\attachments"
    r"\f0e95fd0-541a-41cd-9f85-f9eeb70132b8"
    r"\hoc.agency.yakup-brand-identity-2026-12.pdf"
)
PROFILE_PDF = Path(
    r"c:\Users\MSI\.cursor\projects\e-project-yakup\attachments"
    r"\f0e95fd0-541a-41cd-9f85-f9eeb70132b8"
    r"\hoc.agency.yakup-company-profile-2026-12.pdf"
)
PUBLIC = ROOT / "public"
IMG = PUBLIC / "img"
BRAND = PUBLIC / "brand"
EXTRACT = ROOT / "_extract"

RED = "#EF3F3B"
CRIMSON = "#BC202D"
CHARCOAL = "#231F20"
WHITE = "#FFFFFF"


def rgb_hex(fill: tuple[float, float, float] | None) -> str:
    if not fill:
        return CHARCOAL
    r, g, b = (max(0, min(255, round(c * 255))) for c in fill)
    return f"#{r:02X}{g:02X}{b:02X}"


def path_from_drawing(drawing: dict) -> str:
    parts: list[str] = []
    current = None
    for item in drawing["items"]:
        op = item[0]
        if op == "c":
            p1, p2, p3, p4 = item[1], item[2], item[3], item[4]
            if current is None or abs(current.x - p1.x) > 0.05 or abs(current.y - p1.y) > 0.05:
                parts.append(f"M{p1.x:.1f} {p1.y:.1f}")
            parts.append(f"C{p2.x:.1f} {p2.y:.1f} {p3.x:.1f} {p3.y:.1f} {p4.x:.1f} {p4.y:.1f}")
            current = p4
        elif op == "l":
            p1, p2 = item[1], item[2]
            if current is None or abs(current.x - p1.x) > 0.05 or abs(current.y - p1.y) > 0.05:
                parts.append(f"M{p1.x:.1f} {p1.y:.1f}")
            parts.append(f"L{p2.x:.1f} {p2.y:.1f}")
            current = p2
        elif op == "re":
            rect = item[1]
            parts.append(
                f"M{rect.x0:.1f} {rect.y0:.1f}H{rect.x1:.1f}V{rect.y1:.1f}H{rect.x0:.1f}Z"
            )
            current = None
        elif op == "qu":
            quad = item[1]
            pts = [quad.ul, quad.ur, quad.lr, quad.ll]
            parts.append(
                "M{:.1f} {:.1f}L{:.1f} {:.1f}L{:.1f} {:.1f}L{:.1f} {:.1f}Z".format(
                    pts[0].x, pts[0].y, pts[1].x, pts[1].y, pts[2].x, pts[2].y, pts[3].x, pts[3].y
                )
            )
            current = None
    if parts and not parts[-1].endswith("Z"):
        parts.append("Z")
    return "".join(parts)


def collect(page: fitz.Page, indices: range | list[int]) -> list[dict]:
    drawings = page.get_drawings()
    return [drawings[i] for i in indices]


def union_rect(drawings: list[dict]) -> fitz.Rect:
    rect = fitz.Rect(drawings[0]["rect"])
    for drawing in drawings[1:]:
        rect |= drawing["rect"]
    pad = 2
    return fitz.Rect(rect.x0 - pad, rect.y0 - pad, rect.x1 + pad, rect.y1 + pad)


def svg_group(drawings: list[dict], fill: str | None, origin: fitz.Rect, group_id: str) -> str:
    paths = []
    for drawing in drawings:
        color = fill if fill else rgb_hex(drawing.get("fill"))
        paths.append(f'<path fill="{color}" d="{path_from_drawing(drawing)}"/>')
    inner = "".join(paths)
    return f'<g id="{group_id}" transform="translate({-origin.x0:.1f} {-origin.y0:.1f})">{inner}</g>'


def write_svg(path: Path, width: float, height: float, body: str, title: str) -> None:
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width:.1f} {height:.1f}" '
        f'role="img" aria-label="{title}">'
        f"<title>{title}</title>{body}</svg>"
    )
    path.write_text(svg, encoding="utf-8")
    print("wrote", path, path.stat().st_size)


def export_logos() -> None:
    BRAND.mkdir(parents=True, exist_ok=True)
    doc = fitz.open(BRAND_PDF)
    page = doc[2]

    mark_shadow = collect(page, [34, 35, 36, 37, 38])
    mark_face = collect(page, [39, 40, 41])
    wordmark = collect(page, [42, 43, 44, 45, 46, 47, 48])
    arc = collect(page, [49])
    arabic = collect(page, range(50, 62))
    lockup = mark_shadow + mark_face + wordmark + arc + arabic
    origin = union_rect(lockup)
    w, h = origin.width, origin.height

    def lockup_svg(mark_shadow_fill, mark_face_fill, text_fill, title: str) -> str:
        return "".join(
            [
                svg_group(mark_shadow, mark_shadow_fill, origin, "mark-shadow"),
                svg_group(mark_face, mark_face_fill, origin, "mark-face"),
                svg_group(wordmark, text_fill, origin, "wordmark"),
                svg_group(arc, text_fill, origin, "arc"),
                svg_group(arabic, text_fill, origin, "arabic"),
            ]
        )

    write_svg(
        BRAND / "logo-primary.svg",
        w,
        h,
        lockup_svg(CRIMSON, RED, CHARCOAL, "يعقوب للمظلات"),
        "يعقوب للمظلات",
    )
    write_svg(
        BRAND / "logo-reversed.svg",
        w,
        h,
        lockup_svg(CRIMSON, RED, WHITE, "يعقوب للمظلات"),
        "يعقوب للمظلات",
    )
    write_svg(
        BRAND / "logo-white.svg",
        w,
        h,
        lockup_svg(WHITE, WHITE, WHITE, "يعقوب للمظلات"),
        "يعقوب للمظلات",
    )
    write_svg(
        BRAND / "logo-black.svg",
        w,
        h,
        lockup_svg(CHARCOAL, CHARCOAL, CHARCOAL, "يعقوب للمظلات"),
        "يعقوب للمظلات",
    )

    mark_drawings = collect(page, range(159, 167))
    mark_origin = union_rect(mark_drawings)
    mark_body = "".join(
        [
            svg_group(collect(page, range(159, 164)), CRIMSON, mark_origin, "mark-shadow"),
            svg_group(collect(page, range(164, 167)), RED, mark_origin, "mark-face"),
        ]
    )
    write_svg(
        BRAND / "logo-mark.svg",
        mark_origin.width,
        mark_origin.height,
        mark_body,
        "رمز يعقوب للمظلات",
    )

    # Intro SVG keeps original brand colors and named groups for CSS animation.
    intro_body = "".join(
        [
            svg_group(mark_shadow, CRIMSON, origin, "intro-shadow"),
            '<g id="intro-slats">',
            svg_group([mark_face[0]], RED, origin, "slat-1"),
            svg_group([mark_face[1]], RED, origin, "slat-2"),
            svg_group([mark_face[2]], RED, origin, "slat-3"),
            "</g>",
            svg_group(wordmark, WHITE, origin, "intro-wordmark"),
            svg_group(arc, WHITE, origin, "intro-arc"),
            svg_group(arabic, WHITE, origin, "intro-arabic"),
        ]
    )
    write_svg(BRAND / "logo-intro.svg", w, h, intro_body, "يعقوب للمظلات")

    print("logo svgs ready")


def save_variants(src: Path, stem: str, widths: list[int]) -> None:
    im = Image.open(src).convert("RGB")
    for width in widths:
        if im.width < width and width != widths[0]:
            continue
        target_w = min(width, im.width)
        ratio = target_w / im.width
        target_h = max(1, round(im.height * ratio))
        resized = im.resize((target_w, target_h), Image.Resampling.LANCZOS)
        webp = IMG / f"{stem}-{target_w}.webp"
        avif = IMG / f"{stem}-{target_w}.avif"
        resized.save(webp, "WEBP", quality=78, method=6)
        try:
            resized.save(avif, "AVIF", quality=52)
        except Exception as exc:
            print("avif skip", avif, exc)
        print(stem, target_w, "webp", webp.stat().st_size, "avif", avif.stat().st_size if avif.exists() else 0)


def extract_photos() -> None:
    IMG.mkdir(parents=True, exist_ok=True)
    EXTRACT.mkdir(parents=True, exist_ok=True)

    brand = fitz.open(BRAND_PDF)
    profile = fitz.open(PROFILE_PDF)

    sources = {
        "hero-night": brand.extract_image(8)["image"],
        "pergola-night": brand.extract_image(345)["image"],
        "night-wide": profile.extract_image(61)["image"],
        "restaurant": profile.extract_image(53)["image"],
        "restaurant-day": profile.extract_image(53)["image"],
        "aluminum-roof": profile.extract_image(54)["image"],
        "install-team": profile.extract_image(55)["image"],
        "garden-awning": profile.extract_image(62)["image"],
        "carport": profile.extract_image(63)["image"],
        "remote": profile.extract_image(69)["image"],
        "install-field": profile.extract_image(90)["image"],
    }

    widths = {
        "hero-night": [800, 1280, 1920],
        "pergola-night": [640, 1080],
        "night-wide": [640, 1080],
        "restaurant": [640, 1080],
        "restaurant-day": [640, 1080],
        "aluminum-roof": [640, 960],
        "install-team": [540, 800],
        "garden-awning": [540, 800],
        "carport": [540, 800],
        "remote": [540, 800],
        "install-field": [540, 800],
    }

    for stem, blob in sources.items():
        raw = EXTRACT / f"{stem}.bin"
        raw.write_bytes(blob)
        if stem == "restaurant-day":
            im = Image.open(raw).convert("RGB")
            cropped = im.crop((0, 0, im.width, int(im.height * 0.38)))
            cropped_path = EXTRACT / "restaurant-day-crop.jpg"
            cropped.save(cropped_path, "JPEG", quality=90)
            save_variants(cropped_path, stem, widths[stem])
            continue
        save_variants(raw, stem, widths[stem])

    # Open Graph image from hero
    hero = Image.open(EXTRACT / "hero-night.bin").convert("RGB")
    target_ratio = 1200 / 630
    src_ratio = hero.width / hero.height
    if src_ratio > target_ratio:
        new_w = round(hero.height * target_ratio)
        left = (hero.width - new_w) // 2
        crop = hero.crop((left, 0, left + new_w, hero.height))
    else:
        new_h = round(hero.width / target_ratio)
        top = (hero.height - new_h) // 2
        crop = hero.crop((0, top, hero.width, top + new_h))
    og = crop.resize((1200, 630), Image.Resampling.LANCZOS)
    og.save(PUBLIC / "og.jpg", "JPEG", quality=82, optimize=True)
    print("og", (PUBLIC / "og.jpg").stat().st_size)


if __name__ == "__main__":
    export_logos()
    extract_photos()
