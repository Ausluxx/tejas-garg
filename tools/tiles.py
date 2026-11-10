"""Cut a tall screenshot into viewable tiles:  python tools/tiles.py shot.jpg outprefix [tile_height] [scale]"""
import sys
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
th = int(sys.argv[3]) if len(sys.argv) > 3 else 2700
sc = float(sys.argv[4]) if len(sys.argv) > 4 else 2 / 3
im = Image.open(src); n = 0
for y in range(0, im.height, th):
    t = im.crop((0, y, im.width, min(im.height, y + th)))
    t = t.resize((round(t.width * sc), round(t.height * sc)), Image.LANCZOS); t.save(f"{out}{n}.jpg", quality=80); n += 1
print(im.size, n, "tiles")
