// =============================================================================
// content.js  —  OWNER: text agent.  DO NOT EDIT unless you own this file.
//
// Extracts EVERY text fragment from ..\decks\sequoia-bone-sage.html and returns
// 34 slide objects with text already RESOLVED AND PAIRED, so the other modules
// never have to guess which caption belongs to which figure.
//
// -----------------------------------------------------------------------------
// COORDINATES
// -----------------------------------------------------------------------------
// The HTML canvas is 1440 x 810 px and the stylesheet states "1px here == 1pt".
// The PPTX is 13.333in x 7.5in.  Conversion helpers are exported:
//
//     IN(px)  ->  inches    (px / 108)        use for x / y / w / h
//     PT(px)  ->  points    (px * 2 / 3)      use for font sizes
//
// Every node that carries geometry gets BOTH the raw px box and the inch box:
//     { x, y, w, h }                 px, exactly as the HTML
//     { gx, gy, gw, gh }             inches, ready to hand to pptxgenjs
// `right`/`bottom` CSS offsets are resolved against the parent box, so gx is
// always a real left edge.  Geometry is absolute on the 1440x810 canvas (a
// child's px offsets are added to its parent's), NOT relative to the parent.
// Nodes with no geometry have x..gh === undefined.
//
// -----------------------------------------------------------------------------
// SLIDE OBJECT
// -----------------------------------------------------------------------------
// extract(ctx) -> Array(34) of:
// {
//   n          1-based slide number (also set by build.js; set here too)
//   label      aria-label, e.g. "Architecture — the cloud diagram"
//   kind       "light" | "dark"
//   header     { word, date }            e.g. { word:"Gotong", date:"Market · 12" }
//   blobs      ["tl","br"]               which gradient blobs the HTML paints
//
//   title      {text, tier, ...geom} | null    tier: "hero"|"title90"|"claim"
//                                              text may contain "\n" from <br>
//   subtitle   {text, ...geom} | null          .subtitle  (cover only)
//
//   body       [ {text, cls, align, ...geom} ]  top-level .body / .cardbody —
//              prose sitting directly on the slide, NOT inside a box or card.
//
//   captions   [ {text, ...geom} ]       .pcap, in document order; captions[i]
//                                        belongs under photos[i] on the 3-up
//                                        slides (both are left-to-right).
//   labels     [ {text, bold, opacity, ...geom} ]
//              .lbl20 / .lbl20b / .lbl24 and class-less positioned divs that
//              carry text (footer credits, source lines, the ask list items).
//
//   photos     [ {src, alt, ...geom} ]   src is relative to ctx.DECK.
//
//   cards      [ {tab, body, items, cream, ...geom} ]
//              A sage .card plus the white .pill tab-pill that straddles its top
//              edge, ALREADY PAIRED.  tab === "" when the card has no pill.
//              `cream` true for the one hand-rolled cream panel (slide 15),
//              which also has `heading`.  `items` is every text child in order.
//
//   boxes      [ {heading, body, metrics, steps, rows, items, hairs, ...geom} ]
//              A 3pt outlined .box and everything inside it, resolved:
//                heading  first .ch / .title90 in the box, or ""
//                body     .body / .cardbody paragraphs not consumed by a metric
//                metrics  [ {value, caption} ]  big numeral + the prose under it
//                steps    [ {num, verb, gloss} ] verb + gloss + its badge numeral
//                rows     [ {label, value} ]  left .cardbody + right-aligned .ch
//                hairs    [ {y, gy, w, gw} ]  the 1.5pt internal rules
//                items    every text child in order, if you need the raw order
//
//   metrics    [ {value, caption, ...geom} ]  every metric on the slide, boxed
//              or loose, flattened in document order.
//   steps      [ {num, verb, gloss} ]         flattened, document order.
//   rows       [ {label, value} ]             flattened, document order.
//
//   pairs      [ {fig, label, fill, ...geom} ]
//              The .spill stat pills: big figure + its lowercase slab, paired.
//              fill true = olive filled pill, false = outline only.
//
//   table      { head:[...], rows:[[...]], oursIndex, colfill, ...geom } | null
//              head/rows are plain strings, left-to-right, top-to-bottom.
//              oursIndex is the column index carrying `.ours` (the sage column).
//              Each column's px geometry is in `cols`.
//
//   chart      { texts:[{text,x,y,anchor,size,bold,fill}], ...geom } | null
//              Every <text> inside the slide's <svg class="chart">, in document
//              order, with its svg-local coordinates.  THE CHART NUMERALS AND
//              AXIS LABELS LIVE HERE — they are not in `body`.
//              The cloud-diagram slide (18) also exposes `diagram` with the
//              same shape, plus `rects` for the panel boxes.
//
//   team       [ {name, role} ]          slide 31's four portrait plates.
//   asks       [ {num, text} ]           slide 34's numbered .disc list.
//   badges     ["1","2",...]             raw .badge / .disc numerals.
//
//   notes      full speaker notes, with the print-only appendix pages that
//              follow this slide folded in under a "REFERENCE —" heading.
//              NOT truncated.
//   appendices [ {title, sub, paras:[...]} ]  those appendix pages, structured.
//
//   raw        [ {c, t, x, y, w, gx, gy, gw} ]  EVERY text fragment on the face
//              of the slide in document order, c = class, t = text.  Nothing is
//              ever dropped from here; if a resolved field above misses
//              something, it is still in raw.
//   allText    [ ... ] every string this slide accounts for, notes and header
//              included.  Used by the fragment-count verification.
// }
//
// -----------------------------------------------------------------------------
// EXPORTED HELPERS
// -----------------------------------------------------------------------------
//   extract(ctx)            the 34 slides
//   IN(px), PT(px)          unit conversion (see above)
//   txt(html)               tag-strip + entity-decode one HTML string
//   get(slide, ...cls)      raw fragments whose class matches any of cls
//   first(slide, ...cls)    text of the first such fragment, or ""
//   titleText(slide)        slide.title ? slide.title.text : ""
// =============================================================================

