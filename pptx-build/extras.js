// OWNER: everything-else agent. Slide order, speaker notes, special cases, final conformance sweep.
//
// Scope, deliberately narrow so this module never duplicates another's work:
//   1. Speaker notes   — re-extracted from the HTML in full, untruncated, with the six
//                        print-only appendix pages folded into the right slide's notes.
//   2. Slide order     — asserted against the HTML's own section order.
//   3. Cover (1) and Closing (34) — the two unique archetype A / J layouts that belong
//                        to no other module.
// Everything else (titles, body copy, cards, pills, boxes, charts, photographs) is left
// to content/theme/media/figures and is recorded in CONFORMANCE.md instead.

const fs = require("fs");
const HTML = "C:/Users/Chris Kevin Seelan/Gls/Hackathons/NYPxAlibaba Hackathon/decks/sequoia-bone-sage.html";

// ---------------------------------------------------------------- geometry
// HTML canvas is 1440 x 810 px and the slide is 13.333 x 7.5 in, so 1px = 1/108 in
// and (since 810px == 540pt) 1px = 2/3 pt. Every number below is lifted from the HTML.
const IN = 13.333 / 1440;          // px -> inches
const PT = 2 / 3;                  // px -> points
const X = (px) => +(px * IN).toFixed(3);
const Y = (px) => +(px * IN).toFixed(3);
const S = (px) => +(px * PT).toFixed(2);

// ---------------------------------------------------------------- html text
const ENT = {
  "&rsquo;": "\u2019", "&lsquo;": "\u2018", "&ldquo;": "\u201c", "&rdquo;": "\u201d",
  "&mdash;": "\u2014", "&ndash;": "\u2013", "&times;": "\u00d7", "&middot;": "\u00b7",
  "&plusmn;": "\u00b1", "&deg;": "\u00b0", "&micro;": "\u00b5", "&larr;": "\u2190",
  "&rarr;": "\u2192", "&hellip;": "\u2026", "&nbsp;": " ", "&amp;": "&",
  "&lt;": "<", "&gt;": ">", "&quot;": '"'
};
function decode(s) {
  return s.replace(/&[a-z]+;/g, (m) => (m in ENT ? ENT[m] : m))
          .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(+d));
}
function plain(html) {
  return decode(String(html).replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, ""))
    .replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").trim();
}

// ---------------------------------------------------------------- notes model
// Built once, from the HTML, independently of content.js so nothing is truncated.
let MODEL = null;
function model() {
  if (MODEL) return MODEL;
  const src = fs.readFileSync(HTML, "utf8");
  const secs = src.split(/(?=<section )/).filter((p) => /^<section /.test(p));
  const order = [];           // deck order, aria-labels of the 34 real slides
  const notes = {};           // aria-label -> complete speaker notes
  let last = null;

  for (const raw of secs) {
    const head = raw.match(/^<section class="([^"]*)"[^>]*aria-label="([^"]*)"/);
    if (!head) continue;
    const cls = head[1];
    const label = decode(head[2]);
    const body = raw.slice(0, raw.indexOf("</section>"));

    if (/\bappendix\b/.test(cls)) {
      // Print-only reference page: fold its whole text into the previous slide's notes.
      if (!last) continue;
      const title = plain((body.match(/class="apx-title">([\s\S]*?)<\/div>/) || [])[1] || label);
      const sub = plain((body.match(/class="apx-sub">([\s\S]*?)<\/div>/) || [])[1] || "");
      const paras = [...body.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => plain(m[1])).filter(Boolean);
      const block = ["REFERENCE \u2014 " + title, sub, ...paras].filter(Boolean).join("\n\n");
      notes[last] = (notes[last] ? notes[last] + "\n\n" : "") + block;
      continue;
    }

    order.push(label);
    last = label;
    const nm = body.match(/<div class="notes[^"]*"[^>]*>([\s\S]*?)<\/div>/);
    const n = nm ? plain(nm[1]) : "";
    if (n) notes[label] = notes[label] ? notes[label] + "\n\n" + n : n;
    // hdr-date, kept so the conformance sweep can check the header against the HTML
    const d = (body.match(/class="hdr-date">([\s\S]*?)<\/div>/) || [])[1];
    (notes.__hdr || (notes.__hdr = {}))[label] = d ? plain(d) : "";
  }
  MODEL = { order, notes, hdr: notes.__hdr || {} };
  delete notes.__hdr;
  return MODEL;
}

