# STYLE C — "DISPATCH"
### A design system and deck structure for a 16:9 pitch deck

Derived independently from publicly published pitch decks (Airbnb, Uber, Dropbox, Front, Figma, Carta, Brex, LinkedIn, Intercom, YC and 500 Startups Demo Day decks) and from deck-craft commentary by Y Combinator, Index Ventures, DocSend/Harvard and Crunchbase. Developed without reference to the two attached reference decks.

---

## 0. Point of view

**Dispatch is a newsroom front page crossed with an instrument panel.** It treats every slide as a filed report: an eyebrow label, a hairline rule, a claim set as a headline, and one piece of evidence sitting in a fixed measure beneath it. It is near-monochrome and cold — ink, paper, slate — and spends its only colour on the one number that matters, once per slide. Its character comes from *typographic contrast and emptiness*, not from illustration, gradient, or brand furniture.

The reasoning, and the three findings a builder needs in order to apply the rules correctly:

1. **A deck gets 8–12 seconds per slide.** DocSend's study with Harvard found investors spend an average of 3 minutes 44 seconds on a full deck; later DocSend data puts it near 2 minutes 42 seconds. At 15–20 slides that is roughly ten seconds a slide. Every rule below exists to serve a glance-and-move-on reader.
2. **The conclusion is written on the slide.** Y Combinator's deck guidance is explicit: never make the viewer interpret a graph — state the takeaway in words beside it. Crunchbase praises Carta's metrics slide because the *headline states the takeaway*. This is why every title in this system is a claim and never a label.
3. **In successful decks no single slide absorbs disproportionate attention.** DocSend's 2019 analysis found attention spread evenly across good decks. That is a design finding: **no slide should require re-reading.**

A newsroom page is a long-standing solution to exactly that problem — scanning hierarchy, fixed furniture, one dominant element. The instrument-panel half (tabular figures, hairline rules, tracked micro-labels, a monospace for data) supplies credibility for a deck that argues from numbers.

This is **not** a neutral average of best practice. It deliberately rejects illustration-led and photography-led directions, rejects any warm or pastel palette, and rejects the rounded-sans-plus-icon-set look that most deck templates default to.

---

# PART 2 — THE DESIGN SYSTEM

## 2.1 Palette

Six tokens. Monochrome spine, one signal, one print-safe variant of the signal.

| Token | Hex | Role |
|---|---|---|
| **Ink** | `#0E0F10` | Primary text on light; background on dark. Near-black, not pure black — holds on screen and doesn't flood ink in print. |
| **Paper** | `#F6F7F8` | Background on light; primary text on dark. Cool near-white — deliberately not cream or beige. |
| **Signal** | `#FF4A1C` | The accent. Exactly one use per slide: the key number, the highlighted data point, or one highlighted phrase. Never a background, never a fill behind text. |
| **Signal Deep** | `#B32E0C` | The print- and small-text-safe signal. Use at body size and below, and in any printed or projected version. |
| **Slate** | `#3F4A55` | Secondary text, captions, axis labels, non-focus chart series. |
| **Mist** | `#DDE2E7` | Rules, table lines, chart ground, inactive bars, panel fills. Structure only — never text. |

**Contrast, measured against the backgrounds:**

- Ink on Paper ≈ 18:1 — passes everywhere.
- Slate on Paper ≈ 9:1 — passes for body.
- **Signal on Paper ≈ 3.2:1 — large text only** (≥24px bold / ≥18.66pt). This is why Signal is restricted to the giant numeral and headline-scale highlights, and why Signal Deep exists.
- Signal Deep on Paper ≈ 6.4:1 — passes for body.
- Signal on Ink ≈ 5.4:1 — passes for body on the dark treatment.
- Paper on Ink ≈ 18:1.

**Light treatment** (default, and the send deck): Paper background, Ink text, Slate secondary, Mist rules, Signal Deep for any accent below headline size. This is the version that prints.

**Dark treatment** (cover, section dividers, and at most one content slide): Ink background, Paper text, Mist at 60% opacity for rules, Slate lifted to `#8A949E` for secondary so it still passes. Signal stays `#FF4A1C` — it is at its best on Ink.

**Policy:** the dark treatment is punctuation, not a theme. Use it for the cover, each section divider, and at most one content slide (usually the single biggest number in the deck). A deck more than ~25% dark loses the contrast that makes the dark slides work, and becomes unprintable.

---

## 2.2 Typography

**Display: Fraunces** (Google Fonts, variable — weight, optical size, SOFT, WONK axes).
**Body: Inter Tight** (Google Fonts, variable).
**Data: IBM Plex Mono** (Google Fonts) — small-caps labels, table figures, chart annotations only.

**Pairing rationale.** Fraunces is a high-contrast old-style display serif whose stroke contrast *increases* with optical size — it gets more dramatic the bigger you set it, which is exactly what a style built on one enormous numeral per slide needs, and it reads as mechanical rather than literary when SOFT and WONK are set to 0. It gives the newsroom half of the idea without being a generic Playfair. Inter Tight supplies the instrument half: a screen-native grotesque with unambiguous numerals, real tabular figures, and a narrower set width than Inter, so 8–12-word lines fit the measure without tracking games. The two are maximally differentiated — serif against grotesque, high contrast against low — so hierarchy is legible at a glance and never ambiguous. IBM Plex Mono appears only at label size, where its slight quirkiness reads as *equipment*.