const fs = require("fs");
const HTML = "C:/Users/Chris Kevin Seelan/Gls/Hackathons/NYPxAlibaba Hackathon/decks/sequoia-bone-sage.html";

const IN = (px) => px / 108;
const PT = (px) => (px * 2) / 3;

// ---------------------------------------------------------------- entities ---
const ENT = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  rsquo: "\u2019", lsquo: "\u2018", rdquo: "\u201d", ldquo: "\u201c",
  mdash: "\u2014", ndash: "\u2013", hellip: "\u2026", middot: "\u00b7",
  times: "\u00d7", deg: "\u00b0", plusmn: "\u00b1", micro: "\u00b5",
  larr: "\u2190", rarr: "\u2192", bull: "\u2022", copy: "\u00a9",
  frac12: "\u00bd", prime: "\u2032", eacute: "\u00e9", sect: "\u00a7", reg: "\u00ae", trade: "\u2122", euro: "\u20ac", pound: "\u00a3", sup2: "\u00b2", sup3: "\u00b3", frac14: "\u00bc", frac34: "\u00be", ne: "\u2260", le: "\u2264", ge: "\u2265", divide: "\u00f7", minus: "\u2212", dagger: "\u2020", sbquo: "\u201a", bdquo: "\u201e", lsaquo: "\u2039", rsaquo: "\u203a", laquo: "\u00ab", raquo: "\u00bb", uarr: "\u2191", darr: "\u2193", harr: "\u2194", infin: "\u221e", asymp: "\u2248", ensp: " ", emsp: " ", thinsp: " ", shy: "",
};
const UNKNOWN_ENTITIES = new Set();
function decode(s) {
  return s.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/g, (m, g) => {
    if (g[0] === "#") {
      const n = g[1] === "x" || g[1] === "X" ? parseInt(g.slice(2), 16) : parseInt(g.slice(1), 10);
      return isNaN(n) ? m : String.fromCodePoint(n);
    }
    if (Object.prototype.hasOwnProperty.call(ENT, g)) return ENT[g];
    UNKNOWN_ENTITIES.add(g);
    return m;
  });
}
// strip tags from a raw HTML string and decode. <br> becomes a newline.
function txt(x) {
  if (!x) return "";
  return decode(String(x).replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, ""))
    .replace(/[ \t\r\f\v]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    .trim();
}

// ------------------------------------------------------------------ parser ---
const VOID = new Set(["br", "img", "hr", "input", "meta", "link", "source", "path",
  "circle", "rect", "line", "polyline", "polygon", "ellipse", "use", "stop", "area", "col"]);
// elements whose text folds into the parent's own text rather than becoming a node
const INLINE = new Set(["b", "i", "em", "strong", "u", "a", "small", "sup", "sub", "code", "tspan"]);

function parseAttrs(s) {
  const a = {};
  const re = /([a-zA-Z_:][-\w:.]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+))/g;
  let m;
  while ((m = re.exec(s)) !== null) a[m[1].toLowerCase()] = decode(m[3] !== undefined ? m[3] : m[4] !== undefined ? m[4] : m[5]);
  if (/(^|\s)aria-hidden(\s|$)/.test(s) && !a["aria-hidden"]) a["aria-hidden"] = "true";
  return a;
}
function parseStyle(s) {
  const o = {};
  if (!s) return o;
  for (const d of s.split(";")) {
    const i = d.indexOf(":");
    if (i < 0) continue;
    o[d.slice(0, i).trim().toLowerCase()] = d.slice(i + 1).trim();
  }
  return o;
}
const pxOf = (v) => {
  if (v === undefined) return undefined;
  const m = String(v).trim().match(/^(-?[\d.]+)(px)?$/);   // `left:0` is unitless and legal
  return m ? parseFloat(m[1]) : undefined;
};

