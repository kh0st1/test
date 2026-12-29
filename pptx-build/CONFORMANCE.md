# CONFORMANCE — `gotong-sequoia.pptx` against `decks/sequoia-bone-sage.html`

Built from `_out-extras.pptx`, exported to PNG by PowerPoint and read beside browser
screenshots of the same HTML slide — **all 34 of them, both sides** — plus a programmatic
diff: every visible text leaf in the HTML is normalised and searched for in the matching
PowerPoint slide's shape text.

## Verdict

| | |
|---|---|
| HTML | **34 slides.** 40 `<section>`s, of which 6 are `.appendix`, print-only, folded into the notes of the slide they follow. |
| PowerPoint | **35 slides.** 34 from the HTML, in the HTML's exact order, **plus one extra inserted at position 19** — see **A**. |
| Slide order | Every HTML slide appears once, in order. Asserted on every build by `extras.js`; a mismatch prints `ORDER sN:` and none does. |
| Speaker notes | **20 HTML-backed slides, 37,154 characters, complete and untruncated.** All six appendix pages folded in. The inserted slide carries 1,380 of its own, for 38,534 in the file. |
| Canvas | 13.333 × 7.5 in. **Nothing sits outside it on any of the 35 slides.** No slide is empty. |
| Photographs | **12, on slides 2, 3, 5, 6, 7, 9, 10, 15** — three each on 5 and 7. No stray photo anywhere. |
| **Slides still differing from the HTML** | **31 of 34.** Slides 1, 33 and 34 match. |

## The table

`#` is the HTML slide; `pptx` is where it sits in the file (they diverge after 18 because of A).
"Missing" is what the HTML shows and the PowerPoint does not.

| # | pptx | Slide | Ink | Header | PowerPoint has | Missing vs HTML | Owner |
|---|---|---|---|---|---|---|---|
| 1 | 1 | Cover | light | `December 2026` | cover hero, subtitle, footer line | *nothing — matches* | — |
| 2 | 2 | Problem — the spiral | dark | `Problem · 02` | photo (left, bleed clipped at slide edge) | **claim** “The flat is why she won’t open the door.” · 2 `.body` paragraphs | **UNROUTED** (B) |
| 3 | 3 | Problem — coordination failure | light | `Problem · 03` | metric box 230+ / 90 with hairline; photo bottom-left | **claim** “The help existed. Nobody joined the dots.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 4 | 4 | Solution | dark | `Solution · 04` | numbered stack 1–5 — badges, verbs, glosses, box, 4 hairlines | **claim** “Nobody knows how she is today.” · 2 `.body` paragraphs | **UNROUTED** (B) |
| 5 | 5 | Story — she is not fragile | light | `Mdm Tan · 05` | 3-up photo row | **title90** “She is not fragile.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 6 | 6 | Story — no day looks different | dark | `Mdm Tan · 06` | photo (right, bleed clipped) | **claim** “Then no day looks different.” · 2 `.body` paragraphs | **UNROUTED** (B) |
| 7 | 7 | Story — the signals sit apart | light | `Mdm Tan · 07` | 3-up photo row + 3 captions | **claim** “The signals exist. They sit apart.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 8 | 8 | Story — we ask her first | dark | `Mdm Tan · 08` | native line chart in a 3pt panel, legend, axis labels | **claim** “We ask her first. She says she’s fine.” · 2 `.body` paragraphs | **UNROUTED** (B) |
| 9 | 9 | Story — the refusal contained the need | light | `Mdm Tan · 09` | photo (left) + sage quote card | **claim** “Her refusal contained the need.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 10 | 10 | Story — someone turned up | light | `Mdm Tan · 10` | photo (right) | **title90** “Someone turned up.” · 2 `.body` paragraphs | **UNROUTED** (B) |
| 11 | 11 | Why now | dark | `Why now · 11` | native line chart in panel, legend, axis labels | **claim** “The sector doubled. The law caught up.” · 2 `.body` paragraphs | **UNROUTED** (B) |
| 12 | 12 | Market potential | light | `Market · 12` | 3 stat pills; metric box S$12 M / S$1.0 M | **claim** “One public number. Three estimates.” | **UNROUTED** (B) |
| 13 | 13 | Compared with AIC | light | `Compared · 13` | comparison table — 7 rules, sage *Us* column, both headers, all 18 cells | **claim** “We lose four rows and win two.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 14 | 14 | Competition — what AIC is building | dark | `Alternatives · 14` | 3 boxes, heading + body each | **claim** “AIC coordinates episodes. We watch the gap.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 15 | 15 | Product | dark | `Product · 15` | full-width photo + sage card “The two sensors” | **claim** “Nothing for her to install.” · 2 `.body` paragraphs | **UNROUTED** (B) |
| 16 | 16 | The sensors | dark | `Product · 16` | 3 sage cards + white tab-pills + blue squares | **claim** “Two doors tell you most of it.” · 2 `.body` paragraphs · `.lbl20` “Sources: lcsc.com · imda.gov.sg” | **UNROUTED** (B) |
| 17 | 17 | Architecture — the path a signal takes | light | `Architecture · 17` | numbered stack 1–5 | **claim** “A minute to stored. Five hours to decided.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 18 | 18 | Architecture — the cloud diagram | dark | `Architecture · 18` | cloud diagram — 23 labels, group frames, connectors, dashed “Her” | **claim** “Two coin cells to a coordinator’s screen.” | **UNROUTED** (B) |
| 19 | 20 | Architecture — what runs where | dark | `Architecture · 19` | 3 sage cards + pills | **claim** “Only the dashboard is always on.” · 2 `.body` paragraphs | **UNROUTED** (B) |
| 20 | 21 | Architecture — where Qwen sits | light | `Architecture · 20` | 2 sage cards + pills | **claim** “Qwen handles language. Scoring is arithmetic.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 21 | 22 | Architecture — why PostgreSQL | light | `Architecture · 21` | 3 boxes, heading + body each | **claim** “Our rules are constraints, not hopes.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 22 | 23 | Architecture — how the score is computed | dark | `Architecture · 22` | 2 metric boxes 162 / 5 | **claim** “The weights enforce the rule.” · 2 `.body` paragraphs | **UNROUTED** (B) |
| 23 | 24 | Architecture — tracking to resolution | light | `Architecture · 23` | numbered stack 1–5 | **claim** “An alert is done. A case is not.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 24 | 25 | How we ask her | light | `Product · 24` | 3 sage cards + pills | **title90** “She just gets a message.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 25 | 26 | How an organisation hears from us | light | `Product · 25` | numbered stack 1–3 | **title90** “They click one link.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 26 | 27 | How everyone keeps track | dark | `Product · 26` | 2 sage cards + pills | **claim** “Two views, deliberately different.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 27 | 28 | Risk model | dark | `Product · 27` | bar chart panel, 2 legend chips, 5 category labels | **claim** “The best signals are boring and free.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 28 | 29 | Business model | light | `Business model · 28` | 2 boxes, heading + body each | **claim** “The operator pays. The state saves.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 29 | 30 | Hardware cost | light | `Hardware · 29` | metric box S$2.21 / S$4.10 | **claim** “The box costs more than the brains.” · 2 `.body` paragraphs · `.metric` “S$7.11” | **UNROUTED** (B) |
| 30 | 31 | Target customer — multi-centre operators | dark | `Customer · 30` | operator table, 6 rows + sage question card | **claim** “Which forty changed since you last looked.” · 1 `.body` paragraph · `.lbl24` “Multi-centre operators, by AAC count” | **UNROUTED** (B) |
| 31 | 32 | Team | light | `Team · 31` | 4 portrait plates + 4 name/role plates | **title90** “No pilot yet.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 32 | 33 | Financials | light | `Financials · 32` | 3 sage cards + pills | **claim** “A plan, not a projection.” · 1 `.body` paragraph | **UNROUTED** (B) |
| 33 | 34 | Vision | dark | `Vision · 33` | both boxes, FIVE YEARS / EVERY DAY, both body paragraphs | *nothing — matches* | — |
| 34 | 35 | Closing | light | `The ask · 34` | hero, the-ask label, 3 discs + glosses, contact block | *nothing — matches* | — |