Fallbacks if Fraunces is unavailable: **Instrument Serif** (fewer weights, more severe) or **Newsreader**. Do **not** substitute Playfair Display — it is the house face of the template look this style exists to escape.

**Weights.** Fraunces 600 for display and titles, 400 italic for the rare pull-quote. Inter Tight 600 for subtitles and emphasis, 400 for body, 500 for captions. **Nothing below 400, ever** — light weights fail on projectors and phones, and YC's cited failure case is text "too small and too skinny."

**Size scale** — px on a 1920×1080 artboard, pt on a standard 13.333in × 7.5in slide (1pt = 2px at this size). Ratio ≈ 1.33.

| Role | Face / weight | px @1920 | pt | Notes |
|---|---|---|---|---|
| **Mega numeral** | Fraunces 600, tabular | 300 | 150 | One per slide maximum. Signal or Ink. Optical size axis at max. |
| **Title (the claim)** | Fraunces 600 | 80 | 40 | Max 2 lines. Sentence case. Always a conclusion, never a label. |
| **Subtitle / lead** | Inter Tight 600 | 44 | 22 | One line. The sentence that makes the title actionable. |
| **Body** | Inter Tight 400 | 32 | 16 | Line height 1.4 (45px). Max measure 11 columns ≈ 10 words/line. |
| **Caption** | Inter Tight 500 | 24 | 12 | Slate. Chart labels, source lines, annotations. |
| **Label / eyebrow** | IBM Plex Mono 500 | 20 | 10 | ALL CAPS, +0.12em tracking. Slate or Signal Deep. |
| **Section numeral** | Fraunces 600 | 160 | 80 | Divider slides only. |

**Rules.** Left-align everything except the mega numeral and a standalone statement, which may be centred. Never justify. Never letterspace body copy. Tracking tightens to −0.02em at mega-numeral and title sizes, loosens to +0.12em at label size, and is 0 in between. Numerals are **always tabular** so columns and sequential slides don't jitter. Export to PDF with fonts embedded.

**Line breaking.** A style this dependent on large type is dependent on where the lines break, and the browser's default greedy fill will strand two or three words alone under an 80px headline. That is the single most amateur-looking defect available to it, so the policy is part of the system, not a per-slide fix:

```css
/* display tiers — even the line lengths instead of filling greedily */
.t-mega, .t-title, .t-section, .t-subtitle,
.flow .step h3, .flow-v .step h3, h1, h2 { text-wrap: balance; }

/* reading tiers — specifically prevent a short last line */
.t-body, .t-caption, .t-label,
.flow .step p, .flow-v .step p,
.idx li, .idx h4, .figrow .k, .figrow .v, .plate-cap, p, li { text-wrap: pretty; }
```

Neither property changes the type scale, the grid, the measure or any measurement in this document — they only redistribute words between lines that already exist.

Two things `balance` cannot fix, both of which are authoring faults:

1. **A title too long for the measure.** `balance` only considers a handful of lines. If a title still drops a short tail, **shorten the title** — never insert a manual `<br>`, which breaks at every other viewport and is a maintenance trap. A two-sentence title at display size is usually the real problem: one sentence is the claim and the other is setup, and the setup belongs in the body.
2. **A full stop stranded after an accent span.** `<span class="sig">…</span>.` puts the final period in its own inline box, which can become its own line. Put the period **inside** the span: `<span class="sig">…managed.</span>`.

**Verify it, don't eyeball it.** Make each slide current in turn, select each text element's contents with a `Range`, take `getClientRects()`, and compare the last rect's width to the widest. Flag anything under **0.18** with more than five words. The target is zero.

---

## 2.3 Layout

**Artboard:** 1920 × 1080 (16:9). All values given as proportions so they scale.

- **Margins:** left/right **6.25%** of width (120px). Top **7.4%** of height (80px). Bottom **9.3%** (100px) — the extra bottom space holds the footer furniture and keeps slides from feeling bottom-heavy.
- **Grid:** **12 columns**, gutter **1.25%** of width (24px). Column = 118px.
- **Baseline:** 24px. Every vertical dimension — spacing, block heights, rule offsets — is a multiple of 24.
- **Live area:** 1680 × 900.

**The asymmetric split — the structural signature.** Content divides into a **claim column** and an **evidence column**, and the split is never 50/50. Two sanctioned ratios:

- **5 / 7** — claim in cols 1–5, evidence in cols 7–12 (col 6 empty as the hinge). Use when the evidence is a chart or image.
- **7 / 5** — claim in cols 1–7, evidence in cols 9–12. Use when the evidence is a number or short list.

The empty hinge column is mandatory. It is what makes the asymmetry read as intentional rather than as a misaligned two-up.