// Parse one HTML fragment into a tree. Children are node objects or strings.
function parse(html) {
  const root = { tag: "#root", attrs: {}, cls: "", style: {}, children: [] };
  const stack = [root];
  const re = /<\/?([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^>])*?)(\/?)>/g;
  let last = 0, m;
  // force=true for the newline a <br> contributes: it is whitespace, but it is
  // CONTENT - dropping it welds two lines into one word ("Five"+"years").
  const pushText = (s, force) => {
    if (force || /\S/.test(s)) stack[stack.length - 1].children.push(s);
    // whitespace-only run BETWEEN two tags: HTML collapses it to one space, and
    // it is the only thing separating two adjacent <b> runs. Keep it, or
    // "recite.</b> <b>One:" welds into one token.
    else if (s.length) stack[stack.length - 1].children.push(" ");
  };
  while ((m = re.exec(html)) !== null) {
    pushText(html.slice(last, m.index));
    last = re.lastIndex;
    const tag = m[1].toLowerCase();
    const closing = m[0][1] === "/";
    if (closing) {
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].tag === tag) { stack.length = i; break; }
      }
      continue;
    }
    const attrs = parseAttrs(m[2]);
    if (tag === "br") { pushText("\n", true); continue; }
    const node = {
      tag, attrs,
      cls: (attrs.class || "").trim(),
      style: parseStyle(attrs.style),
      children: [],
    };
    stack[stack.length - 1].children.push(node);
    if (!VOID.has(tag) && m[3] !== "/") stack.push(node);
  }
  pushText(html.slice(last));
  return root;
}

// Own text of a node: its string children plus inline descendants, not its
// block children (those become fragments of their own).
function ownText(node) {
  let s = "";
  for (const c of node.children) {
    if (typeof c === "string") s += c;
    else if (INLINE.has(c.tag)) s += ownText(c);
  }
  return decode(s).replace(/[ \t\r\f\v]+/g, " ").replace(/ ?\n ?/g, "\n").trim();
}

// Absolute geometry on the 1440x810 canvas.
// Border widths. The deck sets *{box-sizing:border-box}, so a declared width
// INCLUDES the border, and an absolutely-positioned child is laid out against the
// parent's PADDING box - inset by the border width on every side. Miss this and
// every child of a .box / .card comes back 3px short on both axes.
const BORDERED = /(^| )(box|card|pill|badge|photo|plate|port|spill|bsq)( |$)/;
function borderOf(node) {
  if (node.tag === "svg" || node.tag === "g" || node.tag === "rect") return 0;
  const m = /(?:^|;)\s*border\s*:\s*([\d.]+)px/.exec(node.attrs.style || "");
  if (m) return parseFloat(m[1]);
  return BORDERED.test(node.cls) ? 3 : 0;
}

function geom(node, parent) {
  const st = node.style, a = node.attrs;
  const pb = parent ? (parent._border || 0) : 0;
  const pw = (parent && parent._w !== undefined ? parent._w : 1440) - 2 * pb;
  const ph = (parent && parent._h !== undefined ? parent._h : 810) - 2 * pb;
  const px0 = (parent && parent._x !== undefined ? parent._x : 0) + pb;
  const py0 = (parent && parent._y !== undefined ? parent._y : 0) + pb;
  node._border = borderOf(node);
  let w = pxOf(st.width), h = pxOf(st.height);
  if (w === undefined && a.width && /^[\d.]+$/.test(a.width)) w = parseFloat(a.width);
  if (h === undefined && a.height && /^[\d.]+$/.test(a.height)) h = parseFloat(a.height);
  // class-driven intrinsic sizes from the stylesheet
  const C = " " + node.cls + " ";
  if (/ spill /.test(C)) { if (w === undefined) w = 538; if (h === undefined) h = 66; }
  if (/ badge /.test(C)) { if (w === undefined) w = 97; if (h === undefined) h = 97; }
  if (/ disc /.test(C)) { if (w === undefined) w = 42; if (h === undefined) h = 42; }
  if (/ plate /.test(C)) { if (w === undefined) w = 279; if (h === undefined) h = 197; }
  if (/ port /.test(C)) { if (w === undefined) w = 233; if (h === undefined) h = 234; }
  if (/ pill /.test(C) && h === undefined) h = 64;
  if (/ hair /.test(C) && h === undefined) h = 1.5;
  if (/ rrule /.test(C)) { if (w === undefined) w = 1278; if (h === undefined) h = 1.5; }
  if (/ tbl /.test(C)) { if (w === undefined) w = 1278; if (st.left === undefined) st.left = "81px"; }
  let l = pxOf(st.left), t = pxOf(st.top);
  if (l === undefined && a.x !== undefined && /^-?[\d.]+$/.test(a.x)) l = parseFloat(a.x);
  if (t === undefined && a.y !== undefined && /^-?[\d.]+$/.test(a.y)) t = parseFloat(a.y);
  const r = pxOf(st.right), b = pxOf(st.bottom);
  // Resolve right:/bottom: against the parent's padding box into a REAL left/top
  // edge. When the element is auto-width - a .ch that shrinks to fit its text -
  // the exact left edge cannot be known without measuring glyphs, so emit the
  // whole available band plus alignRight:true. A right-aligned text box spanning
  // that band and ending at xr renders identically to the browser.
  if (l === undefined && r !== undefined) {
    if (w !== undefined) l = pw - r - w;
    else { l = 0; w = pw - r; }
  }
  if (t === undefined && b !== undefined) {
    if (h !== undefined) t = ph - b - h;
    else { t = 0; h = ph - b; }
  }
  const hasPos = l !== undefined || t !== undefined;
  node._x = hasPos ? px0 + (l !== undefined ? l : 0) : px0;
  node._y = hasPos ? py0 + (t !== undefined ? t : 0) : py0;
  node._w = w !== undefined ? w : (hasPos ? undefined : pw);
  node._h = h !== undefined ? h : (hasPos ? undefined : ph);
  node._rightOffset = r;
  if (!hasPos && w === undefined && h === undefined) return null;
  const g = {};
  if (l !== undefined || r !== undefined) { g.x = node._x; g.gx = IN(node._x); }
  if (t !== undefined || b !== undefined) { g.y = node._y; g.gy = IN(node._y); }
  if (w !== undefined) { g.w = w; g.gw = IN(w); }
  if (h !== undefined) { g.h = h; g.gh = IN(h); }
  if (r !== undefined) {
    g.right = r; g.alignRight = true;
    g.xr = px0 + pw - r; g.gxr = IN(g.xr);          // exact right edge
  }
  if (b !== undefined) {
    g.bottom = b; g.alignBottom = true;
    g.yb = py0 + ph - b; g.gyb = IN(g.yb);          // exact bottom edge
  }
  if (node._border) { g.border = node._border; }
  return Object.keys(g).length ? g : null;
}

