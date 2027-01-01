# Sladění fotek ze staveb: výřez, modrý dvoutón, JPEG + WebP do public/img. Použití: python3 tools/fotky.py <složka s originály>
import sys
from PIL import Image, ImageOps, ImageFilter
import numpy as np
SRC = sys.argv[1]
# název: (originál, výřez v podílech šířky a výšky, šířka výstupu, gama)
F = {
 'detmarovice-trasa-na-konstrukci': ('zebriky-chranicky', (0, .12, 1, 1), 1300, 1.0),
 'detmarovice-zafukovaci-stroj': ('zafukovacka', (.0, .10, 1, .93), 1300, 1.0),
 'detmarovice-buben-s-kabelem': ('zafukovani-buben', (.08, .30, 1, .92), 1200, 1.0),
 'ibc-ostrava-svazky-kabelu': ('rozvadec-kabelaz', (.30, .02, .96, .72), 1000, .9),
 'ibc-ostrava-svitidla': ('svitidla-podhled', (0, 0, 1, .72), 1200, .95),
 'opticka-vana-konektory': ('vana-24-zelena', (.16, .10, .88, .84), 1100, .85),
 'rozvadec-opticky-panel': ('rozvadec-triton', (.13, .20, .86, .78), 1100, 1.05),
}
stops = np.array([0, .28, .62, 1.0]); cols = np.array([[6, 20, 35], [24, 58, 89], [136, 162, 184], [240, 245, 248]], float)
for out, (src, c, w, g) in F.items():
    im = ImageOps.exif_transpose(Image.open(f'{SRC}/{src}.jpg')).convert('RGB')
    W, H = im.size
    im = im.crop((int(c[0]*W), int(c[1]*H), int(c[2]*W), int(c[3]*H)))
    im = im.resize((w, round(im.height*w/im.width)), Image.LANCZOS)
    a = np.asarray(im, float)
    l = a @ [.30, .59, .11]
    lo, hi = np.percentile(l, [1, 99]); l = np.clip((l-lo)/(hi-lo), 0, 1)
    l = (l + .25*(l*l*(3-2*l)-l)) ** (1/g)
    d = np.stack([np.interp(l, stops, cols[:, k]) for k in range(3)], -1)
    d = d + .10*(a - a.mean(-1, keepdims=True))          # stopa původní barvy
    o = Image.fromarray(np.clip(d, 0, 255).astype('uint8')).filter(ImageFilter.UnsharpMask(1.2, 50, 2))
    o.save(f'public/img/{out}.jpg', quality=80, optimize=True, progressive=True); o.save(f'public/img/{out}.webp', quality=74, method=6)
    print(f"  '{out}': {{ w: {o.width}, h: {o.height}, alt: '' }},")
