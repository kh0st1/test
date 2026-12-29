# Style A — "Bone & Sage" (from deck-a-modern-startup.pdf)

14 slides. Canvas 1440 × 810 pt (16:9). All measurements in canvas points.
Source deck's body copy is 100% Lorem ipsum placeholder; headings are generic. It is a Canva template, not a real company's deck.

## Palette

| Hex | Role |
|---|---|
| `#E7E5D7` | Bone / cream page ground — the light-slide background |
| `#222223` | Charcoal page ground (dark slides); also primary ink on light |
| `#FFFFFF` | Ink on dark; card-tab fill; card hairlines on dark |
| `#322D29` | Warm near-black — secondary/subhead ink, card strokes on light |
| `#869A69` | **Sage — the single brand accent.** Card fills, number badges, contact discs |
| `#A2B687` | Light olive — highlighted stat pill, chart series |
| `#ADBA5E` | Chartreuse-olive — bar-chart series, dark slides only |
| `#65AAC2` | **Dusty blue — the "spot" semantic.** Only ever a 25×25 square on card tabs, and one chart series. Never text |
| `#0F1015` | Chart legend-chip background |

**Ground split:** 8 light slides / 6 charcoal, alternating every 1–3 slides as a chapter rhythm. Light open, light close. Sage is identical in both modes — it is tuned to sit on both grounds.

**Area proportions:** ground 70–80%, sage panels 12–20%, photography 0–25%, blue under 0.2%.

## Typography

Two families, strict roles. **Exactly two weights: Bold 700 and Regular 400. No italic anywhere.**

- **Display/UI: Garet** (geometric sans — near-circular O, large x-height, tight apertures). Substitutes: Poppins, Hanken Grotesk, Figtree. **Not** Montserrat (too wide), **not** Inter (wrong skeleton).
- **Body: Arial / neo-grotesque Regular** at one size everywhere. Deliberately unglamorous — the display carries all personality, the body face must not compete.

| Level | Size | Treatment |
|---|---|---|
| Hero (cover/closing) | 192 | Garet Bold, ALL CAPS |
| Slide title | 90 | Garet Bold, ALL CAPS |
| Big metric | 94.8 | Garet Bold, space before unit ("150 K", "10 %") |
| Section number badge | 50.5 | Garet Bold |
| Stat figure | 32 | Garet Bold |
| Card / person heading | 28 | Garet Bold, sentence case |
| Logo wordmark | 26 | Garet Bold |
| Stat label | 24 | Garet Regular, lowercase |
| TOC item / byline | 20 | Garet Regular |
| **Body copy** | **18** | Arial Regular — the only body size in the deck |
| Chart tick/legend | 14.9 light / 13.7 dark | Garet Regular |

**Ratios:** hero:title 2.13:1 · title:body 5:1 · card-heading:body 1.56:1.

**Case:** all display is ALL CAPS; everything 28pt and below is sentence case. No small-caps, no tracked-out labels anywhere (a notable refusal).

**Leading:** display advances 0.90 em — **sub-single**, lines nearly collide. Body 24pt on 18pt = 1.33 em.

**Line length:** body 46–62 chars, typically 52–56. Paragraphs 4–8 lines, max two per column, separated by a 35pt gap. All body flush-left/ragged-right. Titles flush-left or flush-right with a hard unoptimised rag.

## Layout

**Margin: uniform 81pt all four sides** (5.6% W / 10.0% H). Live area x 81→1359, y 81→729.

**Fixed header band, every slide including cover and closing:** logo mark 28×26 at x81 y68, wordmark at x114; date 20pt right-aligned to x1359; **a 1.5pt rule at y109 spanning the full live width.** This rule is the deck's spine.

**Two horizontal bands:** upper (y158→~400) holds title + intro paragraph; lower (y~411→729) holds cards/panels. Seam at 50–54% of height. All lower content ends flush at y729.

**Column systems — three only:**