// ------------------------------------------------------------------ walker ---
const SKIP_CLS = /\b(grain|blob|hdr-rule|hdr-mark|notes|appendix|colfill|rrule|bsq|plate|port|box|card|hair)\b/;

function walk(node, parent, out, ctxState) {
  for (const c of node.children) {
    if (typeof c === "string") continue;
    c._parent = node;
    // Inline elements (<b>, <i>, <a>...) are NOT nodes: their text is already
    // folded into the parent by ownText(). Listing them separately leaked every
    // bolded phrase inside .notes into the slide face as a stray label.
    if (INLINE.has(c.tag)) continue;
    const g = geom(c, node);
    c._geom = g || {};
    out.push(c);
    if (!VOID.has(c.tag)) walk(c, node, out, ctxState);
  }
}

function flatten(root) {
  const out = [];
  walk(root, null, out, {});
  return out;
}

const clsHas = (n, k) => new RegExp("(^| )" + k + "( |$)").test(n.cls);
const geomOf = (n) => {
  const g = n._geom || {};
  const o = {};
  for (const k of ["x", "y", "w", "h", "gx", "gy", "gw", "gh",
    "alignRight", "xr", "gxr", "right", "alignBottom", "yb", "gyb", "bottom", "border"])
    if (g[k] !== undefined) o[k] = g[k];
  return o;
};
const frag = (n) => {
  const g = geomOf(n);
  // An element positioned with right: renders right-aligned even with no
  // text-align, so report the alignment it ACTUALLY renders with.
  const align = n.style["text-align"] || (g.alignRight ? "right" : "left");
  return Object.assign({ cls: n.cls, text: ownText(n), align }, g);
};

// text-bearing classes on the face of a slide
const FACE = ["hero", "subtitle", "title90", "claim", "body", "cardbody", "verb",
  "gloss", "ch", "metric", "lbl20", "lbl20b", "lbl24", "pcap", "pl", "fig",
  "slab", "cell", "chd", "badge", "disc", "portnote"];

