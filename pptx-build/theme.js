// OWNER: background & chrome agent. Colours, fonts, backgrounds, header bar, grid.
//
// Every number here is taken from the HTML's own CSS, not guessed.
// Source of truth: ../decks/sequoia-bone-sage.html
//
//   Canvas          1440 x 810 CSS px  ->  13.333 x 7.5 in  ->  1 px = 1/108 in = 2/3 pt
//   Margin          81 px   (0.75 in)
//   Header rule     y 109 px, 1.5 px, currentColor, width 1278 px
//   Content band    y 158 px -> 729 px
//
const fs = require("fs");
const path = require("path");

// ---------------------------------------------------------------- unit helpers
const PX = 1 / 108;                       // CSS px -> inches
const px = (v) => v / 108;                // CSS px -> inches
const pt = (v) => (v * 2) / 3;            // CSS px -> points

// ---------------------------------------------------------------- colour
// Verified against getComputedStyle on the live page.
//   .slide.light  background rgb(231,229,215)  color rgb(34,34,35)
//   .slide.dark   background rgb(34,34,35)     color rgb(255,255,255)   <- white, not bone
const BONE = "E7E5D7";     // --bone
const INK = "222223";      // --charcoal
const WHITE = "FFFFFF";    // --white
const WARM = "322D29";     // --warm    card / pill stroke
const SAGE = "869A69";     // --sage
const OLIVE = "A2B687";    // --olive
const LIME = "ADBA5E";     // --lime
const BLUE = "65AAC2";     // --blue
const CHIP = "0F1015";     // --chip

// The deck has no dimmed header text — .hdr-date is full currentColor. The only
// softened type in the deck is .lbl20{opacity:.72} on the cover, so these two are
// that opacity flattened against each ground. Kept under the old names because the
// other modules import them.
const INK_DIM = "595955";   // charcoal @ .72 over bone
const BONE_DIM = "C1C1C1";  // white    @ .72 over charcoal

// ---------------------------------------------------------------- type
// The HTML sets display type in Poppins (700 for every display tier, 400 for
// .subtitle and the .lbl* tiers) and body copy in Arial — the stylesheet names
// Arial literally. Poppins is installed on this machine (per-user, so .NET's
// InstalledFontCollection does not list it; the render is the proof).
const DISPLAY = "Poppins";
const BODY = "Arial";

// Display tiers, in points, straight off the CSS.
const SIZE = {
  hero: pt(192),      // 128     .hero       line-height .90, -.01em
  title90: pt(90),    //  60     .title90    line-height .90
  claim: pt(60),      //  40     .claim      line-height .90
  subtitle: pt(68),   //  45.33  .subtitle   400, line-height .95
  metric: pt(94.8),   //  63.2   .metric
  verb: pt(40),       //  26.67  .verb
  ch: pt(32),         //  21.33  .ch
  body: pt(32),       //  21.33  .body       Arial, line-height 1.30
  cardbody: pt(26),   //  17.33  .cardbody   Arial, line-height 1.35
  gloss: pt(24),      //  16     .gloss / .pcap / .tbl .cell  Arial
  lbl: pt(24),        //  16     .lbl20 / .lbl24 / .lbl20b
  hdrWord: pt(26),    //  17.33  .hdr-word   700
  hdrDate: pt(24),    //  16     .hdr-date   400
};

// ---------------------------------------------------------------- grid
const M = px(81);                 // 0.75    margin, all four sides
const CONTENT_Y = px(158);        // 1.4630  top of the content band
const CONTENT_B = px(729);        // 6.75    bottom of the content band
const CONTENT_W = px(1278);       // 11.8333 margin to margin
const HDR_RULE_Y = px(109);       // 1.0093

const LW = px(600);               // 5.5556  left TITLE column (26 of 34 titles use it)
const LCW = px(519);              // 4.8056  left CONTENT column (body, photos)
const RX = px(843);               // 7.8056  right column x
const RW = px(516);               // 4.7778  right column width
const GUTTER = px(243);           // 2.25    between the two columns

