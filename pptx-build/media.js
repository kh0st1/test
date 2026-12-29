// OWNER: pictures agent. Every photograph: which slide, position, size, crop, treatment.
//
// The HTML (`decks/sequoia-bone-sage.html`) draws every photograph as
//     .photo { position:absolute; border:3px solid currentColor; border-radius:28px; overflow:hidden }
//     .photo img { width:100%; height:100%; object-fit:cover }
// on a 1440x810 stage, with box-sizing:border-box, object-position 50% 50%, and NO
// CSS filter anywhere (verified against getComputedStyle on all 12 images). The stage
// is overflow:hidden, so five frames bleed off the bottom edge and lose their lower
// corners and lower stroke.
//
// PowerPoint cannot round a picture's corners or clip it the way the browser does, so
// `_media-prep.py` bakes each frame into an RGBA PNG under `media/`: the cover crop,
// the 25px inner mask, the 3px stroke in the opposite ink, and the stage clip. Those
// PNGs are placed here 1:1 — no pptxgenjs `sizing` is needed or wanted, because the
// crop is already in the pixels and `sizing` would re-crop the baked stroke away.
//
// Stage px -> inches: 1440/13.333 = 810/7.5 = 108 px per inch.
// Regenerate with:  py -I _media-prep.py

const fs = require("fs"), path = require("path");

// n: deck slide number (1-based, appendices folded out, matching the HTML header folio)
// label: the section's aria-label, used first so the table survives a reorder
const PHOTOS = [
  { n: 2,  label: "Problem — the spiral",                 file: "s02-01-woman-alone-lamplight.png",         x: 0.7500, y: 1.4630, w: 4.8056, h: 6.0370 },
  { n: 3,  label: "Problem — coordination failure",       file: "s03-17-two-women-colourful-window.png",    x: 0.7500, y: 5.7407, w: 4.8056, h: 1.7593 },
  { n: 5,  label: "Story — she is not fragile",           file: "s05-09-woman-sunglasses-pout.png",         x: 0.7500, y: 4.1019, w: 3.8426, h: 2.6481 },
  { n: 5,  label: "Story — she is not fragile",           file: "s05-10-woman-bold-retro-outfit.png",       x: 4.8241, y: 4.1019, w: 3.8426, h: 2.6481 },
  { n: 5,  label: "Story — she is not fragile",           file: "s05-11-man-playful-pose-suit.png",         x: 8.8981, y: 4.1019, w: 3.8426, h: 2.6481 },
  { n: 6,  label: "Story — no day looks different",       file: "s06-14-hdb-block-singapore.png",           x: 7.8056, y: 1.4630, w: 4.8056, h: 6.0370 },
  { n: 7,  label: "Story — the signals sit apart",        file: "s07-08-seniors-chair-exercise-class.png",  x: 0.7500, y: 3.8889, w: 3.8426, h: 1.7593 },
  { n: 7,  label: "Story — the signals sit apart",        file: "s07-03-woman-phone-kitchen-table.png",     x: 4.8241, y: 3.8889, w: 3.8426, h: 1.7593 },
  { n: 7,  label: "Story — the signals sit apart",        file: "s07-15-man-opening-envelope.png",          x: 8.8981, y: 3.8889, w: 3.8426, h: 1.7593 },
  { n: 9,  label: "Story — the refusal contained the need", file: "s09-05-man-walking-traditional-street.png", x: 0.7500, y: 1.4630, w: 4.8056, h: 6.0370 },
  { n: 10, label: "Story — someone turned up",            file: "s10-16-woman-smiling-front-door.png",      x: 7.8056, y: 1.4630, w: 4.8056, h: 6.0370 },
  { n: 15, label: "Product",                              file: "s15-07-care-worker-headset-desk.png",      x: 0.7500, y: 4.0741, w: 11.8333, h: 3.4259 },
];

const key = (s) => String(s || "").toLowerCase().replace(/[\u2014\u2013-]/g, " ").replace(/\s+/g, " ").trim();

// Label is authoritative; slide number is the fallback when a label has been reworded.
function forSlide(slide) {
  const byLabel = PHOTOS.filter((p) => key(p.label) === key(slide.label));
  if (byLabel.length) return byLabel;
  return PHOTOS.filter((p) => p.n === slide.n);
}

let warned = false;

function place(sl, slide, ctx) {
  const rows = forSlide(slide);
  if (!rows.length) return;

  const dir = path.join(ctx.HERE || __dirname, "media");
  for (const p of rows) {
    const f = path.join(dir, p.file);
    if (!fs.existsSync(f)) {
      if (!warned) { console.error("media: missing " + f + " - run: py -I _media-prep.py"); warned = true; }
      continue;
    }
    // Fresh option object per call: pptxgenjs mutates them in place.
    sl.addImage({ path: f, x: p.x, y: p.y, w: p.w, h: p.h });
  }
  slide._photosPlaced = rows.length;
}

module.exports = { place, PHOTOS };
