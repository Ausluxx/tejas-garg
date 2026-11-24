"""List the tall empty bands in a full-page screenshot:  python tools/gaps.py shot.png [min_height]"""
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert("RGB"); mn = int(sys.argv[2]) if len(sys.argv) > 2 else 100
W, H = im.size
small = im.resize((W // 4, H), Image.BOX).load(); w = W // 4
run, out = 0, []
for y in range(H):
    px = [small[x, y] for x in range(w)]
    blank = all(max(p[c] for p in px) - min(p[c] for p in px) <= 9 for c in range(3))
    if blank: run += 1
    else:
        if run >= mn: out.append((y - run, run))
        run = 0
if run >= mn: out.append((H - run, run))
print(f"{W}x{H}: {len(out)} empty bands of {mn}px or more, {sum(r for _, r in out)}px in total")
for y, r in out: print(f"  y={y:6d}  {r}px")