// Where to put a text box so the RENDERED text lands on the CSS line box.
//
// CSS puts the first baseline at  top + lineHeight/2 + 0.35*fontSize  — half-leading,
// and (ascent-descent)/2 is 0.350 for Poppins and 0.347 for Arial, so one constant
// covers both faces. PowerPoint, given `margin: 0`, `valign: "top"` and an explicit
// `lineSpacing`, puts the first baseline at 0.75*lineSpacing, independent of font size
// and face: a least-squares fit over six points measured off PowerPoint's own PNG
// export (Poppins 40/60/128 pt, Arial 16/17.3/21.3 pt) gives 0.7501*lh + 0.0006*fs,
// residual under 1 CSS px. Hence:
//
//        shift = -0.25*lineHeight + 0.35*fontSize
//
// Top alignment matters as much as the constant: it makes placement independent of how
// many lines PowerPoint decides the text takes, so a wrap that differs from the
// browser's by one line moves nothing. Every text box in this file goes through here.
//
//   cssTop, lh, fs are CSS px of the 1440x810 canvas; the result is inches.
const textY = (cssTop, lh, fs) => px(cssTop - 0.25 * lh + 0.35 * fs);

const ink = (s) => (s && s.kind === "dark" ? WHITE : INK);
const dim = (s) => (s && s.kind === "dark" ? BONE_DIM : INK_DIM);
const bg = (s) => (s && s.kind === "dark" ? INK : BONE);

// ---------------------------------------------------------------- deck chrome data
// The HTML is the authority for which corner washes a slide carries and for the
// right-hand header label ("Problem · 02"), which is NOT the aria-label. Parsed once.
const HTML = path.join(
  __dirname, "..", "decks", "sequoia-bone-sage.html");