// ---------------------------------------------------------------- order check
let ORDER_CHECKED = false;
function checkOrder(slide, ctx) {
  const M = model();
  if (!ORDER_CHECKED && slide.n === 1) {
    ORDER_CHECKED = true;
    if (M.order.length !== 34) console.error("ORDER: html has " + M.order.length + " real slides, expected 34");
  }
  const want = M.order[slide.n - 1];
  if (want && slide.label && want !== slide.label) {
    console.error("ORDER s" + slide.n + ": pptx has \"" + slide.label + "\", html has \"" + want + "\"");
  }
}

// ---------------------------------------------------------------- duplicate guard
// Another module may already have drawn the cover word or the closing stack. Never
// paint it twice.
function alreadyHasText(sl, needle) {
  const objs = sl && (sl._slideObjects || sl.data);
  if (!Array.isArray(objs)) return false;
  const want = needle.toLowerCase().slice(0, 14);
  return objs.some((o) => {
    let t = o && o.text;
    if (Array.isArray(t)) t = t.map((p) => (p && p.text) || "").join("");
    return typeof t === "string" && t.toLowerCase().replace(/\s+/g, " ").indexOf(want) !== -1;
  });
}

// ---------------------------------------------------------------- slide 1, cover
function cover(sl, slide, ctx) {
  const T = ctx.theme;

  // .hero  left:81 top:252 width:1010  192px/.90, caps, letter-spacing -.01em
  if (!alreadyHasText(sl, "gotong.")) sl.addText("Gotong.".toUpperCase(), {
    x: X(81), y: Y(252) + 0.05, w: X(1010), h: S(192 * 0.9) / 72 + 0.6,
    isTextBox: true, margin: 0, fontFace: T.DISPLAY, fontSize: S(192), bold: true,
    color: T.INK, charSpacing: -1.3, lineSpacing: S(192 * 0.90), valign: "top"
  });

  // .subtitle  left:81 top:430 width:1010  68px/.95 weight 400, three hard lines
  if (!alreadyHasText(sl, "aic knows who she")) sl.addText("AIC knows who she is.\nNobody knows how\nshe is today.", {
    x: X(81), y: Y(430) + 0.16, w: X(1010), h: S(68 * 0.95) * 3 / 72 + 0.4,
    isTextBox: true, margin: 0, fontFace: T.DISPLAY, fontSize: S(68), bold: false,
    color: T.INK, lineSpacing: S(68 * 0.95), valign: "top"
  });

  // .lbl20  left:81 top:698 width:1150  24px, opacity .72
  if (!alreadyHasText(sl, "[team name] \u00b7 nany")) sl.addText("[TEAM NAME] \u00b7 Nanyang Polytechnic \u00b7 NYP \u00d7 Alibaba Cloud Hackathon", {
    x: X(81), y: Y(698) + 0.12, w: X(1150), h: 0.34,
    isTextBox: true, margin: 0, fontFace: T.DISPLAY, fontSize: S(24),
    color: T.INK, transparency: 28, valign: "top"
  });
}