Chart and diagram text on slides 8, 11, 18 and 27 lives inside native chart objects and
grouped shapes that the text diff cannot read. It was checked in the rendered PNGs instead
and **is present and correct** on all four.

---

## The gaps, ranked

### A. The deck is 35 slides, not 34. **Owner: figures — needs a decision, not a fix.**

`figures.js:443 alibabaDeploymentSlide()` calls `ctx.pres.addSlide()` directly and inserts a
full-bleed **Alibaba Cloud system-architecture diagram** after HTML slide 18, as PowerPoint
slide 19. It is deliberate, it is good, it carries 1,380 characters of its own notes — and it
is **not in the HTML**, so the deck is no longer a one-to-one copy and every slide after 18
is renumbered against the original.

Nothing here is broken; the question is whether the brief wants it. Either **(i)** accept it
and say so — the HTML should then gain the slide too, so the two decks stay in step — or
**(ii)** have `content.js` emit a 35th slide object for it so `build.js` owns the creation and
the header bar, numbering and notes go through the normal machinery. The function's own
comment anticipates (ii). `extras.js` now prints `COUNT: deck has 35 slides, the HTML has 34`
on every build so this cannot pass unnoticed.

Side effect worth knowing: because the slide is created outside `build.js`'s loop,
`theme.chrome` never runs for it, so it has no header bar and no folio — intentional, per the
function's comment, but it is the only slide in the deck without one.

### B. Every slide title and every body paragraph is missing — 31 slides. **Owner: unrouted.**

This is the whole remaining deck, and it is one single cause. On HTML slides 2–32 the
right-hand apparatus — cards, pills, numbered stacks, tables, charts, the cloud diagram,
metric boxes — is drawn and correct. The left-hand column is **blank on every one of them:**
the `.claim` / `.title90` title, and the one or two `.body` paragraphs under it.