**Alignment rules.**

1. Every element starts on a column edge. No element starts between columns.
2. The title's first baseline sits at the same y on every slide of the same archetype. The eye should never hunt for the headline.
3. Optical alignment overrides mathematical alignment for the mega numeral: hang the leading digit's left sidebearing outside the column so the glyph, not the box, aligns.
4. One alignment axis per slide region. If the claim column is flush-left, nothing in it is centred.

**Whitespace policy.** Target **55–65% of the live area empty** on a content slide, 80%+ on a number slide. Whitespace is allocated, not left over: before adding an element, name which block gives up space for it. If nothing can, the slide splits in two. Never fill a vacant quadrant with a logo, an icon, or a decorative shape.

**Fixed furniture, identical on every slide:**

- Eyebrow label at top-left, on the margin.
- A **1.5px Ink hairline** directly beneath the eyebrow, running the full width of the live area. (Mist on the dark treatment.)
- Bottom-left: slide number, IBM Plex Mono, Slate — set as `04 / 13`, so the reader always knows how much is left.
- Bottom-right: company wordmark at label size, Slate, 60% opacity. Nothing else. No per-slide branding.

---

## 2.4 Slide archetypes

Nine recipes. Every slide in the deck is one of these; a slide that fits none is a slide that hasn't decided what it's for.

**A. Cover.** Dark treatment. Wordmark at label size, top-left. Company one-liner set as Title (80px) in cols 1–8, starting at the vertical centre. Beneath it, one Inter Tight 600 line: round, amount, date. Bottom: nothing but the hairline. **No image.** Name and tagline only — a dark field does more work than any photograph.

**B. Statement.** One sentence, set at Title size or larger, in cols 1–9, vertically centred, with up to four words in Signal. Nothing else on the slide. The archetype for the wedge moment and for Why Now. Used no more than three times in a deck or it loses force.

**C. Number.** 7/5 split. Claim column: eyebrow, hairline, mega numeral (Signal), and directly beneath it a single Subtitle-size line in plain language stating what the number *means* — the number and its interpretation are never separable. Evidence column: 2–4 supporting figures stacked, each as Body-size value plus Caption-size label, separated by Mist hairlines. The 80%-whitespace slide.

**D. Evidence (chart).** 5/7 split. Claim column: eyebrow, hairline, Title stating the takeaway, one Body line of context, and a Caption-size source note. Evidence column: one chart only. Gridlines removed, legend removed, values labelled directly on the marks, axis from zero, one mark in Signal and the rest in Mist. If the chart needs a legend, it needs to be two charts.

**E. Flow.** Three steps, horizontal, each occupying 4 columns minus gutters. Each step: Plex Mono numeral `01`, a Title-size short verb phrase, one Body line. Connected by a single 1.5px Mist rule with no arrowheads — direction comes from the numerals. **Three steps is a hard ceiling.** Four steps means the model isn't understood yet.

**F. Comparison.** A 2×2 positioning field, drawn with two 1.5px Ink axes and nothing else — no quadrant fills, no background tint. Axis labels in Plex Mono caps at the ends. Competitors as Slate text labels, not logos. Us as a single Signal dot with its label in Ink 600. Occupies cols 5–12; cols 1–4 carry the eyebrow, the Title (which states the axis logic, e.g. "Nobody serves the whole-home end of the market"), and one Body line.

**G. Index.** The sanctioned dense slide — a grid of logos, quotes, or line items used *deliberately* to make an argument about volume. (YC explicitly permits this: a dense grid of competitor logos shows how complex the problem is.) 6 columns × N rows, all items at equal weight in Slate, Title above stating what the density proves. Limit: one per deck. Quotes capped at three.

**H. Section divider.** Dark treatment. Section numeral (160px Fraunces) in Signal, top-left on the margin. Section name beneath at Title size in Paper. Nothing else. These are breath, and they are what make a 14-slide deck feel like three acts.

**I. Ask.** Light treatment, 7/5. Claim column: the amount as mega numeral, and one line naming the milestone it buys. Evidence column: a single horizontal stacked bar, segmented by allocation percentage, segments in Ink / Slate / Mist with the largest in Signal, each labelled directly. Percentages, not dollar line items — vague asks fail, and allocation reads better proportionally.

---

## 2.5 Imagery, diagrams, icons, data

**Imagery.** Photography is used sparingly and only when it is *evidence*: the product in a real hand, a real user, a real site. It appears full-bleed in the evidence column (cols 7–12 bleeding to the right edge, cropped to the live-area height) — never as a floating rounded rectangle, never with a drop shadow, never as a background with text over it. Treatment: desaturate to 85% and raise contrast slightly so photographs sit in the monochrome palette instead of fighting it. **Stock photography is never used.** Zero exceptions.

**Product screens.** Always cropped to the one region that proves the point, always with real data in them, always annotated: a single Plex Mono caption with a 1.5px Signal leader line to the element in question. Device frames only if the screen stays legible, and if so a 1.5px Ink outline — never a photorealistic phone render. For a send deck, one annotated crop; for a presented deck, replace it with archetype E or a live demo (Figma and Dropbox both won on demo over diagram).

