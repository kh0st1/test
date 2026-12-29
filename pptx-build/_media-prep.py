# Scratch pre-processor (pictures agent). Renders each .photo div from
# decks/sequoia-bone-sage.html as an RGBA PNG: object-fit:cover crop,
# 28px rounded mask, 3px border in the opposite ink, clipped to the
# 1440x810 stage so bleeding frames keep square cut edges.
import os, json
from PIL import Image, ImageDraw

SRC = r"C:\Users\Chris Kevin Seelan\Gls\Hackathons\NYPxAlibaba Hackathon\decks"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "media")
os.makedirs(OUT, exist_ok=True)
STAGE_W, STAGE_H = 1440, 810
BW, RAD = 3, 28
SS, DOWN = 6, 3          # build at 6x, save at 2x -> antialiased edges

WHITE = (255, 255, 255, 255)
CHAR  = (34, 34, 35, 255)

# left, top, w, h  (CSS px on the 1440x810 stage), verified via getBoundingClientRect
PHOTOS = [
 (2,  "01-woman-alone-lamplight.jpg",        81,  158,  519, 700, WHITE),
 (3,  "17-two-women-colourful-window.jpg",   81,  620,  519, 270, CHAR),
 (5,  "09-woman-sunglasses-pout.jpg",        81,  443,  415, 286, CHAR),
 (5,  "10-woman-bold-retro-outfit.jpg",     521,  443,  415, 286, CHAR),
 (5,  "11-man-playful-pose-suit.jpg",       961,  443,  415, 286, CHAR),
 (6,  "14-hdb-block-singapore.jpg",         843,  158,  519, 700, WHITE),
 (7,  "08-seniors-chair-exercise-class.jpg", 81,  420,  415, 190, CHAR),
 (7,  "03-woman-phone-kitchen-table.jpg",   521,  420,  415, 190, CHAR),
 (7,  "15-man-opening-envelope.jpg",        961,  420,  415, 190, CHAR),
 (9,  "05-man-walking-traditional-street.jpg",81, 158,  519, 700, CHAR),
 (10, "16-woman-smiling-front-door.jpg",    843,  158,  519, 700, CHAR),
 (15, "07-care-worker-headset-desk.jpg",     81,  440, 1278, 430, WHITE),
]

manifest = []
for n, fname, L, T, W, H, border in PHOTOS:
    src = Image.open(os.path.join(SRC, "photos", fname)).convert("RGB")
    iw, ih = src.size
    cw, ch = W - 2 * BW, H - 2 * BW            # border-box: border eats the content box

    # object-fit: cover, object-position 50% 50% -> centred source crop at the box aspect
    s = max(cw / iw, ch / ih)
    crop_w, crop_h = cw / s, ch / s
    crop_w, crop_h = min(crop_w, iw), min(crop_h, ih)
    cx, cy = max(0.0, (iw - crop_w) / 2), max(0.0, (ih - crop_h) / 2)
    inner = src.resize((cw * SS, ch * SS), Image.LANCZOS,
                       box=(cx, cy, cx + crop_w, cy + crop_h)).convert("RGBA")

    # overflow:hidden on a radius-28 box with a 3px border -> inner clip radius 25
    mask = Image.new("L", (cw * SS, ch * SS), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, cw * SS - 1, ch * SS - 1),
                                           (RAD - BW) * SS, fill=255)
    canvas = Image.new("RGBA", (W * SS, H * SS), (0, 0, 0, 0))
    canvas.paste(inner, (BW * SS, BW * SS), mask)
    ImageDraw.Draw(canvas).rounded_rectangle((0, 0, W * SS - 1, H * SS - 1),
                                             RAD * SS, outline=border, width=BW * SS)

    # the stage is overflow:hidden -- keep only what is on the slide
    vx0, vy0 = max(0, -L), max(0, -T)
    vx1, vy1 = min(W, STAGE_W - L), min(H, STAGE_H - T)
    if (vx0, vy0, vx1, vy1) != (0, 0, W, H):
        canvas = canvas.crop((int(vx0 * SS), int(vy0 * SS), int(vx1 * SS), int(vy1 * SS)))

    out_w, out_h = canvas.width // DOWN, canvas.height // DOWN
    canvas = canvas.resize((out_w, out_h), Image.LANCZOS)
    out_name = "s%02d-%s.png" % (n, os.path.splitext(fname)[0])
    canvas.save(os.path.join(OUT, out_name), "PNG")

    manifest.append(dict(n=n, file="media/" + out_name, src=fname,
                         x=round((L + vx0) / 108, 4), y=round((T + vy0) / 108, 4),
                         w=round((vx1 - vx0) / 108, 4), h=round((vy1 - vy0) / 108, 4),
                         bleed=(vy1 < H or vx1 < W)))
    print(out_name, canvas.size, manifest[-1])

open(os.path.join(OUT, "manifest.json"), "w").write(json.dumps(manifest, indent=1))