const SLIDES = (() => {
  try {
    const src = fs.readFileSync(HTML, "utf8");
    const out = [];
    // only <section class="slide ..."> — the .appendix sections are print-only
    const re = /<section class="slide([^"]*)"[^>]*aria-label="([^"]*)"[^>]*>([\s\S]*?)<\/section>/g;
    let m;
    while ((m = re.exec(src)) !== null) {
      const head = m[3].slice(0, 1200);
      const gm = head.match(/class="grain"(?:\s+style="opacity:([\d.]+)")?/);
      out.push({
        label: m[2].replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ").trim(),
        kind: /\bdark\b/.test(m[1]) ? "dark" : "light",
        blobs: [
          /blob-tl/.test(head) ? "tl" : null,
          /blob-br/.test(head) ? "br" : null,
        ].filter(Boolean),
        grain: gm && gm[1] ? parseFloat(gm[1]) : null,
        hdrDate: (head.match(/class="hdr-date">([\s\S]*?)<\//) || [, ""])[1]
          .replace(/&middot;/g, "\u00b7").replace(/&[a-z]+;/g, " ")
          .replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(),
      });
    }
    return out;
  } catch (e) {
    return [];
  }
})();

// Which background a slide gets.
//
// SLIDES is indexed by content.js's slide number, which counts only slides that come
// from the HTML. A slide with no HTML counterpart — the inserted Alibaba cloud
// diagram, or anything added later — must not inherit whatever wash that index
// happens to hold: `hasSource` fails and it gets the deck's default two-corner wash
// in its own light/dark, which is the commonest treatment in the deck (23 of 34).
const hasSource = (slide) =>
  !!(slide && slide.n >= 1 && slide.n <= SLIDES.length &&
     (!slide.label || !SLIDES[slide.n - 1].label ||
      SLIDES[slide.n - 1].label === slide.label));

function bgFile(slide) {
  const d = hasSource(slide) ? SLIDES[slide.n - 1] : null;
  const kind = (d && d.kind) || (slide && slide.kind) || "light";
  const blobs = d ? d.blobs : ["tl", "br"];
  const suffix = blobs.length === 2 ? "tlbr" : blobs.length === 1 ? blobs[0] : "none";
  if (kind === "dark" && suffix === "none") return "bg-dark-tl.jpg";
  if (kind === "dark" && suffix === "br") return "bg-dark-tlbr.jpg";
  return "bg-" + kind + "-" + suffix + ".jpg";
}

// The right-hand header label, e.g. "Problem \u00b7 02". Taken from the HTML where
// we can, otherwise built from the slide's own label and number.
function folio(slide) {
  const d = hasSource(slide) ? SLIDES[slide.n - 1] : null;
  if (d && d.hdrDate) return d.hdrDate;
  const word = String(slide.label || "").split(/\s*[\u2014\u2013-]\s*/)[0].trim();
  return (word ? word + " \u00b7 " : "") + String(slide.n).padStart(2, "0");
}

// ---------------------------------------------------------------- background
// bg-*.jpg are generated from the CSS gradient stops themselves (four radial
// stops per corner wash, composited source-over, then the deck's own feTurbulence
// grain tile at .17 light / .10 dark / .09 on the comparison slide). Verified
// against the live page with a difference blend: no residual above ~1/255.
//
// 1920x1080, so the one-canvas-pixel grain is still crisp on a 1080p projector.
// JPEG rather than PNG because pptxgenjs writes one copy of the image PER SLIDE —
// the PNGs made a 64 MB deck; q94 keeps 93% of the grain and brings that to ~13 MB.
function background(sl, slide, ctx) {
  if (ctx && ctx.useMasters) return;             // the master already carries it
  sl.background = { color: bg(slide) };          // so a missing file still reads right
  let f = path.join(ctx.HERE, bgFile(slide));
  if (!fs.existsSync(f)) f = path.join(ctx.HERE, "bg-" + (slide.kind === "dark" ? "dark" : "light") + ".png");
  if (fs.existsSync(f)) sl.addImage({ path: f, x: 0, y: 0, w: ctx.W, h: ctx.H });
}

// OPTIONAL, and build.js's call to make. pptxgenjs writes a fresh copy of the
// background image into the package for every slide, which is ~12 MB of the deck.
// A slide master holds its background once. To use it, in build.js:
//
//     theme.defineMasters(pres, __dirname);      // before the loop
//     ctx.useMasters = true;
//     const sl = pres.addSlide({ masterName: theme.masterFor(slide) });
//
// theme.background() then returns early and the deck drops to about 11 MB.
// Verified end to end: the masters render identically to the per-slide images.
const MASTERS = ["bg-light-tlbr", "bg-light-tl", "bg-light-br", "bg-light-none",
  "bg-dark-tlbr", "bg-dark-tl"];

function defineMasters(pres, here) {
  MASTERS.forEach((name) => {
    const f = path.join(here || __dirname, name + ".jpg");
    pres.defineSlideMaster({
      title: name,
      background: fs.existsSync(f)
        ? { path: f }
        : { color: /dark/.test(name) ? INK : BONE },
    });
  });
}
const masterFor = (slide) => bgFile(slide).replace(/\.jpg$/, "");

// ---------------------------------------------------------------- header bar
// .hdr-mark  81,68  28x26   four r=7 circles at (9,8)(19,8)(9,18)(19,18)
// .hdr-word  114,68  Poppins 700 26/26, currentColor, uppercase
// .hdr-date  right 81, top 66, Poppins 400 24/28, currentColor, right aligned
// .hdr-rule  81,109  1278 x 1.5  currentColor
function chrome(sl, slide, ctx) {
  const { pres, W } = ctx;
  const I = ink(slide);

  // the mark: a 2x2 cloverleaf of overlapping discs
  const D = px(14);
  [[83, 69], [93, 69], [83, 79], [93, 79]].forEach(([x, y]) => {
    sl.addShape(pres.ShapeType.ellipse, {
      x: px(x), y: px(y), w: D, h: D,
      fill: { color: I }, line: { type: "none" },
    });
  });

  sl.addText("Gotong".toUpperCase(), {
    x: px(114), y: textY(68, 26, 26), w: px(260), h: px(40),
    isTextBox: true, margin: 0, fontFace: DISPLAY, fontSize: SIZE.hdrWord,
    bold: true, color: I, lineSpacing: SIZE.hdrWord, valign: "top", align: "left",
  });

  sl.addText(folio(slide), {
    x: W - M - px(600), y: textY(66, 28, 24), w: px(600), h: px(40),
    isTextBox: true, margin: 0, fontFace: DISPLAY, fontSize: SIZE.hdrDate,
    color: I, lineSpacing: pt(28), valign: "top", align: "right",
  });

  sl.addShape(pres.ShapeType.line, {
    x: M, y: HDR_RULE_Y, w: CONTENT_W, h: 0,
    line: { color: I, width: pt(1.5) },          // 1.5 CSS px = 1 pt
  });
}

// ---------------------------------------------------------------- display title
// Poppins Bold advance widths at 1000 upem, measured in the browser. Used only to
// count lines, so a compact caps-and-punctuation table is enough.
const AW = { " ": 212, "A": 737, "B": 659, "C": 762, "D": 727, "E": 541, "F": 547, "G": 762, "H": 731, "I": 295, "J": 578, "K": 697, "L": 477, "M": 918, "N": 752, "O": 786, "P": 624, "Q": 788, "R": 652, "S": 615, "T": 591, "U": 705, "V": 730, "W": 1052, "X": 715, "Y": 671, "Z": 596, "0": 652, "1": 376, "2": 571, "3": 605, "4": 677, "5": 650, "6": 637, "7": 535, "8": 648, "9": 615, ".": 282, ",": 287, ":": 284, ";": 347, "!": 392, "?": 538, "'": 221, "\u2019": 314, "\u2014": 930, "\u2013": 695, "-": 580, "(": 477, ")": 477, "&": 798, "%": 870, "+": 628, "/": 453, "\u00b7": 299 };
const adv = (s) => { let w = 0; for (const c of s) w += AW[c] !== undefined ? AW[c] : 620; return w / 1000; };

// Lines a caps string takes at `size` pt inside `w` inches, greedy word wrap.
function lines(text, size, w) {
  const limit = (w * 72) / size;          // available width in ems
  let n = 1, cur = 0;
  for (const word of text.toUpperCase().split(/\s+/)) {
    const ww = adv(word), sp = adv(" ");
    if (cur === 0) { cur = ww; continue; }
    if (cur + sp + ww <= limit) cur += sp + ww; else { n++; cur = ww; }
  }
  return n;
}

// The ALL-CAPS display title.
//
// The HTML runs two display tiers and picks between them by length, not by taste:
// a claim of three to five short words sets at .title90 (90px = 60pt), anything
// that reads as a sentence sets at .claim (60px = 40pt). The cut falls at 24
// characters — it reproduces all 33 titles in the deck exactly. A third step down
// to 34pt only engages if a title would overrun the content band, which nothing in
// this deck does.
//
// Both tiers use line-height .90, so the line pitch in inches equals the CSS
// line-height; the box is given its exact text height and middle-aligned, which
// makes its top land on the CSS `top` without a fudge factor.
//
// Returns the y (in inches) just below the title block, for callers that flow.
function title(sl, slide, ctx, text, w, opts) {
  opts = opts || {};
  const width = w || LW;
  const plain = String(text || "").trim();
  let size = opts.size
    || (plain.length <= 24 ? SIZE.title90 : SIZE.claim);
  let n = lines(plain, size, width);
  const y = opts.y !== undefined ? opts.y : CONTENT_Y;
  if (!opts.size && size === SIZE.claim && y + (n * size * 0.9) / 72 > CONTENT_B) {
    size = 34;                                   // safety step, unused by this deck
    n = lines(plain, size, width);
  }
  const lead = (size * 0.9) / 72;                // line-height .90, in inches
  const fs = size * 1.5;                         // pt -> CSS px
  sl.addText(plain.toUpperCase(), {
    x: opts.x !== undefined ? opts.x : M,
    y: textY(y * 108, fs * 0.9, fs), w: width, h: (n + 1) * lead,
    isTextBox: true, margin: 0, fontFace: DISPLAY, fontSize: size, bold: true,
    color: opts.color || ink(slide),
    lineSpacing: size * 0.9, valign: "top", align: opts.align || "left",
  });
  return y + n * lead + px(28);
}

// The 192px cover word, and the 68px/400 subtitle under it.
function hero(sl, slide, ctx, text, opts) {
  opts = opts || {};
  const size = SIZE.hero, lead = (size * 0.9) / 72, fs = size * 1.5;
  const rows = String(text).split("\n").length;
  sl.addText(String(text).toUpperCase(), {
    x: opts.x !== undefined ? opts.x : M,
    y: textY((opts.y !== undefined ? opts.y * 108 : 252), fs * 0.9, fs),
    w: opts.w || px(1010), h: (rows + 0.4) * lead,
    isTextBox: true, margin: 0, fontFace: DISPLAY, fontSize: size, bold: true,
    color: opts.color || ink(slide), charSpacing: -size * 0.01,
    lineSpacing: size * 0.9, valign: "top", align: "left",
  });
}

// ---------------------------------------------------------------- the text stage
// build.js calls this between chrome() and media.place(). It draws the left-hand
// column that nothing else owns: the slide's .claim / .title90 title and its
// top-level .body paragraphs — the prose that sits directly on the slide, not the
// copy inside a card, a box or a table, which belongs to figures.js.
//
// Geometry comes from content.js, which carries the HTML's own per-slide box on
// every object (gx/gy/gw in inches, x/y/w in canvas px), so nothing here is derived
// or guessed: title widths genuinely vary across the deck (600px on 16 titles, but
// also 516, 519, 640, 900, 1100 and 1278), and taking the constant instead of the
// datum would put a third of the titles in the wrong column.
//
// The two `hero` titles — slide 1 "Gotong." and slide 34 "How is she / today?" —
// are deliberately NOT drawn here. extras.js owns both of those slides whole, and
// its guard is one early return per slide keyed on the hero text, so drawing the
// hero here would make it skip the subtitle and the credit line with it.
const TIER = { title90: { fs: 90 }, claim: { fs: 60 } };

// Clearance, in canvas px, that a title must keep from whatever is drawn below it.
const GAP = 12;
// Steps the size is allowed to take, in points, when it would otherwise crowd.
const STEPS = [40, 38, 36, 34, 32];

// Bottom of the title's INK, in canvas px. Caps sit on the baseline, so the last
// baseline IS the ink bottom unless the text carries a descending glyph.
function inkBottom(text, y, fs, n) {
  const lh = fs * 0.9;
  const desc = /[,;()[\]{}/QJ@]/.test(text.toUpperCase()) ? 0.12 * fs : 0;
  return y + 0.8 * fs + (n - 1) * lh + desc;    // 0.8fs = half-leading + ascent-to-baseline
}

// The topmost thing DRAWN below the title that shares any of its width. Only the
// collections that become shapes on the slide are consulted — `raw` and `allText`
// are content.js's own bookkeeping and would otherwise report phantom obstacles.
const DRAWN = ["boxes", "cards", "photos", "pairs", "metrics", "table", "diagram",
  "chart", "team", "badges", "asks", "body", "captions", "labels"];

function obstacleBelow(slide, t) {
  let top = Infinity;
  const consider = (o) => {
    if (!o || typeof o.y !== "number" || typeof o.x !== "number") return;
    if (o === t || o.y <= t.y || typeof o.w !== "number") return;
    if (o.x < t.x + t.w && o.x + o.w > t.x && o.y < top) top = o.y;
  };
  for (const k of DRAWN) {
    const v = slide[k];
    if (Array.isArray(v)) v.forEach(consider);
    else if (v && typeof v === "object") consider(v);
  }
  return top;
}

function text(sl, slide, ctx) {
  const I = ink(slide);

  const t = slide.title;
  if (t && t.text && TIER[t.tier]) {
    const plain = String(t.text);
    const width = t.gw || LW;
    const nAt = (size) => plain.split("\n")
      .reduce((a, seg) => a + lines(seg, size, width), 0);

    let size = pt(TIER[t.tier].fs);
    let n = nAt(size);

    // The HTML's own clearances are sometimes down to a couple of pixels — on slide
    // 18 the claim's last baseline lands at 260 against a panel at 262. That reads
    // fine in one renderer and collides in the next, so where a title would come
    // within GAP of what sits under it, step it down. It fires on one title in this
    // deck (slide 18, 40pt -> 36pt) and changes nothing anywhere else.
    const limit = obstacleBelow(slide, t);
    if (limit < Infinity && TIER[t.tier].fs === 60) {
      for (const s of STEPS) {
        size = s; n = nAt(s);
        if (inkBottom(plain, t.y, s * 1.5, n) + GAP <= limit) break;
      }
    }

    const fs = size * 1.5, lh = fs * 0.9, lead = px(lh);
    sl.addText(plain.toUpperCase(), {
      x: t.gx !== undefined ? t.gx : M,
      y: textY(t.y !== undefined ? t.y : 158, lh, fs),
      w: width, h: (n + 1) * lead,
      isTextBox: true, margin: 0, fontFace: DISPLAY, fontSize: size, bold: true,
      color: I, lineSpacing: pt(lh), valign: "top", align: "left",
    });
  }

  (slide.body || []).forEach((b) => {
    if (!b || !b.text) return;
    const card = /cardbody/.test(b.cls || "");
    const fs = card ? 26 : 32;                               // .cardbody / .body
    const lh = card ? 26 * 1.35 : 32 * 1.30;
    sl.addText(String(b.text), {
      x: b.gx !== undefined ? b.gx : M,
      y: textY(b.y !== undefined ? b.y : 158, lh, fs),
      w: b.gw || LCW, h: px(CONTENT_B * 108 - (b.y || 158)) + px(lh),
      isTextBox: true, margin: 0, fontFace: BODY, fontSize: pt(fs),
      color: I, lineSpacing: pt(lh), valign: "top", align: b.align || "left",
    });
  });
}

module.exports = {
  // colour
  BONE, INK, WHITE, WARM, SAGE, OLIVE, LIME, BLUE, CHIP, INK_DIM, BONE_DIM,
  // type
  DISPLAY, BODY, SIZE,
  // grid
  M, LW, LCW, RX, RW, GUTTER, CONTENT_Y, CONTENT_B, CONTENT_W, HDR_RULE_Y, PX,
  // helpers
  px, pt, ink, dim, bg, lines, folio, bgFile, hasSource, SLIDES, textY,
  defineMasters, masterFor,
  // builders
  background, chrome, text, title, hero,
};