**Diagrams.** Two shapes only — the 3-step flow (E) and the 2×2 (F). Both drawn in 1.5px rules with no fills. Any diagram requiring a third shape is a signal that the idea needs splitting across two slides. YC's test applies: diagrams with many elements are "little mazes for ideas" — if the eye has to find a path, redraw it.

**Icons.** Essentially absent, and this is deliberate — the decorative icon row is the most template-coded element in deck design. The one permitted use is a **set of three line icons on a Flow slide**, 1.5px stroke, square caps, matched to the Ink hairline weight, sized at exactly 48px, monochrome Ink, drawn from one family (Lucide or Phosphor Thin). Never coloured, never filled, never circled, never one-per-bullet.

**Data.** One chart per slide. Line for change over time, bar for comparison, horizontal stacked bar for composition. No pie charts — ever, not even with three slices; use a stacked bar. No area fills under lines, no dual axes, no 3D, no donuts. Axis from zero unless explicitly annotated. Units and period always stated in the caption. Projections drawn as a dashed Mist continuation, clearly broken from the solid actuals. Non-focus series in Mist; **exactly one mark in Signal**. Values labelled on the mark, so the axis can often be deleted entirely. Cumulative metrics are banned outright, per Index Ventures — they always rise, and they always read as a dodge.

Report metrics that moved the wrong way in the same chart at the same weight. Carta and Front both gained credibility by doing so; cropping an axis to hide a dip is a design decision that reads, correctly, as a character decision.

---

## 2.6 Hierarchy devices and density policy

**Hierarchy, in priority order:**

1. **Scale.** The ratio between mega numeral (300px) and body (32px) is roughly 9:1. Extreme scale jump is the primary device — not colour, not weight.
2. **Face contrast.** Serif = claim, grotesque = explanation, mono = instrument. A reader learns the convention by slide three and can then parse any slide pre-attentively.
3. **The hairline.** A single rule weight (1.5px) does all separation. It never varies, it never becomes a box, and it never becomes a background panel.
4. **Signal, once.** One accent use per slide. Audit this literally: if a slide has two orange things, one is wrong.
5. **Position.** The claim is always top-left. Important text at the top.
6. **Emptiness.** The last device, and the strongest — a slide with one thing on it has perfect hierarchy by construction.

**Density policy (send deck):**

The cap governs **claim and evidence slides** — archetypes A, B, C, D, E, F and I. **Archetype G is exempt by definition**, because it is the one slide where density *is* the argument; the limit of one G per deck is what keeps that from spreading. The flat cap below was written before G existed, and the two were in contradiction until this amendment.

Note that the cap applies to multi-panel archetypes too. A three-panel Flow does not need more than 60 words; if it is over, the body lines are carrying content that belongs on another slide or nowhere. Cut rather than widen the cap.

Counted: titles, subtitles, body copy, list items and panel text. Not counted: the eyebrow, folio and wordmark furniture, Caption-register source and assumption notes, and labels inside a chart.

- Title: ≤ 12 words.
- Whole slide: ≤ 45 words, hard cap 60.
- Statement slides: ≤ 20 words.
- Number slides: ≤ 25 words including labels.
- Body paragraphs: ≤ 2 lines. Three lines is a paragraph and belongs in the appendix.
- Bullets: ≤ 3 per slide, each ≤ 1 line.
- **One idea per slide.** If a slide has two, it has an "and" in its title; delete the "and" and the second half becomes a new slide.

**Present-deck variant:** same system, body raised to 40px/20pt minimum, ≤ 15 words per slide, Number and Statement archetypes only, charts reduced to a single labelled mark with the takeaway spelled out in words.

**The ship test:** show each slide to someone outside the company for five seconds, then take it away and ask what it said. If they can't say the claim, the slide isn't finished.

---

## 2.6b Elaboration lives off the glass

A slide carries words you understand at one glance. The presenter supplies everything else. That means a Dispatch deck has two registers and only one of them is visible:

- **On the glass**, at 24px and above: the claim, the number, the panel text, and the furniture. Nothing smaller. 24px is the floor for every visible element, the eyebrow, folio and wordmark included — they are navigation, not elaboration, and on a 1920 canvas 20px is smaller than it looks.
- **Off the glass**, in a `<aside class="notes">` inside the slide: every source, every caveat, every "this is an estimate", every figure we chose not to put on the face of the slide. `display:none` on screen, toggled by **N** into a fixed panel, and rendered by `@media print` as a two-column appendix under each slide.

**Nothing is deleted when it comes off the glass.** The sources and the caveats are what make the deck defensible; they move, they do not go. The printed deck carries all of them.

The one thing that may stay visible below sentence length is a **two-or-three-word qualifier that changes how a number reads** — *an estimate*, *MOH 2026*, *as designed, not measured*, *our assessment*. Set it at label size in the mono face. Never a sentence.