| System | Positions | Col width | Gutter |
|---|---|---|---|
| 3-up cards | 81–496, 521–936, 961–1375 | 415 | 25 |
| 2-up cards | 314–815, 857–1359 | 501 | 42 |
| Asymmetric split | 81–600 ‖ 843–1359 | 519 / 516 | **243 (16.9%)** |
| 4-up team | 81–360, 404–683, 726–1005, 1049–1328 | 279 | 43 |

Gutters between cards are tiny (1.7–3%) but the title-to-content channel is enormous (17%). **Whitespace is hoarded in one big channel rather than spread evenly — this is the main compositional trick.**

**Bleed rule:** cards and photos may break the margin (third card runs 16pt past right; photos run past the bottom edge). **Type never does.**

**Composition is asymmetric, never centred.** Title sits in one half, payload in the other, and the deck alternates which half slide to slide. That flip is the anti-monotony device.

**Eye path:** 90pt caps mass → sage card row → white tab-pills on top of the cards → body copy. The blue square is read last, as a full stop.

## Slide archetypes

**A. Cover.** Light. Hero 192pt Bold, cap-top y≈314, flush left, ending in a full stop, ~62% of width. 68pt Regular subtitle immediately under, no gap. Bottom-left: 20pt Bold label + 20pt Regular name. Right 40% empty ground with a gradient blob.

**B. Agenda/index.** 90pt title top-left. 3-line 18pt intro beneath (y292–358). One large rounded outline box (81→1011, y410→729, 3pt stroke, no fill, radius ~28) holding a 2-column × 5-row list: index number 26pt Bold + label 20pt Regular, row pitch 56pt. Right ~30% empty.

**C. Statement-plus-media (dark).** 90pt title upper-left. Right column (x864–1300) holds a 7-line paragraph. Below: full-width banner photo bleeding past the bottom, and **overlapping its top-right corner a cream card** (3pt white stroke) carrying a second paragraph. The panel-on-photo overlap is the point.

**D. Two-card comparison.** Mirror pair. One half: tall portrait photo (519 wide, 36%, header rule to past the bottom edge, 3pt rounded stroke). Other half: 90pt title stacked 2–3 lines upper band; below, **two sage cards** (501×286) each wearing a **white tab-pill** (365×64) overlapping the card's top edge by exactly half its height, inset 28pt from the card's left. Pill holds a 28pt Bold label and, flush right inside it, a **25×25 blue rounded square**. Card body 6–7 lines of 18pt.

**E. Card row, 3-up.** Upper band: small landscape photo card one side, 90pt two-line title the other. Lower: **three identical sage cards** 415×286, tops at y443, each with the same white tab-pill + blue square, each holding 8 lines of 18pt white body. Used for services *and* for timelines — in timeline use the tab label is just a year. **The timeline is a card row, not a line. There is no connector, arrow or axis vocabulary in this deck at all.**

**F. Numbered stack.** 90pt title × 3 lines filling the left 45%. Right: tall rounded outline box (843–1359, 158→729) split by a 1.5pt hairline into two equal rows. Each row: a **97×97 sage rounded-square badge straddling the box's left edge** (centre on the edge, so it hangs half outside) with a 50.5pt white numeral; then a 28pt Bold heading and 5 lines of 18pt body.

**G. Metric panel.** Left column: 90pt title, 4-line paragraph, landscape photo card at the bottom. Right: tall rounded outline box, hairline-split into two rows, each leading with a **94.8pt Bold metric** then 4 lines of 18pt beneath. Metric-above-explanation, never side by side. A bar chart may replace the second metric.

**H. Opposed statement bands (dark).** Two full-width rounded outline boxes stacked (y158–425, y461–729, 36pt apart, 3pt white stroke, no fill). Box 1: 90pt title flush-left, 18pt copy flush-right. Box 2: the mirror. Pure typography, zero imagery, zero fill.

**I. Team grid.** 90pt title × 2 lines upper-left; 4-line paragraph upper-right. Lower: **four name-plate cards** (279×197, outline only, 3pt) each with a 28pt Bold name and 18pt role, and **on top of each a square portrait card (233×234, rounded, 3pt) overlapping the plate by ~100pt and extending above it.** Portraits on plain light grey, cropped chest-up.

