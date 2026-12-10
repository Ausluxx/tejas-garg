"""Rebuild every web image from the originals in ../New things.

Run from the v2 folder:   python tools/images.py
Originals are never modified. To swap a photo, replace the source file (or
change its entry below) and run this again.
"""
import os, sys
from PIL import Image, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.normpath(os.path.join(HERE, "..", "..", "New things"))
OUT = os.path.normpath(os.path.join(HERE, "..", "assets", "img"))

# name: (source file, kind, widths, crop box in source pixels or None)
#   kind "cut"   = transparent cut-out, trimmed to its visible bounds
#   kind "photo" = ordinary photograph
IMAGES = {
    "me-sweater": ("9.png", "cut", [1100, 640], None),
    "me-suit": ("5.png", "cut", [900, 520], None),
    "me-award": ("3.png", "cut", [900, 520], None),
    "me-cafe": ("11.png", "cut", [800, 480], None),
    "me-seated": ("13.png", "cut", [520, 300], None),
    "window": ("8.png", "photo", [900], None),  # used only as the portrait in search-engine data
    "amritsar": ("Amritsar - Golden Temple.jpg", "photo", [900, 480], (180, 560, 1260, 2000)),
    "bali": ("7.png", "photo", [900, 480], None),
    "holi": ("6.png", "photo", [900, 480], None),
    "stage": ("12.png", "photo", [1200, 700], (0, 602, 1536, 1728)),
    "council": ("Student council 25-26 - SOT.jpeg", "photo", [1200, 700], None),
    "soy-stage": ("Student of the year.jpeg", "photo", [1200, 700], None),
    "deans-spring": ("Deans - Spring 2025.jpeg", "photo", [900, 480], None),
    "deans-monsoon": ("Deans Monsoon.jpeg", "photo", [1200, 700], None),
    "sot-cert": ("SOT certificate.jpeg", "photo", [1200, 700], None),
    # his own illustrations, cropped to the artwork alone
    "art-samurai": ("Art - Samurai's Journey.webp", "photo", [900, 480], (0, 189, 814, 651)),
    "art-hunter": ("Art - Hunter in the Forest.webp", "photo", [900, 480], (82, 39, 584, 779)),
    "art-valley": ("Art - Valley landscape.webp", "photo", [900, 480], (0, 114, 822, 710)),
    "art-forest": ("Art - Forest Landscape 2.webp", "photo", [900, 480], (142, 0, 672, 820)),
}

def main():
    os.makedirs(OUT, exist_ok=True)
    for name, (src, kind, widths, crop) in IMAGES.items():
        path = os.path.join(SRC, src)
        if not os.path.exists(path):
            print("MISSING", path); continue
        im = ImageOps.exif_transpose(Image.open(path))
        if crop: im = im.crop(crop)
        if kind == "cut":
            im = im.convert("RGBA")
            box = im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
            im = im.crop(box)
        else:
            im = im.convert("RGB")
        for w in widths:
            r = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            out = os.path.join(OUT, f"{name}-{w}.webp")
            r.save(out, "WEBP", quality=84 if kind == "cut" else 80, method=6)
            print(f"{name}-{w}.webp  {r.size[0]}x{r.size[1]}  {os.path.getsize(out)//1024}KB")
    manifest()

def manifest():
    """Record every image's pixel size so the site build can write width/height."""
    import json
    root = os.path.normpath(os.path.join(HERE, "..", "assets"))
    sizes = {}
    for folder in ("img", "projects"):
        for f in sorted(os.listdir(os.path.join(root, folder))):
            if f.lower().endswith((".webp", ".png", ".jpg")):
                with Image.open(os.path.join(root, folder, f)) as im:
                    sizes[f"{folder}/{f}"] = [im.width, im.height]
    dest = os.path.normpath(os.path.join(HERE, "..", "source", "content", "images.json"))
    with open(dest, "w", encoding="utf-8") as fh:
        json.dump(sizes, fh, indent=1)
    print("wrote", dest, len(sizes), "images")

if __name__ == "__main__":
    sys.exit(main())