Print note: scale the slide with `zoom`, not `transform`. `transform` does not change the layout box, so the notes cannot flow beneath the slide and pagination breaks. `zoom` does, and the box grows with the appendix. Push the notes down with `padding-top`, not `margin-top`, or the margin collapses through the slide.

## 2.7 The signature

Three things make Dispatch recognisable at a glance:

1. **The ledger head.** Mono caps eyebrow + 1.5px Ink hairline running the full live width, in the identical position on every slide, with `04 / 13` bottom-left. The deck reads as a filed series of reports rather than a sequence of unrelated slides, and the reader always knows where they are.
2. **The hanging numeral.** One 300px Fraunces figure in Signal, optically hung off the left column edge, with its plain-language meaning set immediately beneath it at 44px. The number and its interpretation are a single typographic object.
3. **Monochrome with one spent colour.** Ink, Paper, Slate, Mist — and Signal appearing exactly once per slide, always on the thing that matters. On most slides the deck looks black and white; the orange is the only thing the eye is ever asked to find.

---

## 2.8 Anti-patterns — what Dispatch never does

- Never titles a slide with a label ("Problem", "Traction", "Market"). Every title is a claim.
- Never puts two ideas on one slide.
- Never uses more than one Signal element per slide.
- Never uses a gradient, a glow, a drop shadow, a bevel, or a glassmorphic surface.
- Never uses a rounded rectangle as a container. Containment is done by whitespace and one hairline.
- Never uses stock photography, illustrated characters, blob shapes, or an icon per bullet.
- Never uses a pie or donut chart, a dual axis, an area fill, or a cumulative metric.
- Never crops a y-axis, hides a declining metric, or omits a unit or time period.
- Never sets type below 24px (12pt), and never shrinks type to fit — the content is cut instead.
- Never uses a weight below 400, and never sets light grey on white.
- Never centres a paragraph, justifies text, or letterspaces body copy.
- Never varies the margin, title position, or hairline weight between slides.
- Never puts a logo on every slide, or any branding beyond the bottom-right wordmark.
- Never uses animation or slide transition in the send deck.
- Never places text over a photograph.
- Never uses an arrowhead — direction comes from numerals and reading order.
- Never uses a full-slide unannotated screenshot.
- Never uses more than three steps in a flow or three quotes on an index slide.
- Never leaves the reader to interpret a chart. The takeaway is written on the slide.
- Never fills empty space because it is empty.

---

# PART 3 — DECK STRUCTURE: THE EVIDENCE LADDER

Deliberately **not** the Sequoia or Y Combinator order. **14 slides plus 3 dividers and an appendix.** Each slide is named with its archetype from §2.4.

> **Read §3.2 before building.** The deck this system is being used for has **no traction and no revenue** — it is a hackathon prototype. The ladder as written below is the full-traction form; §3.2 gives the mandatory pre-traction reordering, which is the one to build.

## 3.1 The ladder (full-traction form)

### Act I — The claim (slides 1–4)

**1. Cover** *(A)* — Company, one-line claim, round, date. Achieves: the reader knows what you do before slide 2.

**2. The wedge moment** *(B)* — One dated, concrete incident that proves demand existed before you built anything. Airbnb's DNC 2008 weekend is the canonical shape. Achieves: a specific, repeatable story the investor can retell internally — which is how a deck actually travels.

**3. Proof of pull** *(D)* — Traction chart, early. Growth, retention or revenue, with the takeaway as the title and the awkward numbers shown. Achieves: establishes that the rest of the deck is explaining something that is already working.

**4. The headline number** *(C)* — The single strongest figure in the business, made enormous, with its meaning written underneath. Achieves: gives the investor the one number they will quote to their partnership.

> **— Divider: "Why this is unsolved" —** *(H)*

### Act II — The gap (slides 5–7)

**5. Who is failed today** *(D or B)* — The problem, quantified, stated from the user's side, in three short lines or one chart. Achieves: scope and human stakes, after the reader already believes you can execute.

**6. Why it has stayed unsolved** *(F)* — The 2×2. The structural reason incumbents cannot do this — a cost structure, a distribution channel, a regulatory posture, an incentive. Competitors are named here. Achieves: replaces the generic competition slide with a *reason*, which is what a moat actually is.

**7. Why now** *(B)* — One dated enabling shift: a cost curve, a regulation, a behaviour change, a platform. Achieves: answers why this is a 2026 company and not a 2016 one.

> **— Divider: "What we built" —** *(H)*

### Act III — The machine (slides 8–11)

**8. The product** *(D, image variant)* — One cropped, annotated screen with real data. Achieves: proves the thing exists. In a presented version this is a live demo instead.

**9. How it works** *(E)* — Three steps from trigger to outcome. Achieves: makes the mechanism legible without an architecture diagram.

**10. How the money works** *(C)* — Unit economics as visible arithmetic: price, take rate, CAC, payback. Airbnb's "10% of $2M" clarity. The one slide permitted to be dense, Brex-style, because density is the proof. Achieves: shows the business is a business.

**11. How big it gets** *(C)* — Bottom-up: customers × price × achievable share, with each term sourced in the caption. Achieves: a market number the investor can check — which, unlike a top-down TAM, survives scrutiny.

