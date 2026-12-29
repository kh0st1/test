const pptxgen = require("pptxgenjs");
const fs = require("fs");
const path = require("path");

const DECK = "C:/Users/Chris Kevin Seelan/Gls/Hackathons/NYPxAlibaba Hackathon/decks";
const HERE = __dirname;
const raw = JSON.parse(fs.readFileSync(DECK + "/_deck.json", "utf8"));

const BONE = "E7E5D7", INK = "222223", SAGE = "869A69", BLUE = "65AAC2", WHITE = "FFFFFF";
const BONE_DIM = "9D9B91", INK_DIM = "6E6E69";
const DISP = "Century Gothic", BODY = "Segoe UI";
const W = 13.333, H = 7.5, M = 0.75;
const LW = 5.5, RX = 6.95, RW = 5.63;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "Gotong"; pres.title = "Gotong";
pres.theme = { headFontFace: DISP, bodyFontFace: BODY };

const pic = (p) => { const f = path.join(DECK, p); return fs.existsSync(f) ? f : null; };
const is = (c, ...k) => k.some((x) => new RegExp("\\b" + x, "i").test(c));

// fold appendices into the previous slide's notes
const deck = [];
raw.forEach((s) => {
  if (s.kind === "appendix") {
    if (deck.length) {
      const p = deck[deck.length - 1];
      p.notes = ((p.notes || "") + "\n\nREFERENCE — " + s.label + "\n" +
        s.items.map((i) => i.t).join(" ") + " " + (s.notes || "")).trim();
    }
  } else deck.push({ ...s });
});

const chrome = (sl, dark, n, label) => {
  const ink = dark ? BONE : INK, dim = dark ? BONE_DIM : INK_DIM;
  sl.addShape(pres.ShapeType.rect, { x: M, y: 0.47, w: 0.1, h: 0.1, fill: { color: ink }, line: { color: ink } });
  sl.addText("GOTONG", { x: M + 0.2, y: 0.38, w: 3, h: 0.28, isTextBox: true, margin: 0, fontFace: DISP, fontSize: 10.5, bold: true, color: ink, charSpacing: 1.2, valign: "middle" });
  sl.addText(label.replace(/\s*[—–-]\s*/g, " \u00b7 ") + "  \u00b7  " + n, { x: W - M - 6.8, y: 0.38, w: 6.8, h: 0.28, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 10.5, color: dim, align: "right", valign: "middle" });
  sl.addShape(pres.ShapeType.line, { x: M, y: 0.76, w: W - M * 2, h: 0, line: { color: dark ? "474742" : "C7C5BA", width: 0.75 } });
};

const addTitle = (sl, t, dark, w) => {
  const sz = t.length > 60 ? 26 : t.length > 40 ? 29 : 33;
  sl.addText(t.toUpperCase(), { x: M, y: 1.08, w, h: 2.3, isTextBox: true, margin: 0, fontFace: DISP, fontSize: sz, bold: true, color: dark ? BONE : INK, lineSpacing: sz * 1.07, valign: "top" });
  const lines = Math.ceil(t.length / (w * 72 / (sz * 0.62)));
  return 1.08 + lines * sz * 1.07 / 72 + 0.34;
};

const statPill = (sl, x, y, w, fig, lab) => {
  sl.addShape(pres.ShapeType.roundRect, { x, y, w, h: 0.44, rectRadius: 0.22, fill: { color: SAGE }, line: { color: SAGE } });
  sl.addText([
    { text: fig + "    ", options: { bold: true, fontSize: 13.5, fontFace: DISP, color: WHITE } },
    { text: lab, options: { fontSize: 11, fontFace: BODY, color: "EEF2E8" } },
  ], { x: x + 0.26, y, w: w - 0.45, h: 0.44, isTextBox: true, margin: 0, valign: "middle" });
};

const metricBox = (sl, x, y, w, h, fig, cap, dark) => {
  sl.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.06, fill: { color: "FFFFFF", transparency: 100 }, line: { color: dark ? BONE_DIM : INK, width: 0.75 } });
  sl.addText(fig, { x: x + 0.26, y: y + 0.14, w: w - 0.5, h: 0.72, isTextBox: true, margin: 0, fontFace: DISP, fontSize: 36, bold: true, color: dark ? BONE : INK, valign: "middle" });
  if (cap) sl.addText(cap, { x: x + 0.26, y: y + 0.88, w: w - 0.5, h: h - 1.0, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 12, color: dark ? BONE_DIM : INK_DIM, lineSpacing: 17, valign: "top" });
};