**J. Closing.** Mirrors the cover: 192pt hero over two lines, flush left, left half. Right half: three contact rows at x990, pitch ~80pt, each a **42pt sage filled circle with a white glyph** plus 22.6pt Regular text.

## Imagery

**(a) The gradient wash — on all 14 slides.** Two raster images at identical bboxes on every page: one bleeding off the **top-left corner**, one off the **bottom-right**. Soft out-of-focus **iridescent mesh gradients** — pale green, teal, lilac, mint — with visible **film grain**. On cream they read as pastel watercolour; on charcoal as faint smoky aurora. Never cropped, never masked, always bleed, always behind everything. **This is the deck's atmosphere and its most copyable asset.**

**(b) Stock photography — corporate-documentary.** Mid-warm, naturally lit, slightly desaturated. No duotone, no overlay, no blend mode.
- Always masked to a rounded rectangle, radius 24–30, matching card radius.
- Usually a 3pt stroke in the opposite ink.
- **Routinely bleeds off the bottom.** Photos are cropped by the slide edge, never fitted to it.
- Three aspect families: tall portrait (~519×730+, full-bleed bottom), wide banner (full width, short), landscape card (~519–575 × 346–383).
- **Text never sits on a photograph.** Absolute rule across all 14 slides. Panels overlap photos; type always lands on solid fill or plain ground.

## Ornament

**No icon set on any content slide — and that is the point.** Only glyphs: a 28×26 quatrefoil logo mark, and three 42–46pt solid sage circles with white glyphs on the closing slide.

| Element | Spec |
|---|---|
| Header rule | 1.5pt, full live width, y109, every slide |
| Panel/card outline | 3.0pt rounded rect, radius 24–32 |
| Internal divider | 1.5pt hairline |
| Chart gridlines | 0.47pt light / 0.275pt dark |
| Chart series lines | 2.8pt smoothed spline, 10pt round dot markers |
| Blue punctuation square | 25×25, radius 6, 3pt stroke |
| Number badge | 97×97 rounded square, radius 20, sage fill, 3pt stroke |

**Three stroke weights total: 3.0 / 1.5 / 0.3–0.5.** No shadow, no gradient fill on a shape, no blur on any vector.

**The signature ornament grammar is OVERLAP.** Four archetypes place one object straddling another's edge — tab-pill over card, badge over panel border, cream card over photo corner, portrait over name-plate. Always roughly half-in/half-out, and the overlapping object always carries its own stroke so the seam stays legible.

## Data

**Numbers are typography first, charts second.**

- **Hero metric:** 94.8pt Garet Bold with the unit spaced off it, set *above* a 4-line 18pt explanation inside a rounded outline panel. Never side by side, never on the same baseline.
- **Stat pill:** 538×66 rounded capsule, 32pt Bold figure at x109, 24pt Regular lowercase label at x218. Stacked pills alternate **filled (light olive) and outline-only** — that alternation is how emphasis is signalled.
- **Line chart:** 3 series (blue, black, sage), 2.8pt smoothed splines, round dot markers at every point, horizontal gridlines at 0.47pt, **no vertical gridlines, no axis lines, no bounding box.** Legend above the plot, horizontal, colour-dot + label.
- **Bar chart (dark only):** paired columns 58pt wide, 13pt apart within a pair, ~75pt between pairs, alternating white and chartreuse. Flat, no rounding, no labels on bars. Legend in small near-black chips.
- **No tables, no pie charts, no stacked bars, no percentage rings, no comparison matrix anywhere.** Comparison is done by **mirroring two cards or two bands**, not by a grid.
- Charts always sit inside a 3pt rounded outline panel occupying one half of the slide. A chart never floats free on the ground.

## Hierarchy

1. **Scale shock** — title 5× body, hero 10×. Does ~70% of the work alone.
2. **Maximum tonal contrast on the title** — always the highest-contrast object on the slide.
3. **Sub-single leading (0.90 em)** compresses multi-line titles into one solid shape that reads before it reads as words.
4. **Margin contact** — the title always touches a live margin.
5. **Saturation used once** — sage is the only saturated field, and reads second regardless of position.
6. **Overlap = foreground** — the half-in/half-out object reads as the label for whatever it sits on.
7. **The blue square** — terminal punctuation, never load-bearing, which is why it works.
8. **The 17% whitespace channel** — the eye crosses nothing between headline and payload.