> **— Divider: "The next 18 months" —** *(H)*

### Act IV — The bet (slides 12–14)

**12. Why us** *(G or D)* — Team as *relevant evidence*, not credentials: what each person has already shipped in this specific domain, plus any unfair access. Achieves: credibility. (DocSend's data moved team *earlier* than Sequoia's order; if the reader is known to weight team heavily, this slide can move to position 5 without disturbing the rest of the ladder.)

**13. Plan to the next proof point** *(E, vertical variant)* — Three milestones with the metric that defines each, ending at the state that makes the next round obvious. Achieves: shows you know what you're buying with the money.

**14. The ask** *(I)* — Amount, allocation as percentages, and the milestone it reaches. Achieves: closes with a specific, checkable request rather than a thank-you slide. **There is no thank-you slide.**

**Appendix** — cohort detail, full financial model, pipeline, technical architecture, regulatory detail, competitor matrix. Index Ventures explicitly permits an appendix; the ladder's job is to be complete without it.

## 3.2 Pre-traction reordering — **use this one**

The ladder's organising principle is *strongest available evidence first*. Slides 3 and 4 above assume that evidence is performance data. **This company has none: no users, no revenue, no retention, no pilot results.** Slides 3 and 4 cannot be filled honestly, and the correct response is to change what occupies those rungs, not to soften or estimate a metric into them.

**Do not invent, project, or model any company metric anywhere in this deck.** No "projected users," no "pilot of N seniors" that has not happened, no simulated accuracy figure presented as a result, no forecast revenue curve. A number is permitted on a slide only if it is one of:

