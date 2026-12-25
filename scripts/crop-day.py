from pathlib import Path
from PIL import Image

src = Path("_extract/restaurant.bin")
im = Image.open(src).convert("RGB")
print("size", im.size)
# Keep the daytime pergola ceiling and linear lights; drop the presenter.
crop = im.crop((0, 0, im.width, int(im.height * 0.38)))
out = Path("_extract/restaurant-day-preview.jpg")
crop.save(out, "JPEG", quality=85)
print("crop", crop.size, out)