// -------------------------------------------------------------- the engine ---
function buildSlide(sec, label, cls) {
  const kind = /\bdark\b/.test(cls) ? "dark" : "light";
  const nodes = flatten(sec);

  const s = {
    label, kind,
    header: { word: "", date: "" },
    blobs: [],
    title: null, subtitle: null,
    body: [], captions: [], labels: [], photos: [],
    cards: [], boxes: [], metrics: [], steps: [], rows: [],
    pairs: [], table: null, chart: null, diagram: null,
    team: [], asks: [], badges: [],
    notes: "", appendices: [], raw: [], allText: [],
  };

  // ---- header / chrome ----
  for (const n of nodes) {
    if (clsHas(n, "hdr-word")) s.header.word = ownText(n);
    if (clsHas(n, "hdr-date")) s.header.date = ownText(n);
    if (clsHas(n, "blob")) { if (/blob-tl/.test(n.cls)) s.blobs.push("tl"); if (/blob-br/.test(n.cls)) s.blobs.push("br"); }
  }

  // ---- notes ----
  const noteNodes = nodes.filter((n) => clsHas(n, "notes"));
  s.notes = noteNodes.map((n) => innerText(n)).join("\n\n").trim();
  s.notesTall = noteNodes.some((n) => /\btall\b/.test(n.cls));

  // ---- photographs ----
  for (const n of nodes) {
    if (!clsHas(n, "photo")) continue;
    const img = nodes.find((m) => m.tag === "img" && m._parent === n);
    s.photos.push(Object.assign({
      src: img ? img.attrs.src : "",
      alt: img ? img.attrs.alt || "" : "",
    }, geomOf(n)));
  }

  // ---- charts / diagrams (svg class="chart") ----
  for (const n of nodes) {
    if (n.tag !== "svg" || !clsHas(n, "chart")) continue;
    const texts = nodes.filter((m) => m.tag === "text" && isDescendant(m, n)).map((m) => ({
      text: ownText(m),
      x: m.attrs.x !== undefined ? parseFloat(m.attrs.x) : undefined,
      y: (m.attrs.y !== undefined ? parseFloat(m.attrs.y) : 0) + (m.attrs.dy ? parseFloat(m.attrs.dy) : 0),
      anchor: m.attrs["text-anchor"] || attrFromAncestors(m, n, "text-anchor") || "start",
      size: num(m.attrs["font-size"] || attrFromAncestors(m, n, "font-size")),
      bold: (m.attrs["font-weight"] || attrFromAncestors(m, n, "font-weight")) === "700",
      fill: m.attrs.fill || attrFromAncestors(m, n, "fill") || "",
      cls: m.cls,
    })).filter((t) => t.text);
    const sk = (m, k) => m.attrs[k] !== undefined ? m.attrs[k] : attrFromAncestors(m, n, k);
    const rects = nodes.filter((m) => m.tag === "rect" && isDescendant(m, n)).map((m) => ({
      x: num(m.attrs.x), y: num(m.attrs.y), w: num(m.attrs.width), h: num(m.attrs.height),
      rx: num(m.attrs.rx), fill: sk(m, "fill") || "",
      // the ACTUAL stroke, inherited down the <g> chain. "" means no stroke -
      // never infer one from whether the rect is filled.
      stroke: sk(m, "stroke") || "", strokeWidth: num(sk(m, "stroke-width")),
      dash: sk(m, "stroke-dasharray") || "",
      dashed: !!sk(m, "stroke-dasharray"),
    }));
    // horizontal gridlines (slides 8 and 11) and any other <line>
    const lines = nodes.filter((m) => m.tag === "line" && isDescendant(m, n)).map((m) => ({
      x1: num(m.attrs.x1), y1: num(m.attrs.y1), x2: num(m.attrs.x2), y2: num(m.attrs.y2),
      stroke: sk(m, "stroke") || "", width: num(sk(m, "stroke-width")),
      opacity: num(sk(m, "stroke-opacity")),
    }));
    const paths = nodes.filter((m) => m.tag === "path" && isDescendant(m, n)).map((m) => ({
      d: m.attrs.d || "", stroke: m.attrs.stroke || attrFromAncestors(m, n, "stroke") || "",
      width: num(m.attrs["stroke-width"] || attrFromAncestors(m, n, "stroke-width")),
      arrow: !!(m.attrs["marker-end"] || attrFromAncestors(m, n, "marker-end")),
      fill: m.attrs.fill || attrFromAncestors(m, n, "fill") || "",
    }));
    const dots = nodes.filter((m) => m.tag === "circle" && isDescendant(m, n)).map((m) => ({
      cx: num(m.attrs.cx), cy: num(m.attrs.cy), r: num(m.attrs.r),
      fill: sk(m, "fill") || "",
      stroke: sk(m, "stroke") || "", strokeWidth: num(sk(m, "stroke-width")),
    }));
    const vb = (n.attrs.viewbox || "").split(/[\s,]+/).map(Number);
    const obj = Object.assign({
      texts, rects, lines, paths, dots,
      viewBox: vb.length === 4 ? { x: vb[0], y: vb[1], w: vb[2], h: vb[3] } : null,
      ariaLabel: n.attrs["aria-label"] || "",
    }, geomOf(n));
    if (/diagram/i.test(obj.ariaLabel)) s.diagram = obj; else if (!s.chart) s.chart = obj;
    if (!s.chart) s.chart = obj;
  }

  // ---- stat pills (.spill): fig + slab already paired ----
  for (const n of nodes) {
    if (!clsHas(n, "spill")) continue;
    const kids = nodes.filter((m) => m._parent === n);
    const fig = kids.find((m) => clsHas(m, "fig"));
    const slab = kids.find((m) => clsHas(m, "slab"));
    s.pairs.push(Object.assign({
      fig: fig ? ownText(fig) : "",
      label: slab ? ownText(slab) : "",
      fill: /\bfill\b/.test(n.cls),
    }, geomOf(n)));
  }

  // ---- badges / discs ----
  for (const n of nodes) if (clsHas(n, "badge") || clsHas(n, "disc")) s.badges.push(ownText(n));

  // ---- cards (.card, and the one hand-rolled cream panel) + their pill tabs ---
  const pills = nodes.filter((n) => clsHas(n, "pill"));
  const usedPills = new Set();
  const cardNodes = nodes.filter((n) =>
    clsHas(n, "card") ||
    (n.tag === "div" && !n.cls.replace(/\babs\b/g, "").trim() && /background:#E7E5D7/i.test(n.attrs.style || "")));
  for (const n of cardNodes) {
    const kids = nodes.filter((m) => m._parent === n && ownText(m));
    const tabNode = pills.find((p) => !usedPills.has(p) &&
      Math.abs((p._geom.x || 0) - ((n._geom.x || 0) + 28)) < 4 &&
      Math.abs((p._geom.y || 0) - ((n._geom.y || 0) - 32)) < 6);
    if (tabNode) usedPills.add(tabNode);
    const pl = tabNode ? nodes.find((m) => m._parent === tabNode && clsHas(m, "pl")) : null;
    const headNode = kids.find((m) => clsHas(m, "ch"));
    const bodyNodes = kids.filter((m) => clsHas(m, "cardbody") || clsHas(m, "body"));
    s.cards.push(Object.assign({
      tab: pl ? ownText(pl) : tabNode ? ownText(tabNode) : "",
      heading: headNode ? ownText(headNode) : "",
      body: bodyNodes.map((m) => ownText(m)).join("\n"),
      items: kids.map(frag),
      cream: !clsHas(n, "card"),
      tabGeom: tabNode ? geomOf(tabNode) : null,
    }, geomOf(n)));
    kids.forEach((k) => { k._consumed = true; });
  }
  // any pill that did not straddle a card (none today, but do not lose it)
  for (const p of pills) {
    if (usedPills.has(p)) continue;
    const pl = nodes.find((m) => m._parent === p && clsHas(m, "pl"));
    s.cards.push(Object.assign({ tab: pl ? ownText(pl) : ownText(p), heading: "", body: "", items: [], cream: false, orphanTab: true }, geomOf(p)));
  }

  // ---- boxes (.box) and everything resolved inside them ----
  const badgeNodes = nodes.filter((n) => clsHas(n, "badge"));
  for (const n of nodes) {
    if (!clsHas(n, "box")) continue;
    const kids = nodes.filter((m) => m._parent === n);
    const textKids = kids.filter((m) => ownText(m));
    const box = Object.assign({
      heading: "", body: [], metrics: [], steps: [], rows: [],
      hairs: kids.filter((m) => clsHas(m, "hair")).map((m) => ({ y: m._geom.y, gy: m._geom.gy, w: m._geom.w, gw: m._geom.gw })),
      items: textKids.map(frag),
    }, geomOf(n));

    // metric + the prose underneath it
    for (let i = 0; i < textKids.length; i++) {
      const k = textKids[i];
      if (!clsHas(k, "metric")) continue;
      const cap = textKids.slice(i + 1).find((m) => clsHas(m, "body") || clsHas(m, "cardbody"));
      box.metrics.push(Object.assign({ value: ownText(k), caption: cap ? ownText(cap) : "" }, geomOf(k)));
      if (cap) cap._consumed = true;
    }
    // verb + gloss, numbered by the badge sitting on the box's left edge
    const verbs = textKids.filter((m) => clsHas(m, "verb"));
    for (let i = 0; i < verbs.length; i++) {
      const v = verbs[i];
      const gl = textKids.slice(textKids.indexOf(v) + 1).find((m) => clsHas(m, "gloss"));
      const bd = badgeNodes.find((b) => Math.abs((b._geom.y || 0) + 48 - ((v._geom.y || 0) + 20)) < 40);
      box.steps.push(Object.assign({
        num: bd ? ownText(bd) : String(i + 1),
        verb: ownText(v),
        gloss: gl ? ownText(gl) : "",
      }, geomOf(v)));
      if (gl) gl._consumed = true;
    }
    // left label + right-aligned value (the operator table on slide 30)
    const lefts = textKids.filter((m) => clsHas(m, "cardbody") && !m._consumed && !m._geom.alignRight);
    for (const L of lefts) {
      const R = textKids.find((m) => clsHas(m, "ch") && m._geom.alignRight && Math.abs((m._geom.y || 0) - (L._geom.y || 0)) < 12);
      if (!R) continue;
      box.rows.push({ label: ownText(L), value: ownText(R) });
      L._consumed = true; R._consumed = true;
    }
    // heading: a .ch or a .title90 inside the box
    const hd = textKids.find((m) => (clsHas(m, "ch") || clsHas(m, "title90")) && !m._consumed);
    if (hd) { box.heading = ownText(hd); hd._consumed = true; }
    // whatever prose is left
    for (const k of textKids) {
      if (k._consumed || clsHas(k, "metric") || clsHas(k, "verb")) continue;
      if (clsHas(k, "body") || clsHas(k, "cardbody") || clsHas(k, "gloss") || clsHas(k, "ch")) {
        box.body.push(frag(k));
        k._consumed = true;
      }
    }
    s.boxes.push(box);
    s.metrics.push(...box.metrics);
    s.steps.push(...box.steps);
    s.rows.push(...box.rows);
  }

  // ---- the comparison table ----
  const tbl = nodes.find((n) => clsHas(n, "tbl"));
  if (tbl) {
    const cells = nodes.filter((n) => clsHas(n, "cell") || clsHas(n, "chd"));
    const colX = [...new Set(cells.map((c) => c._geom.x))].sort((a, b) => a - b);
    const byRow = new Map();
    for (const c of cells) {
      const key = Math.round((c._geom.y || 0) / 4) * 4;
      let best = [...byRow.keys()].find((k) => Math.abs(k - key) <= 8);
      if (best === undefined) { best = key; byRow.set(best, []); }
      byRow.get(best).push(c);
    }
    const rowKeys = [...byRow.keys()].sort((a, b) => a - b);
    const asRow = (arr) => {
      const r = new Array(colX.length).fill("");
      for (const c of arr) r[colX.indexOf(c._geom.x)] = ownText(c);
      return r;
    };
    const headArr = byRow.get(rowKeys[0]).sort((a, b) => a._geom.x - b._geom.x);
    const oursIndex = colX.indexOf((cells.find((c) => /\bours\b/.test(c.cls)) || {})._geom ?
      cells.find((c) => /\bours\b/.test(c.cls))._geom.x : -1);
    const fillNode = nodes.find((n) => clsHas(n, "colfill"));
    s.table = Object.assign({
      head: asRow(headArr),
      rows: rowKeys.slice(1).map((k) => asRow(byRow.get(k).sort((a, b) => a._geom.x - b._geom.x))),
      oursIndex,
      cols: colX.map((x) => { const c = cells.find((q) => q._geom.x === x); return { x, gx: IN(x), w: c._geom.w, gw: IN(c._geom.w) }; }),
      rules: nodes.filter((n) => clsHas(n, "rrule")).map((n) => ({ y: n._geom.y, gy: n._geom.gy })),
      colfill: fillNode ? geomOf(fillNode) : null,
    }, geomOf(tbl));
  }

  // ---- team plates ----
  const plates = nodes.filter((n) => clsHas(n, "plate"));
  if (plates.length) {
    const names = nodes.filter((n) => clsHas(n, "ch") && !n._consumed && ownText(n));
    for (let i = 0; i < names.length; i++) {
      const nm = names[i];
      const role = nodes.find((m) => clsHas(m, "cardbody") && !m._consumed &&
        Math.abs((m._geom.x || 0) - (nm._geom.x || 0)) < 6 && (m._geom.y || 0) > (nm._geom.y || 0));
      s.team.push(Object.assign({
        name: ownText(nm),
        role: role ? ownText(role) : "",
        plate: plates[i] ? geomOf(plates[i]) : null,
        port: geomOf(nodes.filter((n) => clsHas(n, "port"))[i] || { _geom: {} }),
      }, geomOf(nm)));
      nm._consumed = true;
      if (role) role._consumed = true;
    }
  }

  // ---- the numbered ask list (.disc + a class-less positioned div) ----
  const discs = nodes.filter((n) => clsHas(n, "disc"));
  for (const d of discs) {
    const t = nodes.find((m) => m !== d && !m._consumed && ownText(m) && !m.cls.replace(/\babs\b/g, "").trim() &&
      Math.abs((m._geom.y || 0) - (d._geom.y || 0)) < 14 && (m._geom.x || 0) > (d._geom.x || 0));
    s.asks.push(Object.assign({ num: ownText(d), text: t ? ownText(t) : "" }, geomOf(d)));
    if (t) t._consumed = true;
  }

  // ---- title / subtitle / loose prose / captions / labels ----
  for (const n of nodes) {
    if (n._consumed) continue;
    const t = ownText(n);
    if (!t) continue;
    if (SKIP_CLS.test(n.cls) || clsHas(n, "hdr-word") || clsHas(n, "hdr-date")) continue;
    if (isInside(n, nodes, ["box", "card", "tbl", "pill", "spill"]) || n.tag === "text") continue;
    if (clsHas(n, "apx-title") || clsHas(n, "apx-sub") || n.tag === "p") continue;
    if ((clsHas(n, "hero") || clsHas(n, "title90") || clsHas(n, "claim")) && !s.title) {
      s.title = Object.assign({ text: t, tier: clsHas(n, "hero") ? "hero" : clsHas(n, "title90") ? "title90" : "claim" }, geomOf(n));
      n._consumed = true; continue;
    }
    if (clsHas(n, "subtitle")) { s.subtitle = Object.assign({ text: t }, geomOf(n)); n._consumed = true; continue; }
    if (clsHas(n, "pcap")) { s.captions.push(Object.assign({ text: t }, geomOf(n))); n._consumed = true; continue; }
    if (clsHas(n, "body") || clsHas(n, "cardbody")) {
      s.body.push(Object.assign({ text: t, cls: n.cls, align: (n.style["text-align"] || "left") }, geomOf(n)));
      n._consumed = true; continue;
    }
    if (clsHas(n, "metric")) { s.metrics.push(Object.assign({ value: t, caption: "", loose: true }, geomOf(n))); n._consumed = true; continue; }
    if (clsHas(n, "badge") || clsHas(n, "disc")) { n._consumed = true; continue; }
    // lbl20 / lbl20b / lbl24 / class-less positioned text
    s.labels.push(Object.assign({
      text: t,
      bold: clsHas(n, "lbl20b") || /font-weight:\s*700/.test(n.attrs.style || ""),
      opacity: n.style.opacity ? parseFloat(n.style.opacity) : 1,
      cls: n.cls,
    }, geomOf(n)));
    n._consumed = true;
  }
  // loose metric + the body line under it (hardware slide's left column)
  for (const m of s.metrics) {
    if (!m.loose || m.caption) continue;
    const cap = s.body.filter((b) => b.y > m.y).sort((a, b) => a.y - b.y)[0];
    if (cap) m.caption = cap.text;
  }

  // ---- raw: every fragment on the face of the slide, document order ----
  for (const n of nodes) {
    if (n.tag === "p" || clsHas(n, "apx-title") || clsHas(n, "apx-sub")) continue;
    if (isInside(n, nodes, ["notes"]) || clsHas(n, "notes")) continue;
    if (clsHas(n, "hdr-word") || clsHas(n, "hdr-date")) continue;
    const t = ownText(n);
    if (!t) continue;
    s.raw.push(Object.assign({ c: n.cls || n.tag, t }, geomOf(n)));
  }

  // ---- everything this slide accounts for, for the fragment audit ----
  s.allText = [s.header.word, s.header.date, ...s.raw.map((r) => r.t), s.notes];
  return s;
}

function num(v) { const n = parseFloat(v); return isNaN(n) ? undefined : n; }
function isDescendant(n, anc) { let p = n._parent; while (p) { if (p === anc) return true; p = p._parent; } return false; }
function isInside(n, nodes, classes) {
  let p = n._parent;
  while (p) { if (classes.some((c) => clsHas(p, c))) return true; p = p._parent; }
  return false;
}
function attrFromAncestors(n, stop, attr) {
  let p = n._parent;
  while (p) { if (p.attrs && p.attrs[attr] !== undefined) return p.attrs[attr]; if (p === stop) break; p = p._parent; }
  return undefined;
}
// full text of a node including block descendants (used for .notes)
function innerText(node) {
  let s = "";
  for (const c of node.children) s += typeof c === "string" ? c : INLINE.has(c.tag) ? ownText(c) : " " + innerText(c) + " ";
  return decode(s).replace(/[ \t\r\f\v]+/g, " ").replace(/ ?\n ?/g, "\n").trim();
}

// ------------------------------------------------------------------ public ---
function extract(ctx) {
  const src = fs.readFileSync(HTML, "utf8")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "");

  const sections = [];
  const re = /<section\b([^>]*)>([\s\S]*?)<\/section>/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    const a = parseAttrs(m[1]);
    sections.push({ cls: a.class || "", label: txt(a["aria-label"] || ""), html: m[2] });
  }

  const deck = [];
  for (const sec of sections) {
    if (/\bappendix\b/.test(sec.cls)) {
      const root = parse(sec.html);
      const nodes = flatten(root);
      const apx = {
        title: txt((nodes.find((n) => clsHas(n, "apx-title")) || { children: [] }) && ownText(nodes.find((n) => clsHas(n, "apx-title")) || { children: [] })),
        sub: ownText(nodes.find((n) => clsHas(n, "apx-sub")) || { children: [] }),
        paras: nodes.filter((n) => n.tag === "p").map((n) => innerText(n)).filter(Boolean),
        label: sec.label,
      };
      if (deck.length) {
        const prev = deck[deck.length - 1];
        prev.appendices.push(apx);
        prev.notes = (prev.notes + "\n\nREFERENCE \u2014 " + sec.label + "\n" +
          [apx.title, apx.sub, ...apx.paras].filter(Boolean).join("\n")).trim();
        prev.allText = [prev.header.word, prev.header.date, ...prev.raw.map((r) => r.t), prev.notes];
      }
      continue;
    }
    if (!/\bslide\b/.test(sec.cls)) continue;
    deck.push(buildSlide(parse(sec.html), sec.label, sec.cls));
  }
  deck.forEach((s, i) => { s.n = i + 1; });
  if (UNKNOWN_ENTITIES.size) console.error("content.js: undecoded entities: " + [...UNKNOWN_ENTITIES].join(", "));
  return deck;
}

const get = (slide, ...k) => (slide.raw || []).filter((i) => k.some((x) => new RegExp("(^| )" + x + "( |$)").test(i.c)));
const first = (slide, ...k) => { const r = get(slide, ...k); return r.length ? r[0].t : ""; };
const titleText = (slide) => (slide.title ? slide.title.text : "");

module.exports = { extract, get, first, titleText, txt, IN, PT, HTML };