- **an externally sourced fact** (a government statistic, a published study, an operator's own published figure), with the source named in the Caption-size source note; or
- **an arithmetic consequence of stated inputs** shown on the slide (price × count × share), where every input is itself sourced or labelled as an assumption; or
- **a measured property of the prototype or the hardware** (sensor battery life from the datasheet, bill-of-materials cost, inference latency), captioned as such.

Projections and assumptions are always drawn as dashed Mist (§2.5) and always labelled. A number that fits none of the three categories is cut.

**The reordered Act I:**

| # | Slide | Archetype | What it must achieve |
|---|---|---|---|
| 1 | **Cover** | A | Unchanged. Company, one-line claim, round, date. |
| 2 | **The wedge moment** | B | Unchanged, and now the deck's load-bearing opening. One dated, concrete, *verifiable* field observation — a real incident, a real operator's account, a real published case — showing the failure this exists to fix. Not a persona, not a composite, not a scenario. If no such account can be sourced, cite the published finding it stands on and say so in the caption. |
| 3 | **The size of the gap** | C | Replaces *Proof of pull*. The mega numeral is now an **externally sourced** figure about the problem — the scale of the population at risk, the detection delay, the cost of a late intervention — not a company metric. Source named in the caption, directly under the number. Achieves what proof-of-pull achieved: it establishes that something large and real is being addressed, using evidence the company is entitled to cite. |
| 4 | **The prototype works** | D, image variant | Replaces *The headline number*, and pulls the product forward from slide 8. One cropped, annotated screen or one photograph of the working sensor, with a Plex Mono annotation naming what is being shown. Achieves: substitutes *demonstrated capability* for *demonstrated demand*. This is the Figma and Dropbox move — Figma raised $3.8M pre-seed with almost no slides and a working demo; Dropbox's demo video was the proof. For a presented deck, this slide is the live demo. |

Acts II, III and IV then follow **unchanged in order**, with slide 8 (*The product*) deleted because it has moved to position 4. That gives **13 content slides plus 3 dividers**:

`1 Cover · 2 Wedge · 3 Size of the gap · 4 Prototype works · [Divider] · 5 Who is failed today · 6 Why it has stayed unsolved · 7 Why now · [Divider] · 8 How it works · 9 How the money works · 10 How big it gets · [Divider] · 11 Why us · 12 Plan to the next proof point · 13 The ask`

**Two consequential adjustments inside the later slides:**

- **Slide 9, "How the money works."** With no CAC, no payback and no realised pricing, this slide becomes *the pricing logic and the cost floor*, not unit economics. Permitted content: bill-of-materials cost per unit (measured), sensor battery life (datasheet), hosting or inference cost per senior per month (measured or quoted), and the price point being proposed with the reasoning for it. Label the price as a proposal, not a fact. This is honest and it is still arithmetic the reader can check — which is the whole point of the archetype.
- **Slide 12, "Plan to the next proof point."** This is where the absent evidence is addressed directly. Three milestones, each named by the *metric that would be measured*, ending at the first real pilot result. State what the pilot would have to show for the thesis to hold. A pre-traction deck that names its own falsification condition reads as stronger than one that gestures at growth — it is the same credibility mechanism as Carta showing negative data and Front discussing churn openly.

**One rule for the whole pre-traction deck:** every slide that would carry a company metric in the full-traction version instead carries either an external fact with a source, or a measured property of the prototype with a caption. If a slide can carry neither, it is cut and the deck is shorter. Thirteen honest slides beat fourteen with one invented number in them, and an investor who finds a fabricated figure stops reading the rest.

## 3.3 The narrative logic of this order

**Strongest available evidence precedes the problem.** The dominant convention opens with the problem, which spends the reader's scarcest seconds on the part of the pitch they are least sceptical about — nobody doubts that problems exist. Leading instead with the best evidence you actually hold reframes every subsequent slide: the reader stops auditing whether this could work and starts working out how big it gets. With traction, that evidence is the growth chart (this is the reading of Airbnb — traction carried the plan — and DocSend's finding that the most successful section order moves product and team earlier than Sequoia's points the same way). Without traction, the evidence is a verifiable field observation plus a working prototype, which is exactly what Figma and Dropbox led with. The rung changes; the principle does not.

**Competition is reframed as "why unsolved."** A competition slide invites a feature comparison you will lose on at least one axis. A "why it has stayed unsolved" slide asks a structural question and makes your answer the moat. Crunchbase's praise of Carta's competition slide — it makes the reader think *"why would I ever choose Solium?"* — is a comparison that functions as a reason. Buffer's logo-cycle slide is the failure mode: you cannot tell who the competitor even is.

**Three dividers make a long deck feel short.** At 16 total slides the deck sits at the upper end of Index Ventures' recommendation (12 plus appendix) and below the DocSend successful-seed average of 19. The dividers cost nothing to read, give the reader three checkpoints, and let a presenter stop for questions at natural seams — Index's point about a deck that works both at a desk and in a room.

**It ends on arithmetic, not gratitude.** Slides 9, 10 and 13 are all numbers the reader can verify from the inputs shown. The last impression is a checkable claim, which is the only kind that survives a partner meeting you aren't in.

---

## Build notes for a 16:9 HTML slide deck

### Slide container

Author at the artboard size and scale the whole slide with a single transform, so every px value in this document is used literally and nothing has to be recalculated.

```css
:root {
  --slide-w: 1920px;
  --slide-h: 1080px;
  --margin-x: 120px;   /* 6.25% */
  --margin-top: 80px;  /* 7.4%  */
  --margin-bot: 100px; /* 9.3%  */
  --gutter: 24px;      /* 1.25% */
  --col: 118px;
  --baseline: 24px;
  --rule: 1.5px;
}

.slide {
  position: relative;
  width: var(--slide-w);
  height: var(--slide-h);
  background: var(--paper);
  color: var(--ink);
  overflow: hidden;
  transform-origin: top left;
}
```

Fit to viewport with one scale factor, so aspect ratio is never distorted:

```css
.stage { width: 100vw; height: 100vh; display: grid; place-items: center; }
/* set --s = min(100vw/1920, 100vh/1080) in JS, or: */
.slide { transform: scale(min(100vw / 1920, 100vh / 1080)); }
```

For print and PDF export, set `@page { size: 13.333in 7.5in; margin: 0 }` and scale `.slide` by `0.5` (1920px → 960pt). Use the **light treatment** and swap Signal for Signal Deep in anything below 24px before exporting.

### Colour tokens

```css
:root {
  --ink:         #0E0F10;
  --paper:       #F6F7F8;
  --signal:      #FF4A1C;
  --signal-deep: #B32E0C;
  --slate:       #3F4A55;
  --mist:        #DDE2E7;
}
.slide--dark {
  --paper-fg: #F6F7F8;
  --slate:    #8A949E;   /* lifted so it still passes on Ink */
  background: var(--ink);
  color: var(--paper-fg);
}
.slide--dark hr { border-color: rgba(221,226,231,.6); }
```

### The 12-column grid

```css
.grid {
  position: absolute;
  inset: var(--margin-top) var(--margin-x) var(--margin-bot);
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  column-gap: var(--gutter);
}
```

With `inset` set this way the grid box is exactly 1680 × 900 and each `1fr` resolves to 118px, so `grid-column: 1 / span 5` reproduces the 5/7 split directly. The two sanctioned splits:

```css
.claim-5    { grid-column: 1 / span 5; }
.evidence-7 { grid-column: 7 / span 6; }   /* col 6 left empty — the hinge */
.claim-7    { grid-column: 1 / span 7; }
.evidence-5 { grid-column: 9 / span 4; }
```

**The hinge column must stay empty.** Do not let a long line of body copy run into it — cap the measure with `max-width` on the text block, not with a manual line break.

### Baseline grid

Set `line-height` in multiples of 24px rather than unitless, and make every margin a multiple of 24:

```css
.t-mega     { font-size: 300px; line-height: 288px; }  /* 12 × 24 */
.t-title    { font-size: 80px;  line-height: 96px;  }  /*  4 × 24 */
.t-subtitle { font-size: 44px;  line-height: 48px;  }  /*  2 × 24 */
.t-body     { font-size: 32px;  line-height: 48px;  }  /*  2 × 24 — 1.4 rounded to grid */
.t-caption  { font-size: 24px;  line-height: 24px;  }
.t-label    { font-size: 20px;  line-height: 24px;  }
.t-section  { font-size: 160px; line-height: 168px; }  /*  7 × 24 */
```

While building, overlay the grid to check alignment, then delete it:

```css
.debug::after {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background:
    repeating-linear-gradient(to bottom, rgba(255,74,28,.12) 0 1px, transparent 1px 24px),
    repeating-linear-gradient(to right,
      rgba(255,74,28,.08) 0 118px, transparent 118px 142px);
  background-position: 0 80px, 120px 0;
}
```

### Fonts

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Inter+Tight:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
```

```css
:root {
  --display: "Fraunces", "Instrument Serif", Georgia, serif;
  --body:    "Inter Tight", "Inter", system-ui, sans-serif;
  --mono:    "IBM Plex Mono", ui-monospace, monospace;
}
.t-mega, .t-title, .t-section { font-family: var(--display); font-weight: 600; }
.t-subtitle { font-family: var(--body); font-weight: 600; }
.t-body     { font-family: var(--body); font-weight: 400; }
.t-caption  { font-family: var(--body); font-weight: 500; color: var(--slate); }
.t-label    { font-family: var(--mono); font-weight: 500;
              text-transform: uppercase; letter-spacing: .12em; color: var(--slate); }
```

Tabular figures are not optional — without them, numerals shift between slides:

```css
.t-mega, .t-caption, table, .chart text {
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
}
```

Tracking: `letter-spacing: -0.02em` on `.t-mega`, `.t-title`, `.t-section`; `0` on subtitle, body, caption; `+0.12em` on `.t-label`.

### Fraunces variable axes

In a browser, set them explicitly — the mechanical, non-literary cut this system wants is SOFT 0 / WONK 0, with optical size pushed to maximum on the mega numeral:

```css
.t-mega    { font-variation-settings: "opsz" 144, "SOFT" 0, "WONK" 0; }
.t-title,
.t-section { font-variation-settings: "opsz" 120, "SOFT" 0, "WONK" 0; }
```

Note the Google Fonts URL above requests only the `opsz` and `wght` axes. To use SOFT and WONK, either serve the full variable file self-hosted, or append the axes to the request — and if they do not resolve, the declarations degrade harmlessly to the default instance.

**If the build tool does not support variable axes** (PowerPoint, Keynote, Canva, Google Slides, older PDF pipelines, or any renderer that flattens fonts):

1. **Preferred:** use the static Fraunces instances Google Fonts ships — `Fraunces_144pt-SemiBold` for the mega numeral and section numeral, `Fraunces_72pt-SemiBold` for titles. This preserves the optical-size effect, which is the main reason the face was chosen, without needing a variable renderer. Install both as separate font families and assign by role.
2. **Fallback:** substitute **Instrument Serif** (Regular). It is a single-weight, high-contrast display serif, so it loses the optical-size axis but keeps the severity, and it needs no variable support at all. Set it about 4% larger than the specified size to match Fraunces SemiBold's apparent weight, and keep tracking at −0.02em.
3. **Never** substitute Playfair Display, and never fake weight with a synthetic bold or a text stroke — both destroy the stroke contrast that the whole display hierarchy rests on.

### Hairlines, rules and charts

One rule weight everywhere. At scaled-down sizes a 1.5px border can disappear, so use a box-shadow inset or a background-sized pseudo-element if the renderer drops it:

```css
.ledger-rule { height: 0; border-top: var(--rule) solid var(--ink); width: 100%; }
.slide--dark .ledger-rule { border-top-color: rgba(221,226,231,.6); }
```

Charts: author as inline SVG, not a library default. Delete gridlines and legends in markup rather than hiding them with CSS; label values directly as `<text>` on the mark; give exactly one mark `fill="var(--signal)"` and the rest `var(--mist)`; draw projections as `stroke-dasharray="12 12"` in Mist. Set `shape-rendering="crispEdges"` on axis lines so hairlines survive scaling.

### Furniture, per slide

Absolutely positioned on the margins, identical on every slide:

```css
.eyebrow  { position: absolute; left: var(--margin-x); top: var(--margin-top); }
.folio    { position: absolute; left: var(--margin-x); bottom: 48px; }  /* 2 × 24 */
.wordmark { position: absolute; right: var(--margin-x); bottom: 48px; opacity: .6; }
```

Folio format is `04 / 13` in `--mono`, Slate. Wordmark at label size, Slate, 60% opacity — and nothing else in the footer.

### Checks before handing the deck over

- Exactly one `var(--signal)` element per slide. Grep the markup per slide and count.
- No element has `border-radius`, `box-shadow`, `filter`, `linear-gradient`, or a `transition`/`animation` — the first four are banned by §2.8, and animation is banned in a send deck.
- No `font-size` below 24px anywhere.
- No `font-weight` below 400 anywhere.
- Every chart has a source caption with a unit and a time period.
- Every number on every slide falls into one of the three permitted categories in §3.2.
- The hinge column is empty on every split slide.
- Margins, eyebrow position and title baseline are byte-identical across slides of the same archetype.