const sageCard = (sl, x, y, w, h, tab, body) => {
  sl.addShape(pres.ShapeType.roundRect, { x, y: y + 0.17, w, h: h - 0.17, rectRadius: 0.07, fill: { color: SAGE }, line: { color: SAGE } });
  if (tab) {
    const pw = Math.min(w - 0.5, 0.115 * tab.length + 0.92);
    sl.addShape(pres.ShapeType.roundRect, { x: x + 0.22, y, w: pw, h: 0.36, rectRadius: 0.18, fill: { color: WHITE }, line: { color: INK, width: 0.75 } });
    sl.addText(tab.toUpperCase(), { x: x + 0.36, y, w: pw - 0.64, h: 0.36, isTextBox: true, margin: 0, fontFace: DISP, fontSize: 9.5, bold: true, color: INK, charSpacing: 0.5, valign: "middle" });
    sl.addShape(pres.ShapeType.rect, { x: x + 0.22 + pw - 0.30, y: y + 0.11, w: 0.14, h: 0.14, fill: { color: BLUE }, line: { color: BLUE } });
  }
  sl.addText(body, { x: x + 0.3, y: y + (tab ? 0.62 : 0.34), w: w - 0.6, h: h - (tab ? 0.8 : 0.5), isTextBox: true, margin: 0, fontFace: BODY, fontSize: 12.5, color: WHITE, lineSpacing: 17, valign: "top" });
};

