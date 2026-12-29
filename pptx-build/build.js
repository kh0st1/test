// ORCHESTRATOR — owned by the integrator. Agents must not edit this file.
const pptxgen = require("pptxgenjs");
const path = require("path");
const theme = require("./theme.js");
const content = require("./content.js");
const media = require("./media.js");
const figures = require("./figures.js");
const extras = require("./extras.js");

const DECK = "C:/Users/Chris Kevin Seelan/Gls/Hackathons/NYPxAlibaba Hackathon/decks";
const OUT = process.env.PPTX_OUT || (DECK + "/gotong-sequoia.pptx");
const W = 13.333, H = 7.5, M = 0.75;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "Gotong";
pres.title = "Gotong";
pres.theme = { headFontFace: theme.DISPLAY, bodyFontFace: theme.BODY };

const ctx = { pres, pptxgen, theme, W, H, M, DECK, HERE: __dirname, path };

// Backgrounds live in slide masters rather than 35 copies of the same image.
// Verified pixel-identical by the theme agent; takes the deck from 22.5 MB to 12.3 MB.
if (typeof theme.defineMasters === "function" && typeof theme.masterFor === "function") {
  theme.defineMasters(pres, __dirname);
  ctx.useMasters = true;
  console.log("backgrounds: slide masters");
}

const slides = content.extract(ctx);
console.log("content.extract -> " + slides.length + " slides");

slides.forEach((slide, i) => {
  slide.n = i + 1;
  const sl = ctx.useMasters ? pres.addSlide({ masterName: theme.masterFor(slide) }) : pres.addSlide();
  try { theme.background(sl, slide, ctx); } catch (e) { console.error("theme.background s" + slide.n + ": " + e.message); }
  try { theme.chrome(sl, slide, ctx); } catch (e) { console.error("theme.chrome s" + slide.n + ": " + e.message); }
  try { if (theme.text) theme.text(sl, slide, ctx); } catch (e) { console.error("theme.text s" + slide.n + ": " + e.message); }
  try { media.place(sl, slide, ctx); } catch (e) { console.error("media.place s" + slide.n + ": " + e.message); }
  try { figures.draw(sl, slide, ctx); } catch (e) { console.error("figures.draw s" + slide.n + ": " + e.message); }
  try { extras.apply(sl, slide, ctx); } catch (e) { console.error("extras.apply s" + slide.n + ": " + e.message); }
});

pres.writeFile({ fileName: OUT }).then(() => console.log("wrote " + slides.length + " slides -> " + OUT));
