# Regenerates the deck backgrounds from the HTML's own CSS values.
# radial-gradient(<rx%> <ry%> at <x%> <y%>, rgba(c,a0), rgba(c,0) 72%)
import numpy as np, os, sys
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
OUT  = sys.argv[1]
SCALE = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0
CW, CH = 1440, 810                 # the HTML canvas
W, H = int(round(CW*SCALE)), int(round(CH*SCALE))

BONE     = (231, 229, 215)         # --bone  #E7E5D7
CHARCOAL = ( 34,  34,  35)         # --charcoal #222223

# .blob-tl  left:-268 top:-312  1020x830
TL = dict(box=(-268, -312, 1020, 830), layers=[
    (0.44, 0.48, 0.32, 0.44, (162, 182, 135), 0.78),
    (0.40, 0.44, 0.58, 0.28, (126, 193, 193), 0.62),
    (0.38, 0.42, 0.44, 0.64, (187, 172, 208), 0.55),
    (0.34, 0.38, 0.68, 0.60, (173, 214, 183), 0.60)])
# .blob-br  right:-300 bottom:-330  1060x870  ->  left 680, top 270
BR = dict(box=(680, 270, 1060, 870), layers=[
    (0.44, 0.48, 0.66, 0.58, (162, 182, 135), 0.72),
    (0.40, 0.44, 0.44, 0.70, (126, 193, 193), 0.58),
    (0.38, 0.42, 0.60, 0.38, (187, 172, 208), 0.52),
    (0.34, 0.38, 0.34, 0.44, (173, 214, 183), 0.56)])

def blob_rgba(spec):
    """Render one .blob element: its four radial-gradient layers, source-over,
    first-listed on top, clipped to the element box. Returns (H,W,3) rgb and (H,W) alpha."""
    bx, by, bw, bh = spec['box']
    yy, xx = np.mgrid[0:H, 0:W]
    x = xx / SCALE - bx
    y = yy / SCALE - by
    inside = (x >= 0) & (x < bw) & (y >= 0) & (y < bh)
    rgb = np.zeros((H, W, 3), np.float64)
    a   = np.zeros((H, W),    np.float64)
    for rxp, ryp, cxp, cyp, col, a0 in reversed(spec['layers']):   # bottom layer first
        rx, ry = rxp*bw, ryp*bh
        cx, cy = cxp*bw, cyp*bh
        t  = np.sqrt(((x-cx)/rx)**2 + ((y-cy)/ry)**2)
        la = np.clip(1.0 - t/0.72, 0.0, 1.0) * a0
        lc = np.array(col, np.float64)
        na = la + a[..., None][..., 0]*(1-la)
        with np.errstate(invalid='ignore', divide='ignore'):
            nrgb = np.where(na[..., None] > 0,
                            (lc*la[..., None] + rgb*a[..., None]*(1-la[..., None])) / np.maximum(na[..., None], 1e-9),
                            0.0)
        rgb, a = nrgb, na
    a = np.where(inside, a, 0.0)
    return rgb, a

def over(dst, src_rgb, src_a):
    return dst*(1-src_a[..., None]) + src_rgb*src_a[..., None]

GRAIN = np.asarray(Image.open(os.path.join(HERE, 'grain-tile.png')).convert('RGBA'), np.float64)
def grain_layer():
    # tile at canvas resolution, then scale to target with NEAREST so each grain
    # pixel keeps the same size relative to the slide as it has in the browser
    g = np.tile(GRAIN, (CH//220 + 1, CW//220 + 1, 1))[:CH, :CW].astype(np.uint8)
    if (W, H) != (CW, CH):
        g = np.asarray(Image.fromarray(g, 'RGBA').resize((W, H), Image.NEAREST), np.uint8)
    g = g.astype(np.float64)
    return g[..., :3], g[..., 3]/255.0

GR_RGB, GR_A = grain_layer()
CACHE = {}
def render(kind, blobs, grain_op):
    base = BONE if kind == 'light' else CHARCOAL
    blob_op = 0.80 if kind == 'light' else 0.42
    img = np.empty((H, W, 3), np.float64); img[:] = base
    for name in blobs:                                  # DOM order: tl then br
        key = name
        if key not in CACHE: CACHE[key] = blob_rgba(TL if name == 'tl' else BR)
        rgb, a = CACHE[key]
        img = over(img, rgb, a*blob_op)
    img = over(img, GR_RGB, GR_A*grain_op)
    return Image.fromarray(np.clip(img+0.5, 0, 255).astype(np.uint8), 'RGB')

VARIANTS = [
    ('bg-light-tlbr', 'light', ['tl','br'], 0.17),
    ('bg-light-tl',   'light', ['tl'],      0.17),
    ('bg-light-br',   'light', ['br'],      0.17),
    ('bg-light-none', 'light', [],          0.09),
    ('bg-dark-tlbr',  'dark',  ['tl','br'], 0.10),
    ('bg-dark-tl',    'dark',  ['tl'],      0.10),
]
# pptxgenjs embeds one copy of an image PER SLIDE (no dedup by path), so a 1.7 MB
# PNG background becomes 57 MB across 34 slides. JPEG q94 keeps 93% of the grain's
# high-frequency energy at a quarter of the bytes.
total = 0
for name, kind, blobs, go in VARIANTS:
    im = render(kind, blobs, go)
    p = os.path.join(OUT, name + '.jpg')
    im.save(p, quality=94, subsampling=0, optimize=True)
    total += os.path.getsize(p)
    print('%-16s %s  %6.0f KB' % (name, im.size, os.path.getsize(p)/1024))
# back-compat aliases at canvas resolution, for anything still asking for a .png
for name, kind, blobs, go in VARIANTS[:1] + VARIANTS[4:5]:
    im = render(kind, blobs, go).resize((CW, CH), Image.LANCZOS)
    im.save(os.path.join(OUT, 'bg-' + kind + '.png'), optimize=True)
print('ok  (%.1f MB of unique backgrounds)' % (total/1048576))