Body copy is deliberately undifferentiated: one size, one weight, one colour, **no bullets, no bolding inside paragraphs.** All hierarchy lives above the body tier.

## Density

- **Words per slide: 12 to ~190; median ≈ 110.**
- Body paragraph unit: 4–8 lines of 18pt at ~52–56 chars = **35–60 words per block**, 1–3 blocks per slide.
- Headline unit: 1–3 words, occasionally 4. Never a sentence, never punctuated except the cover's full stop.
- **One idea per slide.** Multiple cards are parallel instances of the same idea, never a sequence of different arguments.
- **No bullets at all.** Lists are cards, pills or numbered rows.

**Honest reading: this is a moderately dense, paragraph-driven template, not a one-line-per-slide deck. It expects real prose in the cards. If content comes in short, the cards look hollow — the layout depends on body blocks filling 6–8 lines.**

## Signature — remove any and it stops being this deck

1. **Grainy iridescent gradient blobs bleeding off opposite corners of every slide.** Without them the palette is flat and it reads as a generic Swiss template.
2. **The sage card wearing a white tab-pill that straddles its top edge, terminated by a small blue square.** The deck's fingerprint, and its grammar is reused for the badge, the photo-over-plate and the panel-over-photo.
3. **Enormous all-caps geometric titles at 0.90 em leading, flush to a live margin, against an exact 81pt frame and a 1.5pt full-width header rule.**

Secondary: light/dark alternation every 1–3 slides, and two-weight-only discipline.

## Fit

**Serves well:** chaptered narratives where sections benefit from a tonal page-turn · **parallel enumeration** (2–3 problems, 3 services, 3 milestones, 4 team members) · decks carrying **real explanatory prose** at 40–60 words per point · **leave-behind / read-alone** use · optimistic, warm positioning (wellbeing, care, social impact) · light quantitative storytelling — a headline metric, a stat pill, one chart per slide.

**Serves badly:** dense data (no table, no matrix, no multi-chart slide) · non-parallel structure · **one-line-per-slide high-tempo storytelling — the paragraph containers go visually hollow when under-filled** · narratives with no imagery budget (photography carries 5 of 14 archetypes) · deep-tech or anything needing authority and precision (sage, rounded corners and pastel gradients read friendly, not rigorous) · **sequential/dependency content — flows, architectures, process diagrams, true timelines with an axis. There is no connector, arrow or axis vocabulary at all.**

Note: the source deck's team-grid headshots are all men. A replacement must not inherit that.

## Token summary

```
canvas            1440 × 810 (16:9)
margin            81 all sides (5.6% W / 10.0% H)
header rule       y=109, 1.5pt, x 81→1359
content band      y 158 → 729      band seam  y ≈ 411–443

ground.light      #E7E5D7     ground.dark  #222223
ink.primary       #222223     ink.warm     #322D29     ink.invert #FFFFFF
accent.sage       #869A69     accent.olive #A2B687     accent.lime #ADBA5E
spot.blue         #65AAC2     chip.black   #0F1015

type.display      Garet Bold, ALL CAPS, tracking 0, leading 0.90em
type.body         neo-grotesque Regular, 18pt, leading 1.33em
scale             192 / 94.8 / 90 / 50.5 / 32 / 28 / 26 / 24 / 20 / 18 / 14.9
weights           700 and 400 only, no italic

radius.card       ~28    radius.badge ~20    radius.chip ~6
stroke            3.0 structural / 1.5 rule / 0.3–0.5 grid
grid.3up          415 col / 25 gutter
grid.2up          501 col / 42 gutter
grid.split        519 | 243 gutter | 516
grid.4up          279 col / 43 gutter
overlap rule      overlapping object sits ~50% outside its host, keeps own stroke
bleed rule        images and panels may break the margin; type never does
```