deck.forEach((s, idx) => {
  const n = idx + 1, dark = s.kind === "dark";
  const ink = dark ? BONE : INK, dim = dark ? BONE_DIM : INK_DIM;
  const sl = pres.addSlide();
  sl.addImage({ path: path.join(HERE, dark ? "bg-dark.png" : "bg-light.png"), x: 0, y: 0, w: W, h: H });

  const It = s.items.filter((i) => !is(i.c, "hdr-word", "hdr-date", "apx-"));
  const claim = (It.find((i) => is(i.c, "claim", "title90")) || {}).t || "";
  const figs = [], metrics = [], cards = [], bodies = [], cells = [], verbs = [];
  let pendFig = null, pendMetric = null, pendTab = null, pendVerb = null;
  It.forEach((i) => {
    if (is(i.c, "claim", "title90")) return;
    if (is(i.c, "spill", "fig")) { pendFig = i.t; return; }
    if (is(i.c, "slab")) { figs.push([pendFig || "", i.t]); pendFig = null; return; }
    if (is(i.c, "metric")) { if (pendMetric) metrics.push([pendMetric, ""]); pendMetric = i.t; return; }
    if (is(i.c, "badge", "pill", "lbl20")) { pendTab = i.t; return; }
    if (is(i.c, "cardbody")) { cards.push([pendTab || "", i.t]); pendTab = null; return; }
    if (is(i.c, "cell")) { cells.push(i.t); return; }
    if (is(i.c, "verb")) { pendVerb = i.t; return; }
    if (is(i.c, "gloss")) { verbs.push([pendVerb || "", i.t]); pendVerb = null; return; }
    if (is(i.c, "body", "pcap", "ch")) {
      if (pendMetric) { metrics.push([pendMetric, i.t]); pendMetric = null; }
      else bodies.push(i.t);
    }
  });
  if (pendMetric) metrics.push([pendMetric, ""]);
  const photo = s.photos.length ? pic(s.photos[0]) : null;

  // ---- COVER ----
  if (n === 1) {
    chrome(sl, dark, n, "December 2026");
    sl.addText("GOTONG.", { x: M, y: 1.95, w: 11, h: 1.5, isTextBox: true, margin: 0, fontFace: DISP, fontSize: 86, bold: true, color: ink, charSpacing: -1 });
    sl.addText("AIC knows who she is.\nNobody knows how\nshe is today.", { x: M, y: 3.5, w: 9, h: 2.0, isTextBox: true, margin: 0, fontFace: DISP, fontSize: 28, color: ink, lineSpacing: 38 });
    sl.addText("[TEAM NAME]  \u00b7  Nanyang Polytechnic  \u00b7  NYP \u00d7 Alibaba Cloud Hackathon", { x: M, y: 5.95, w: 11, h: 0.3, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 11, color: dim });
    if (s.notes) sl.addNotes(s.notes);
    return;
  }

  chrome(sl, dark, n, s.label);

  // ---- CLOSING ----
  if (/closing/i.test(s.label)) {
    const hero = (It.find((i) => is(i.c, "hero")) || {}).t || "How is she today?";
    sl.addText(hero.toUpperCase().replace(/ TODAY/, "\nTODAY"), { x: M, y: 1.3, w: 11, h: 2.2, isTextBox: true, margin: 0, fontFace: DISP, fontSize: 60, bold: true, color: ink, lineSpacing: 64 });
    sl.addText("THE ASK \u2014 A PILOT", { x: M, y: 3.95, w: 5, h: 0.28, isTextBox: true, margin: 0, fontFace: DISP, fontSize: 10.5, bold: true, color: SAGE, charSpacing: 1.4 });
    const asks = It.filter((i) => i.c === "").map((i) => i.t).slice(0, 3);
    sl.addText(asks.map((a, k) => ({ text: a, options: { breakLine: k < asks.length - 1, paraSpaceAfter: 6 } })), { x: M, y: 4.35, w: 5.6, h: 1.5, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 15, color: ink, lineSpacing: 23 });
    sl.addText("CONTACT", { x: RX, y: 3.95, w: 5, h: 0.28, isTextBox: true, margin: 0, fontFace: DISP, fontSize: 10.5, bold: true, color: SAGE, charSpacing: 1.4 });
    sl.addText("[TEAM NAME]  \u00b7  [ROLE]  \u00b7  [EMAIL]\nNanyang Polytechnic", { x: RX, y: 4.35, w: RW, h: 0.9, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 14, color: dim, lineSpacing: 22 });
    sl.addText("AIC knows who she is. Nobody knows how she is today.", { x: M, y: 6.25, w: 11.8, h: 0.4, isTextBox: true, margin: 0, fontFace: DISP, fontSize: 15, color: ink });
    if (s.notes) sl.addNotes(s.notes);
    return;
  }

  // ---- CLOUD DIAGRAM ----
  if (/cloud diagram/i.test(s.label)) {
    addTitle(sl, claim, dark, 4.85);
    const node = (x, y, w, h, t, sub, o = {}) => {
      sl.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.06, fill: { color: o.fill || (dark ? "2F2F2D" : "F4F2EA") }, line: { color: o.line || (dark ? "55554F" : "B9B7AC"), width: 0.75 } });
      sl.addText(t, { x: x + 0.08, y: y + 0.06, w: w - 0.16, h: 0.24, isTextBox: true, margin: 0, fontFace: DISP, fontSize: 10, bold: true, color: o.ink || ink, align: "center" });
      if (sub) sl.addText(sub, { x: x + 0.08, y: y + 0.29, w: w - 0.16, h: 0.22, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 8, color: o.sub || dim, align: "center" });
    };
    const arr = (x, a, b) => sl.addShape(pres.ShapeType.line, { x, y: a, w: 0, h: b - a, line: { color: BLUE, width: 1.25, endArrowType: "triangle" } });
    const X = 5.95, CW = 6.63;
    node(X, 1.08, 3.18, 0.56, "Front door", "magnet + temp");
    node(X + 3.45, 1.08, 3.18, 0.56, "Toilet door", "magnet only");
    sl.addText("433 MHz \u00b7 10 mW \u00b7 sent 3\u00d7 \u00b7 transmit-only", { x: X, y: 1.70, w: CW, h: 0.22, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 8.5, color: BLUE, align: "center" });
    arr(X + 1.59, 1.64, 1.98); arr(X + 5.04, 1.64, 1.98);
    node(X, 1.98, CW, 0.56, "Block gateway", "de-dup \u00b7 timestamp \u00b7 flash buffer \u00b7 1 per 50\u2013100 flats");
    arr(X + CW / 2, 2.54, 2.92);
    sl.addShape(pres.ShapeType.roundRect, { x: X, y: 2.92, w: CW, h: 2.70, rectRadius: 0.05, fill: { color: dark ? "292928" : "EDEBE1" }, line: { color: SAGE, width: 1 } });
    sl.addText("ALIBABA CLOUD \u00b7 SINGAPORE", { x: X + 0.18, y: 3.00, w: 4.5, h: 0.22, isTextBox: true, margin: 0, fontFace: DISP, fontSize: 8, bold: true, color: SAGE, charSpacing: 1 });
    [["IoT Platform", "device certs"], ["Function Compute", "4 jobs"], ["ApsaraDB RDS", "PostgreSQL"], ["Qwen \u00b7 Model Studio", "language only"], ["Object Storage", "voice notes"], ["Elastic Compute", "only always-on"], ["Key Management", "secrets"], ["Log Service", "ops alerts"]].forEach((v, k) => {
      const c = k % 2, r = Math.floor(k / 2), cw = 3.11;
      node(X + 0.18 + c * (cw + 0.16), 3.30 + r * 0.56, cw, 0.50, v[0], v[1], k === 3 ? { fill: SAGE, line: SAGE, ink: WHITE, sub: "E8EDE1" } : {});
    });
    arr(X + CW / 2, 5.62, 5.98);
    sl.addShape(pres.ShapeType.roundRect, { x: X + 0.9, y: 5.98, w: CW - 1.8, h: 0.44, rectRadius: 0.06, fill: { color: dark ? BONE : INK }, line: { color: dark ? BONE : INK } });
    sl.addText("Coordinator \u00b7 a ranked list with reasons", { x: X + 0.9, y: 5.98, w: CW - 1.8, h: 0.44, isTextBox: true, margin: 0, fontFace: DISP, fontSize: 10.5, bold: true, color: dark ? INK : BONE, align: "center", valign: "middle" });
    sl.addText("WhatsApp Business API \u2014\nthe one piece that is not Alibaba.", { x: M, y: 5.6, w: 4.85, h: 0.8, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 12, italic: true, color: dim, lineSpacing: 18 });
    if (s.notes) sl.addNotes(s.notes);
    return;
  }

  // ---- TABLE ----
  if (cells.length >= 9) {
    const y2 = addTitle(sl, claim, dark, 4.55);
    if (bodies.length) sl.addText(bodies[0], { x: M, y: y2, w: 4.55, h: 1.6, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 13, italic: true, color: dim, lineSpacing: 19 });
    const rows = [[{ text: "" }, { text: "AIC TODAY", options: { bold: true, fontSize: 9, color: dim, fontFace: DISP } }, { text: "US", options: { bold: true, fontSize: 9, color: BLUE, fontFace: DISP } }]];
    for (let k = 0; k + 2 < cells.length; k += 3) {
      const ours = k / 3 >= 4;
      rows.push([
        { text: cells[k], options: { bold: true, color: ink, fontSize: 11.5, fontFace: BODY } },
        { text: cells[k + 1], options: { color: dim, fontSize: 10.5, fontFace: BODY } },
        { text: cells[k + 2], options: { color: ours ? WHITE : dim, bold: ours, fontSize: 10.5, fontFace: BODY, fill: ours ? { color: SAGE } : undefined } },
      ]);
    }
    sl.addTable(rows, { x: 6.05, y: 1.08, w: 6.53, colW: [2.55, 2.18, 1.80], border: { type: "solid", pt: 0.5, color: dark ? "46463F" : "C7C5BA" }, margin: 7, valign: "middle", rowH: 0.62 });
    if (s.notes) sl.addNotes(s.notes);
    return;
  }

  // ---- TITLE ----
  const yAfter = addTitle(sl, claim, dark, photo || cards.length || metrics.length ? LW : 11.4);
  let ly = Math.max(yAfter, 3.0);

  // left column: stat pills
  figs.slice(0, 4).forEach((f, k) => statPill(sl, M, ly + k * 0.60, LW, f[0], f[1]));
  if (figs.length) ly += figs.slice(0, 4).length * 0.60 + 0.2;

  // right column
  let ry = 1.08;
  if (photo) {
    sl.addImage({ path: photo, x: RX, y: 1.08, w: RW, h: 5.4, sizing: { type: "cover", w: RW, h: 5.4 } });
  } else if (cards.length) {
    const ch = cards.length >= 3 ? 1.62 : cards.length === 2 ? 2.45 : 3.0;
    cards.slice(0, 3).forEach((c, k) => sageCard(sl, RX, 1.08 + k * (ch + 0.26), RW, ch, c[0], c[1]));
  } else if (metrics.length) {
    const mh = metrics.length >= 3 ? 1.62 : metrics.length === 2 ? 2.18 : 2.9;
    metrics.slice(0, 3).forEach((m, k) => metricBox(sl, RX, 1.08 + k * (mh + 0.26), RW, mh, m[0], m[1], dark));
  } else if (verbs.length) {
    verbs.slice(0, 5).forEach((v, k) => {
      const y = 1.08 + k * 1.02;
      sl.addText(v[0].toUpperCase(), { x: RX, y, w: RW, h: 0.3, isTextBox: true, margin: 0, fontFace: DISP, fontSize: 12, bold: true, color: SAGE, charSpacing: 1.1 });
      sl.addText(v[1], { x: RX, y: y + 0.3, w: RW, h: 0.62, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 12, color: ink, lineSpacing: 17 });
    });
  } else if (bodies.length) {
    sl.addText(bodies[0], { x: RX, y: 1.08, w: RW, h: 1.6, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 16, color: ink, lineSpacing: 24 });
    ry = 2.85;
    bodies.slice(1, 5).forEach((b, k) => {
      sl.addText(b, { x: RX, y: ry + k * 0.86, w: RW, h: 0.8, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 12.5, color: dim, lineSpacing: 17 });
    });
  }

  // leftover body text under the left column
  if ((photo || cards.length || metrics.length) && bodies.length) {
    sl.addText(bodies.slice(0, 3).map((b, k) => ({ text: b, options: { breakLine: k < Math.min(bodies.length, 3) - 1, paraSpaceAfter: 7 } })), { x: M, y: Math.min(ly, 4.6), w: LW, h: 2.3, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 12.5, color: dim, lineSpacing: 18 });
  }

  if (s.notes) sl.addNotes(s.notes);
});

pres.writeFile({ fileName: DECK + "/gotong-sequoia.pptx" }).then(() => console.log("wrote " + deck.length + " slides"));
