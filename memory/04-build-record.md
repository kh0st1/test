# 04 — Build record: what was built, and how

*Written 26 December 2026. Covers the decks, the design systems, the machinery inside the deck files, the checks that were run on them, and the photograph library.*

This file assumes you have never seen the project. It is about **craft and construction** — the *how*. For the *what* (purpose, architecture, sensors, costs, market) see the other memory files listed in `00-INDEX.md`.

---

## Contents

1. [One-paragraph orientation](#1-one-paragraph-orientation)
2. [The decks](#2-the-decks)
3. [The three design systems](#3-the-three-design-systems)
4. [Mechanisms inside the deck files — do not break these](#4-mechanisms-inside-the-deck-files--do-not-break-these)
5. [The verification methods](#5-the-verification-methods)
6. [Known traps](#6-known-traps)
7. [The photograph library](#7-the-photograph-library)
8. [Inventory of build artefacts](#8-inventory-of-build-artefacts)

---

## 1. One-paragraph orientation

Gotong is a hackathon entry (NYP × Alibaba) for a system that watches for a senior's quiet decline **between** the visits that Singapore's care system already makes. The presentation work for it consists of three self-contained HTML slide decks in `decks\`, each built to a different written design system (`style-a-spec.md`, `style-b-spec.md`, `style-c-dispatch.md`), plus a team report in `report\` and a library of 18 photographs in `deck-photos\`. Nothing here uses a slide template, a framework, or a build step: every deck is one hand-written HTML file with inline CSS and about forty lines of vanilla JavaScript, opened directly in a browser.

**Everything in the decks must agree with `report\FACTS.md`.** That file is the single source of truth for every claim, number and source. `deck-content-brief.md` in the project root is the *older* brief and is superseded — see the index.

---

## 2. The decks

Three deck files exist, not two. Two are finished and maintained; the third is an earlier attempt that was left in place.

| File | Slides | Design system | State |
|---|---|---|---|
| `decks\dispatch-evidence-ladder.html` | 28 sections (24 numbered slides + 4 section dividers) | Style C — "Dispatch" | **Current, most developed** |
| `decks\sequoia-bone-sage.html` | 27 slides + 2 print-only appendix pages | Style A — "Bone & Sage" | **Current** |
| `decks\yc-illustrated.html` | 10 slides | Style B — "Illustrated Dignity" | Earlier / thinner; no notes system, no print appendix, older scaling code |

### 2a. How they were built — the important point

**Both finished decks were produced by reverse-engineering a reference deck, not by filling in a template.** The two PDFs in `reference-decks\` were measured — palette hexes sampled, point sizes and margins read off, archetypes catalogued — and the findings written up as the three spec documents. The HTML was then authored against those specs, with the spec values used *literally* (the Dispatch file's CSS header says so: "Every value below is taken literally from `style-c-dispatch.md`"). Style C is the exception in origin: it was derived from publicly published pitch decks and deck-craft commentary rather than from the attached PDFs, but it was written in the same form and then built the same way.

A consequence worth knowing: **where a deck departs from its spec, the departure is written into the file as a numbered, justified comment.** The Bone & Sage file carries `DEVIATION 1` through `DEVIATION 6` as approved changes, plus one marked `DEVIATION 7 WITHDRAWN` — a connector diagram that was built and then deliberately removed, with the reasoning left in the comment so nobody rebuilds it. Treat those comments as part of the deliverable.

### 2b. `dispatch-evidence-ladder.html` — running order

Dark cover and four dark dividers; everything else light. Each slide has a mono "eyebrow" label above a hairline rule, a claim as the title, and a folio `NN / 24` bottom-left.

| # | Eyebrow | The claim on the slide |
|---|---|---|
| 1 | Gotong *(cover, dark)* | "AIC knows who she is. **Nobody knows how she is today.**" |
| 2 | What a volunteer found | A volunteer opened a flat. Cardboard on the floor had melted into it. |
| 3 | The gap | *(mega-numeral slide)* |
| 4 | What exists today | It works. No users yet. |
| — | **Divider 01 (dark)** | Who this is for |
| 5 | The person, not the case | She will not be managed. |
| 6 | Why now | On 3 February 2026 it became lawful to share health information for community care and outreach. |
| — | **Divider 02 (dark)** | Nine months of Mdm Tan |
| 7 | Month one to month nine | No day looked different from the one before. |
| 8 | The signals already exist | Three people noticed. None of them told each other. |
| 9 | Tier one | We ask *her* first. She says she's fine. |
| 10 | What she actually said | "I've just been lazy. My knee hurts. I won't take the stairs." |
| 11 | Climbing past a no | It takes three keys. It needs all three. |
| 12 | The part everyone skips | The organisation went quiet. We chased it. |
| — | **Divider 03 (dark)** | What we built |
| 13 | How it works | We don't stop at notify. We stop when someone has knocked. |
| 14 | What is worth building on | The best signals are boring. |
| 15 | The contact budget | A boundary must reduce contact. |
| 16 | The sensors | Most of what matters happens at two doors. |
| 17 | The device | *(hardware slide)* |
| 18 | What it costs | *(cost slide)* |
| — | **Divider 04 (dark)** | Where we fit |
| 19 | The field | The gap is between the visits. |
| 20 | The question a judge will ask | Coordination is solved. The ninety days between are not. |
| 21 | The buyer | It doubled in two years. |
| 22 | Standing | Exactly what we have **and exactly what we don't.** |
| 23 | What would have to be true | Three measurements. None taken yet. |
| 24 | The ask | *(closing — an ask, not a thank-you)* |

Slides 22 and 23 are the honesty slides the system demands of a pre-traction deck: what the team has and has not got, and the measurements that would falsify the thesis.

### 2c. `sequoia-bone-sage.html` — running order

Follows a Sequoia-style order rather than Dispatch's "evidence ladder". Light/dark alternates as a chapter rhythm. Every slide carries an `aria-label`, and the running order below is taken from those labels.

1. Cover *(light)*
2. Problem — the spiral *(dark)*
3. Problem — coordination failure
4. Solution *(dark)* — the five verbs
5. Story — she is not fragile
6. Story — no day looks different *(dark)*
7. Story — the signals sit apart
8. Story — we ask her first *(dark)*
9. Story — the refusal contained the need
10. Story — someone turned up
11. Why now *(dark)*
12. Market potential
13. Competition
14. Competition — what AIC is building *(dark)*
15. Product *(dark)*
16. The sensors *(dark)* → **print-only appendix page: the sensors**
17. How we ask her
18. How an organisation hears from us
19. How everyone keeps track *(dark)*
20. Risk model *(dark)*
21. Business model
22. Hardware cost → **print-only appendix page: hardware cost and radio compliance**
23. Target customer — multi-centre operators *(dark)*
24. Team
25. Financials
26. Vision *(dark)*
27. Closing

This is the only deck that uses the photographs: twelve of the eighteen, loaded from `decks\photos\` (a local copy of `deck-photos\`, kept beside the HTML so the file opens without a server).

### 2d. `yc-illustrated.html` — running order

Ten slides, one per Style B accent in the mint → coral → gold → blue → lilac cycle, run twice. Headlines, in order: *Help that arrives unasked* · *Every day looks like the last* · *We don't stop at notify* · *What we have built so far* · *What we'll prove next* · *We don't monitor her. We represent her.* · *Who pays: the operator* · *S$8m a year* · *An NYP student team* · *6 months with one operator*. The figures are hand-drawn inline SVG silhouettes, in keeping with Style B's rule that the deck contains no raster images at all. One comment in the file flags a "BENT RULE" where a prototype placeholder had to read as "image goes here" and the source system offered no idiom for it.

---

## 3. The three design systems

Each spec is a complete, self-contained document — palette, type scale, grid, slide archetypes, ornament rules, data idioms, density caps, and an honest "what this serves badly" section. Read the spec before touching the deck built from it; the deck is an implementation of the spec and the spec is the argument for every value in it.

### Style A — "Bone & Sage" → `style-a-spec.md` (full spec, ~16 KB)

- **Where it came from:** measured off `reference-decks\deck-a-modern-startup.pdf`, a 14-slide Canva template whose body copy is entirely Lorem ipsum. It is a template, not a real company's deck.
- **Palette:** bone/cream `#E7E5D7` and charcoal `#222223` grounds alternating every 1–3 slides; sage `#869A69` as the single brand accent; light olive and chartreuse for data; dusty blue `#65AAC2` used *only* as a 25×25 square of terminal punctuation and never as text.
- **Type:** two families, two weights, no italic. Display is Garet (Poppins substituted, because Garet is not on Google Fonts and the spec names Poppins as the correct stand-in and explicitly rules out Montserrat and Inter); body is plain Arial. Headline 90pt, hero 192pt, body 18pt, leading on display a sub-single 0.90 em so title lines nearly collide.
- **Signature elements:** grainy iridescent gradient blobs bleeding off opposite corners of every slide; a sage card wearing a white tab-pill that straddles its top edge and is terminated by the small blue square; enormous all-caps titles flush to an exact 81pt margin under a 1.5pt full-width header rule. A 17% empty channel between title and payload is the main compositional trick — whitespace is hoarded in one place rather than spread evenly.
- **Serves well:** chaptered narratives, parallel enumeration (three services, three milestones, four people), decks carrying real explanatory prose at 40–60 words a point, warm/optimistic positioning, leave-behind reading.
- **Serves badly:** dense data (no table, no matrix, no multi-chart slide in the source), one-line-per-slide tempo (the paragraph containers go visibly hollow when under-filled), and — the big one — **anything sequential**. The source deck has no arrow, connector or axis vocabulary whatsoever, which is why a flow or architecture diagram cannot be drawn natively in it. That absence is exactly what `DEVIATION 7 WITHDRAWN` is about.

### Style B — "Illustrated Dignity" → `style-b-spec.md` (full spec, ~35 KB)

- **Where it came from:** measured off `reference-decks\deck-b-dignity-illustrated.pdf`, a 10-slide Canva awareness/editorial template. Vector-native throughout — zero raster images, 22–35 flat vector paths per slide.
- **Palette:** one warm cream ground `#FFF9F5` on every slide, no dark mode anywhere; **every single word in the deck is `#46526D`** slate-navy; a per-slide accent cycling mint `#3EC79B` → coral `#FF4B54` → gold `#E0C060` → cornflower `#669CEE` → lilac `#B07CE8`, twice. Roughly 70% of each slide is bare paper.
- **Type:** one family only (Touvlo; Poppins/Gilroy substituted). Hierarchy is manufactured *inside* the family by mixing Bold, Regular and Italic word by word in a single headline — loaded nouns bold, grammatical joints italic. Headline 112–182pt at 1.00 leading; body 20pt. Nothing in between: the 5.6–9.1× jump *is* the hierarchy.
- **Signature elements:** the mixed-weight monochrome headline with lines horizontally offset so words interlock; the outline-free flat elder figure standing on a broken hairline floor rule at 90% height with type passing behind it; and the four-point accent sparkle floating in empty cream.
- **Serves well:** human, advocacy-led narrative; emotional openings and closings; problem framing carried by a speaker.
- **Serves badly:** **anything numeric or technical.** The source deck contains no numeral at all outside a URL, no chart, no table, no container, no card, no panel, and no mid-level type size. The spec includes a long "adapting this style to a pitch deck" section that invents a hero-number treatment, a bar chart and a team grid from the ornament vocabulary, and states plainly that a competitive matrix cannot be rendered in this style at all. This is why the illustrated deck stayed at ten slides while the other two grew.

### Style C — "Dispatch" → `style-c-dispatch.md` (full spec, ~44 KB — the longest and the one actually in force)

- **Where it came from:** written independently of the two reference PDFs, from published pitch decks (Airbnb, Uber, Dropbox, Front, Figma, Carta, Brex, LinkedIn, Intercom, YC and 500 Startups Demo Day) and deck-craft commentary from YC, Index Ventures, DocSend/Harvard and Crunchbase. Its rules are argued from three findings: a slide gets 8–12 seconds; the conclusion must be written on the slide rather than left in a graph; and no slide should require re-reading.
- **Palette:** six tokens — Ink `#0E0F10`, Paper `#F6F7F8`, Signal `#FF4A1C`, Signal Deep `#B32E0C` (the print- and small-text-safe variant), Slate `#3F4A55`, Mist `#DDE2E7`. **Signal appears exactly once per slide**; two orange things on a slide means one is wrong. Dark treatment is punctuation (cover and dividers only), never a theme.
- **Type:** Fraunces 600 for display (chosen because its stroke contrast *increases* with optical size, which suits one enormous numeral per slide; Playfair Display is explicitly forbidden as the template look this style exists to escape), Inter Tight for body, IBM Plex Mono for labels and figures. Scale on a 1920×1080 artboard: mega numeral 300px, title 80px, subtitle 44px, body 32px, caption 24px. Numerals always tabular.
- **Layout:** 12 columns, 24px baseline, every vertical dimension a multiple of 24. The structural signature is an asymmetric split that is never 50/50 — 5/7 or 7/5 — **with the hinge column left mandatorily empty**. Target 55–65% of the live area empty, 80%+ on a number slide.
- **Signature elements:** the "ledger head" (mono-caps eyebrow + 1.5px hairline the full live width, identical on every slide, with `04 / 24` bottom-left); the hanging mega numeral optically hung off the column edge with its plain-language meaning directly beneath it; and monochrome with one spent colour.
- **Serves well:** argument from evidence, numbers, honest pre-traction positioning, and being read at a desk as well as presented. The spec contains a whole deck structure — the "evidence ladder" — including a **mandatory pre-traction reordering** (§3.2) which is the one the deck is built to, and a rule that a number may appear only if it is an externally sourced fact, an arithmetic consequence of stated inputs, or a measured property of the prototype.
- **Serves badly:** warmth. It is deliberately cold, near-monochrome and austere; it has no idiom for a photograph of a person as anything other than evidence, and stock photography is banned outright. Its §2.8 anti-pattern list (never a label as a title, never two ideas on a slide, never a rounded-rectangle container, never a pie chart, never an arrowhead, never type below 24px) is worth reading in full before editing.

---

## 4. Mechanisms inside the deck files — do not break these

These are the parts a future editor is most likely to damage without noticing. All of it is hand-written; there is no framework underneath to catch a mistake.

### 4a. How slides are shown and hidden

Every slide is a `<section class="slide">` that is **`display:none` by default**. Exactly one is made visible at a time by a class the script toggles:

- Dispatch: `.slide{display:none}` / `.slide.is-current{display:block}`
- Bone & Sage and the illustrated deck: `.slide{display:none}` / `.slide.on{display:block}`

The script keeps an index `i`, and `show(n)` clamps `n` into range, toggles the class on every slide, and updates the on-screen counter. Navigation keys: **→ ↓ PageDown Space** forward, **← ↑ PageUp** back, **Home** and **End** to the ends. Both finished decks also bind **N**.

**Why this matters:** the slide counter in the corner is derived from `document.querySelectorAll('.slide').length`. Adding a `.slide` section changes the count automatically, but the hard-coded folio text (`13 / 24`) inside each Dispatch slide does **not** — insert or delete a slide there and every folio after it has to be renumbered by hand. The print-only appendix pages in Bone & Sage deliberately use `class="appendix"`, *not* `class="slide"`, precisely so that the navigation does not count them.

### 4b. How the scaling works, and the bug that was fixed

Each deck is authored at its artboard size (1920×1080 for Dispatch, 1440×810 for the other two) so that every number in the spec can be used literally, and the whole slide is then scaled to the window with a single CSS transform driven by a custom property:

```js
var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
document.documentElement.style.setProperty('--s', s);
```

**The bug:** the original code called `fit()` once and then only on the `resize` event. A plain `resize` event is not reliably fired in every situation — device emulators, and a mobile browser's URL bar collapsing, are the two cases named in the code comments — which left the scale factor stale and the slide the wrong size for the window, clipped or floating. **The fix, present in both finished decks, is to re-fit on four routes instead of one:** `resize`, `orientationchange`, `visualViewport`'s resize, and a `ResizeObserver` on `documentElement`. `yc-illustrated.html` still has the original one-listener version — if that deck is ever revived, port the fix across.

Two further details that were decided deliberately and should not be "simplified":

- **Bone & Sage reads the layout viewport, not `visualViewport`, when computing the factor.** `visualViewport` tracks pinch-zoom, so using its dimensions would shrink the deck at exactly the moment a reader is trying to magnify it. It listens to `visualViewport`'s event but measures `documentElement.clientWidth/Height`, and guards against a non-finite or zero factor. Its scale and centring translate both live on a single `#fitter` element with a centre transform-origin, using raw pixel width/height rather than a `calc()`, so the computed transform always carries a scale component and cannot fail open and leave the stage unscaled and clipped.
- **For print, the slide is scaled with `zoom`, not `transform`.** `transform` does not change the layout box, so the speaker-notes appendix cannot flow beneath the slide and pagination breaks. `zoom` does change the box, so it grows with the appendix. Related: the notes are pushed down with `padding-top`, never `margin-top`, because a margin would collapse straight through the slide.

### 4c. The hidden speaker-notes blocks, and the key that toggles them

The rule behind this is in the Dispatch spec §2.6b, "Elaboration lives off the glass", and is restated as `DEVIATION 5` in the Bone & Sage file: **nothing below 24px is visible on any slide, and nothing is deleted when it comes off the glass.** Every source, caveat, estimate label and figure that was taken off a slide's face was moved into an `<aside class="notes">` *inside that slide*, which is `display:none` on screen.

- **Press `N`** to toggle `body.show-notes`. The handler is `document.body.classList.toggle('show-notes')`.
- Dispatch paints the current slide's notes into a single fixed bottom panel (`#notes-panel`, Ink background, 2px Signal top border, max 42vh, scrollable), repainted on every `show()` via `paintNotes()`, which copies `innerHTML` out of the current slide's `.notes` element.
- Bone & Sage instead reveals the notes block in place, absolutely positioned inside the slide, with `body.show-notes .slide:not(.on) .notes{display:none}` so only the current slide's notes appear.
- Counts as built: **25 notes blocks in Dispatch, 12 in Bone & Sage, none in the illustrated deck.**

If you move a fact off a slide, it goes into that slide's `.notes` block. It does not get dropped.

### 4d. The print appendix pages

Both finished decks have a `@media print` block that turns the on-screen slideshow into a paginated document — and both treat the notes as the appendix:

- **Dispatch:** `.slide{display:block !important; transform:none; zoom:.5; height:auto; min-height:1080px; page-break-after:always}`; the `.notes` block becomes `display:block`, two columns, pushed below the slide by `padding:1096px 120px 16px`; the folio and wordmark are re-pinned to `top:1012px` so the furniture stays on the 1080 line even though the box has grown; notes paragraphs get `break-inside:avoid` with orphans/widows of 3 so a long appendix continues onto the next page instead of being clipped; and `.sig` is swapped to Signal Deep for print, keeping the single-accent rule while staying legible on paper.
- **Bone & Sage:** `@page{size:1440px 810px; margin:0}`, `#fitter` and `#stage` reset to static with no transform, slides become relative blocks with `page-break-after:always`. Notes print in the bottom margin band at 10.5px in three columns. In addition it has **two full-page `.appendix` sections** — one for the sensors, one for hardware cost and radio compliance — which are `display:none` on screen and print as their own cream-ground page immediately after the slide they belong to, in three columns at 13px. They exist because the hardware bill of materials plus its regulatory position is far more than a margin band can hold. Print colour is forced with `print-color-adjust:exact`.

### 4e. The 24px floor

**No visible element on any slide face is set below 24px.** It is a hard rule in Style C's anti-patterns ("never sets type below 24px, and never shrinks type to fit — the content is cut instead") and it was applied to the Bone & Sage deck too, where it removed an 11.5pt footnote tier outright.

Both files *do* contain font sizes below 24px, and they are all legitimate because none of them is on the glass: the Dispatch notes panel (11–15px, a screen overlay), the print appendix text (22–23px in Dispatch, 10.5–13px in Bone & Sage, on paper), and the browser-corner `#chrome` / `#hint` furniture (12–13px, outside the slide box). One dead rule survives in Bone & Sage — `.portnote` at 11.5px — defined in the stylesheet but applied to nothing; *(inferred from the markup: the selector appears once, in the CSS only)*. Leave it unused or delete it; do not revive it.

---

## 5. The verification methods

**These found real defects repeatedly. Re-run all of them after any edit to a deck.** The checks are cheap, they are scriptable in the browser console against the open file, and every one of them caught something at least once. The widow check and the under-24px sweep are the two that found the most.

### 5a. The widow check (line-break defect hunt)

The most valuable of the five. Style C §2.2 states the method in full and says explicitly: *"Verify it, don't eyeball it."*

The procedure:

1. **Make each slide current in turn** — do not reveal them all at once (see the trap in §6a). Drive it through the deck's own `show(n)`, or set the current-slide class on one slide at a time.
2. For each text element on that slide, **select its contents with a `Range`** (`range.selectNodeContents(el)`).
3. Take **`range.getClientRects()`** — one rect per rendered line box.
4. Compare the **width of the last rect against the width of the widest rect**.
5. **Flag anything where that ratio is below 0.18 and the element has more than five words.** The target is zero flags.

The ratio test is what catches a headline whose final two or three words have been stranded alone on their own line under an 80px display setting — the single most amateur-looking defect available to a type-led deck. The five-word floor stops short labels, folios and eyebrows from generating noise.

The fixes, in order of preference, are also part of the method: the decks already apply `text-wrap: balance` to the display tiers and `text-wrap: pretty` to the reading tiers (neither changes the type scale, the grid or any measurement — they only redistribute words between lines that already exist). Where `balance` cannot help, **shorten the title**; never insert a manual `<br>`, which breaks at some other viewport and is a maintenance trap. And watch for the specific case of a full stop stranded after an accent span: `<span class="sig">…</span>.` puts the period in its own inline box which can become its own line, so the period goes *inside* the span.

### 5b. The out-of-bounds check

Each slide has `overflow:hidden` and a fixed artboard box, so content that runs past the live area is silently clipped rather than visibly broken — which is precisely why it has to be measured. With one slide current at a time, compare each element's bounding box against the slide's live area (artboard inset by the margins: 1680×900 inside 1920×1080 for Dispatch, x 81→1359 / y 158→729 for Bone & Sage) and flag anything protruding. Bear in mind the deliberate exceptions: Style A's bleed rule lets cards and photographs break the margin, and Style B's figures bleed off the bottom and the sides — **but type never does, in any of the three systems.** A text element out of bounds is always a defect.

### 5c. The accent-count audit

Style C allows **exactly one Signal element per slide**, and says to audit it literally: *"if a slide has two orange things, one is wrong."* The spec's own hand-over checklist says to grep the markup per slide and count. In practice: for each slide, count elements carrying the accent class or colour (`.sig` in Dispatch) and assert the count is exactly one. The equivalent audits in the other systems are Style A's blue punctuation square (terminal punctuation only, never a waypoint — this is what killed `DEVIATION 7`) and Style B's one-accent-per-slide cycle.

### 5d. The under-24px sweep

Walk every element inside every slide and read its **computed** font size, not the authored one, and flag anything under 24px that is visible on the slide face. Exclude by selector, not by eye: the notes blocks, the print-only appendix, and the out-of-slide browser furniture are all legitimately smaller. This sweep is what drove the elaboration off the glass and into the notes blocks in the first place.

A cheap static version runs from the shell and is worth doing first, because it is instant:

```sh
grep -oE 'font-size:[0-9.]+px' decks/dispatch-evidence-ladder.html | sort -u
```

then account for every value below 24 by finding its selector. Anything you cannot account for is a defect.

### 5e. The stress pass — simulate a wider font

The decks depend on web fonts (Fraunces, Inter Tight, IBM Plex Mono, Poppins) loaded from Google Fonts. If a font fails to load, or renders a little wider than expected on another machine, lines that just fit will wrap and the widow check's results become worthless. The stress pass re-runs the widow and out-of-bounds checks **with text rendered deliberately wider than normal** — by substituting a wider fallback family, or by adding a small positive `letter-spacing` across the deck — to find the lines that are only one or two percent away from wrapping. Those are the ones that break on somebody else's laptop on the day. Fix them by shortening the text, never by shrinking the type.

**Practical note:** the checks are only trustworthy if the fonts have actually loaded. Wait on `document.fonts.ready` before measuring anything. *(Inferred — this is the standard precondition for `getClientRects()` work, not something stated in the specs.)*

---

## 6. Known traps

### 6a. Forcing every slide visible at once breaks the layout and produces false results

The obvious way to measure 28 slides is to set them all to `display:block` and walk the document once. **Do not.** The slides are absolutely positioned on top of one another inside a scaled stage; revealing them simultaneously changes the layout they are measured in, and every rect you read back is wrong. The widow check then reports defects that do not exist and, worse, misses ones that do. **Make each slide current in turn, through the deck's own show/toggle mechanism, and measure it alone.**

### 6b. An audit script can leave inline styles behind and make the deck look broken afterwards

A measuring script that mutates the document — toggling visibility, swapping a font family, adding letter-spacing for the stress pass, injecting the debug grid overlay — writes those changes into `style` attributes. If it does not clean up after itself, or if it is interrupted part-way, the deck is left with stray inline styles and **looks broken when it is next opened**, for reasons that have nothing to do with its actual markup. Two defences: do the measuring work in a throwaway copy of the file rather than the real one, and have every audit script restore what it changed in a `finally`. If a deck suddenly looks wrong after an audit, **check for leftover inline `style` attributes before you start debugging the CSS.**

### 6c. Other traps worth knowing

- **Folio numbers are hand-written.** Adding or removing a Dispatch slide silently desynchronises every `NN / 24` after it.
- **`transform` vs `zoom` in print.** Already covered in §4b: switching the print path back to `transform` breaks pagination and the notes appendix silently.
- **`.appendix` is not `.slide`.** Rename it and the appendix pages join the on-screen navigation.
- **Bone & Sage's photographs are relative paths** (`photos/01-….jpg`). Move the HTML without moving `decks\photos\` and twelve slides lose their imagery.
- **Deviations are documented in the file.** Before "fixing" something that looks wrong in a deck, search the file for `DEVIATION` — it may be a decision that was already argued, and in one case already reversed.

---

## 7. The photograph library

- **18 photographs of older adults**, in `deck-photos\`, with an identical working copy in `decks\photos\` beside the Bone & Sage deck.
- **All from Pexels**, under the standard [Pexels Licence](https://www.pexels.com/license/): free for commercial use, **no attribution required**, modification permitted. Each photo page was fetched individually and confirmed to carry the licence URL, the "Free to use" badge and "No attribution required"; none is a sponsored/partner (iStock) listing, and every hero asset is served from `images.pexels.com`.
- Downloaded with `curl -L` using Pexels' own sizing parameters (`?auto=compress&cs=tinysrgb&w=1400`, dropping to `w=1000` where needed to stay under 300 KB). All 18 verified as real JPEGs by magic bytes. **Total ≈ 3.25 MB.**
- **`deck-photos\MANIFEST.md` describes each one** — what it shows, its source page, licence, byte size and pixel dimensions — and then goes further: it maps each image to the narrative beat it suits across three acts, flags which frames are vertical (good for split layouts), which two are black and white, and which three are the deliberately funny ones.
- **The capability rule holds across all eighteen:** nothing in the set shows a wheelchair, a hospital bed, a carer helping someone, or a confused expression. The manifest also notes that the reference deck's team-grid headshots were all men and that a replacement must not inherit that.
- Twelve of the eighteen are in use, all in `sequoia-bone-sage.html`: 01, 03, 05, 07, 08, 09, 10, 11, 14, 15, 16, 17. Unused: 02, 04, 06, 12, 13, 18.

---

## 8. Inventory of build artefacts

| Path | What it is |
|---|---|
| `decks\dispatch-evidence-ladder.html` | Style C deck, 24 slides + 4 dividers. The most developed. |
| `decks\sequoia-bone-sage.html` | Style A deck, 27 slides + 2 print appendix pages. Uses the photographs. |
| `decks\yc-illustrated.html` | Style B deck, 10 slides. Earlier, thinner, older scaling code. |
| `decks\photos\` | Working copy of the 18 photographs, required by the Bone & Sage deck's relative paths. |
| `deck-photos\` + `MANIFEST.md` | Master photo library and its described manifest. |
| `style-a-spec.md` / `style-b-spec.md` / `style-c-dispatch.md` | The three design systems in full. Read before editing the matching deck. |
| `reference-decks\deck-a-modern-startup.pdf` | Source measured for Style A (≈48.7 MB). |
| `reference-decks\deck-b-dignity-illustrated.pdf` | Source measured for Style B (≈0.56 MB). |
| `report\` | The team report and its sources — see `00-INDEX.md`. |