// ---------------------------------------------------------------- slide 34, closing
const ASK = [
  "One multi-centre operator",
  "One district, six months",
  "Their own existing records as the starting data"
];
function closing(sl, slide, ctx) {
  const T = ctx.theme, pres = ctx.pres;

  // .hero  left:81 top:252 width:900, two hard lines
  // The HTML sets white-space:nowrap on a 900px box, so the line genuinely overruns and
  // sits across the numbered stack. Copied, including the overrun: the box is widened
  // rather than narrowed so the two hard-broken lines do not reflow into three.
  if (!alreadyHasText(sl, "how is she")) sl.addText("How is she\ntoday?".toUpperCase(), {
    x: X(81), y: Y(252) + 0.20, w: X(1278), h: S(192 * 0.9) * 2 / 72 + 0.6,
    isTextBox: true, margin: 0, fontFace: T.DISPLAY, fontSize: S(192), bold: true,
    color: T.INK, charSpacing: -1.3, lineSpacing: S(192 * 0.90), valign: "top"
  });

  // .lbl20b  left:990 top:246  24px bold caps
  // needle must not match the header bar, which reads "The ask \u00b7 34"
  if (!alreadyHasText(sl, "the ask \u2014 a pilot")) sl.addText("The ask \u2014 a pilot".toUpperCase(), {
    x: X(990), y: Y(246) + 0.12, w: X(369), h: 0.32,
    isTextBox: true, margin: 0, fontFace: T.DISPLAY, fontSize: S(24), bold: true,
    color: T.INK, valign: "top"
  });

  // .disc 42px sage circles at 990 / 300,380,460 with the gloss at 1056.
  // figures.js now draws this numbered stack; we only step in if it has not.
  ASK.forEach((line, i) => {
    if (alreadyHasText(sl, line)) return;
    const top = 300 + i * 80;
    sl.addShape(pres.ShapeType.ellipse, {
      x: X(990), y: Y(top), w: X(42), h: X(42),
      fill: { color: T.SAGE }, line: { color: T.SAGE, width: 0 }
    });
    sl.addText(String(i + 1), {
      x: X(990), y: Y(top), w: X(42), h: X(42),
      isTextBox: true, margin: 0, fontFace: T.DISPLAY, fontSize: S(24), bold: true,
      color: T.WHITE, align: "center", valign: "middle"
    });
    sl.addText(line, {
      x: X(1056), y: Y(top + 6) + 0.10, w: X(303), h: X(30) * 2 + 0.2,
      isTextBox: true, margin: 0, fontFace: T.DISPLAY, fontSize: S(24),
      color: T.INK, lineSpacing: S(30), valign: "top"
    });
  });

  // contact block
  if (!alreadyHasText(sl, "contact")) sl.addText("Contact".toUpperCase(), {
    x: X(81), y: Y(636) + 0.12, w: X(600), h: 0.32,
    isTextBox: true, margin: 0, fontFace: T.DISPLAY, fontSize: S(24), bold: true,
    color: T.INK, valign: "top"
  });
  if (!alreadyHasText(sl, "[team name] \u00b7 [role]")) sl.addText("[TEAM NAME] \u00b7 [ROLE] \u00b7 [EMAIL] \u00b7 Nanyang Polytechnic", {
    x: X(81), y: Y(664) + 0.12, w: X(780), h: 0.34,
    isTextBox: true, margin: 0, fontFace: T.DISPLAY, fontSize: S(24),
    color: T.INK, valign: "top"
  });
  if (!alreadyHasText(sl, "aic knows who she is. nobody")) sl.addText("AIC knows who she is. Nobody knows how she is today.", {
    x: X(81), y: Y(698) + 0.12, w: X(1150), h: 0.34,
    isTextBox: true, margin: 0, fontFace: T.DISPLAY, fontSize: S(24),
    color: T.INK, transparency: 28, valign: "top"
  });
}

// ---------------------------------------------------------------- entry point
function apply(sl, slide, ctx) {
  const M = model();
  checkOrder(slide, ctx);

  // Speaker notes. content.js now extracts them in full (37,154 chars over 20 slides,
  // with the six print-only appendix pages folded in and also kept structured in
  // slide.appendices[]), so it is the authority. Our own independent extraction stays
  // as the fallback and as the cross-check in the conformance sweep.
  const mine = M.notes[slide.label] || "";
  const theirs = slide.notes || "";
  const n = theirs.length >= mine.length ? theirs : mine;
  if (n) {
    sl.addNotes(n);
    if (mine && theirs && Math.abs(mine.length - theirs.length) > 200) {
      console.error("NOTES s" + slide.n + ": content=" + theirs.length + " vs extras=" + mine.length);
    }
  }

  if (slide.n === 1) cover(sl, slide, ctx);
  if (slide.n === 34) closing(sl, slide, ctx);

  // Final count check. build.js adds exactly one slide per content object, but a module
  // may call ctx.pres.addSlide() itself, which silently changes the deck's length and
  // pushes every later slide's number out of step with the HTML.
  if (slide.n === M.order.length) {
    const made = (ctx.pres._slides || ctx.pres.slides || []).length;
    if (made !== M.order.length) {
      console.error("COUNT: deck has " + made + " slides, the HTML has " + M.order.length +
        " \u2014 a module called pres.addSlide() outside build.js's loop");
    }
  }
}

module.exports = { apply, model, plain, X, Y, S };