It is an interface hole, not an agent's mistake. `build.js` calls
`theme.background → theme.chrome → media.place → figures.draw → extras.apply`.
`content.extract()` *returns* the text, correctly and completely, but **no stage places a
title or a body paragraph.** `theme.js` carries a `title()` helper that nobody calls.

**This needs an explicit routing decision — 31 titles and about 45 paragraphs.** `extras.js`
has deliberately not taken it, to avoid colliding with whichever module is meant to own it:
doing exactly that already produced a visible double-draw on slide 34 (see D). Geometry,
straight from the HTML, for whoever takes it:

| class | left | top | width | size | weight | colour |
|---|---|---|---|---|---|---|
| `.claim` | 81px | 158px | 516 or 600px | 60px = **40pt**, caps | 700 | slide ink |
| `.title90` | 81px | 158px | 900px | 90px = **60pt**, caps | 700 | slide ink |
| `.body` | 81 or 843px | per slide | 516 or 519px | 32px = **21.3pt** | 400 | slide ink |

1px = 1/108 in = 2/3 pt. `extras.js` exports `X()`, `Y()` and `S()` for exactly this
conversion, and `model()` returns the HTML's own per-slide header strings.

### C. Three pieces of text furniture are missing. **Owner: figures.**

- **Slide 16** — the `.lbl20` source line, bottom left: “Sources: lcsc.com · imda.gov.sg”.
- **Slide 29** — the large left-hand `.metric` **S$7.11** and its gloss, “all-in at 1,000 units
  — 29% under our S$10 target.” Only the right-hand metric box was drawn.
- **Slide 30** — the `.lbl24` caption above the operator table, “Multi-centre operators, by
  AAC count”.

### D. Resolved during this sweep

- **Slide 34 drew the ask stack twice.** `figures.js` now draws the three discs and their
  glosses, and `extras.js` was drawing them as well. `extras.js` now tests each element for
  existing text before placing it, on both slide 1 and slide 34, so whichever module gets
  there first wins and neither has to know about the other.
- **All six appendix pages were being lost, and notes were cut at 1,600 characters.** The
  scaffold's leaf regex only matched elements carrying a `class`, and appendix `<p>` tags have
  none. `content.js` now extracts them in full; `extras.js` takes its notes from there and
  cross-checks against its own independent parse of the HTML, printing `NOTES sN:` if the two
  disagree by more than 200 characters. They do not.

### E. Two routing facts to correct

1. Slides 8, 11, 18 and 27 were described as having *no body prose at all*. **Only slide 18
   is like that.** The HTML gives slide 8 two `.body` paragraphs (“She may say no, and the
   refusal is recorded…”, “Climbing past a no needs three things at once.”), slide 11 two
   (“119 centres in 2023…”, “And AI finally speaks her language.”) and slide 27 one (“Signal
   value is reliability times the chance it is ever generated…”). All three are visible in the
   browser. Their blank left columns are gap **B**, not a figures gap — only slide 18's
   missing title is.
2. **Slide 33 is correctly titleless** and is complete; it is not flagged.

### F. Accepted divergence — photograph bleed

Five photographs are specified to bleed past the bottom edge: slides 2, 6, 9 and 10 at 700px
tall from y158, slide 3 at 270 from y620, slide 15 at 430 from y440. `media.js` trims each to
the slide edge — 652, 190 and 370px respectively. Left, top and width are exact to the pixel
on all twelve. This is the right call for PowerPoint, where an off-canvas shape is a defect,
and it reads the same. Recorded, not a fix.

### G. Minor, slide 34 — accepted

The HTML sets `white-space:nowrap` on a 900px hero box, so “HOW IS SHE” genuinely overruns
its column and lies across the numbered stack. The PowerPoint copies that, box widened so the
two hard-broken lines do not reflow into three — but PowerPoint sets the line a little wider
than the browser does at the same 192px/−0.01em, so it also crosses the “THE ASK — A PILOT”
label, which the browser clears by a few pixels. Same effect, slightly more of it. Dropping
the hero to about 117pt would match the browser's line length exactly, at the cost of no
longer being the HTML's declared size; left as declared.

---

## Notes inventory

HTML slides carrying speaker notes: 3, 8, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24,
27, 29, 30, 31, 32 — twenty, matching the HTML exactly, each byte-for-byte the length
`content.js` extracted. The folded print-only appendix pages:

| HTML slide | Appendix pages folded in | Notes length |
|---|---|---|
| 16 The sensors | *the sensors*; *power and radio* | 8,167 |
| 23 Architecture — tracking to resolution | *data, scoring and tracking*; *architecture, the path and the stack*; *architecture, where Qwen sits* | 14,449 |
| 29 Hardware cost | *hardware cost and radio compliance* | 5,783 |

## Reproducing this

```sh
cd "C:/Users/Chris Kevin Seelan/Gls/Hackathons/NYPxAlibaba Hackathon/pptx-build"
sh render.sh extras      # builds _out-extras.pptx, exports PNGs to _render-extras/
```

The build prints `ORDER sN:`, `COUNT:` and `NOTES sN:` if order, slide count or notes ever
drift from the HTML. A clean build prints none of them.

