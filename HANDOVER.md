# Handover — paused 29 December 2026

Work stopped mid-task so the project could move to the cloud. This is the state as I left it.

---

## Read these first

| File | What it is |
|---|---|
| `report/FACTS.md` | **The single source of truth.** Every other document is written from it. If something contradicts, this wins. |
| `memory/00-INDEX.md` | Map of the whole project. Start here if you are cold. |
| `memory/00-DECISIONS.md` | What was tried, rejected, claimed and withdrawn. Read before re-proposing anything. |
| `pptx-build/CONFORMANCE.md` | Slide-by-slide record of where the PowerPoint differs from the HTML deck. |
| `pptx-build/README-OWNERSHIP.md` | How the PPTX build is split across five modules and who owns what. |

---

## Deliverables, and their state

| Artefact | Path | State |
|---|---|---|
| **HTML deck** (Sequoia) | `decks/sequoia-bone-sage.html` | **Current and authoritative.** 34 slides, audits clean. Backup of the pre-fix version alongside as `.bak`. |
| **HTML deck** (Dispatch) | `decks/dispatch-evidence-ladder.html` | Current. 33 sections, audits clean. |
| **Build brief** | `report/gotong-brief.pdf` | Current. 14 pages, ~4,100 words, Alibaba diagram on page 5 (landscape). |
| **Alibaba Cloud diagram** | `assets/alicloud-architecture.{svg,png}` | Approved by the user. Provenance in the README beside it. |
| **PowerPoint** | `decks/gotong-sequoia.pptx` | **See the warning below.** |
| **Design documents** | `design/01`–`04` | Complete. ~50,000 words. |
| **Memory archive** | `memory/` | Complete. 6 files, ~38,000 words. |

---

## ⚠ The PowerPoint build is mid-repair — read this before running it

The figures module was stopped **mid-edit** while deleting workarounds that had become obsolete. It had deleted three declarations but not all of their uses. I repaired what I could:

| Symptom | Cause | Status |
|---|---|---|
| `ReferenceError: BORDER is not defined` | Declaration deleted, four uses left | **Fixed** — re-declared as `const BORDER = 0`, which is the intended end state since `content.js` now reports border-corrected geometry |
| `ReferenceError: GRIDLINES is not defined` | Literal table deleted, lookup left | **Fixed** — gridlines now read from `slide.chart.lines` |
| Charts blank on slides 8, 11, 27 and the cloud diagram on 18 | `GRID_COLOUR` deleted, still referenced; `figures.draw` threw and `build.js` swallowed it per-stage | **Fix applied, NOT verified** — colour now read from `l.stroke` in the data |

**The last fix is unverified.** I could not re-run the build before stopping. **First action on resuming: run `node build.js` in `pptx-build/`, confirm no `figures.draw sN:` lines appear, then render and look at slides 8, 11, 18 and 27.** If their panels are still empty, the per-stage `try/catch` in `build.js` is hiding another `ReferenceError` from the same interrupted edit — check for any other identifier that was deleted but still referenced.

**A trap worth knowing:** `build.js` wraps each module call in `try/catch` and logs the error, so **a broken module produces a clean-looking build with silently empty slides.** That is exactly how the blank charts went unnoticed. Always read the full build output, never just the last lines.

### What the figures agent had still to do
1. Delete the right-padding flush and `box.rows` reconstruction on slide 30 — `content.js` now resolves `right:` properly.
2. Delete the fill-implies-outline inference — rects now carry a real `stroke`, and `""` means no stroke.
3. Re-render and check: the border fix moved **every child of a box by +3px on both axes**, so any hand-tuned compensation is now double-counting.
4. Add a comment at the line that inserts the Alibaba slide noting that **render filenames stop matching slide numbers after 18**.

---

## How the PPTX build works

Five modules, one owner each, orchestrated by `build.js`:

```
content.js  parses the HTML -> structured slide objects   (735/735 text runs verified)
theme.js    backgrounds, header bar, titles, body text
media.js    12 photographs, pre-processed for rounded corners and bleeds
figures.js  cards, pills, metrics, tables, charts, diagrams
extras.js   cover, closing, notes, order, conformance sweep
```

**The HTML is the single source.** Edit `decks/sequoia-bone-sage.html`, rebuild, and the change appears — verified. Nothing in the renderers hard-codes content any more.

Build and render: `node build.js`, then `sh render.sh <name>` for isolated output in `_out-<name>.pptx` and `_render-<name>/`.

---

## Things that are true and easy to get wrong

- **Poppins is installed per-user.** .NET's font list does **not** show it and will tell you it is missing. **It is lying** — PowerPoint renders it correctly. Trust a render, not the font list. Copies and provenance in `assets/fonts/`.
- **The deck is 35 slides against the HTML's 34.** The extra one is the approved Alibaba diagram after slide 18. `build.js` prints a `COUNT` line about it on every build; that is a deliberate visible record, not a fault.
- **108 px = exactly 1 inch** between the HTML stage (1440×810) and the PowerPoint canvas.
- **Backgrounds live in slide masters**, not per-slide copies — 22.5 MB down to 12.9 MB. Regenerate them with `assets/deck-backgrounds/mkbg.py`; the grain tile beside it was extracted from the live page and cannot be reconstructed from the deck.
- **The battery figure is 3–5 years claimed**, deliberately lower than the 4–6 the arithmetic gives. Nothing has been built or measured. Do not "correct" it upward.
- **This is not an emergency system.** Not a fall detector. The reasoning is in `report/FACTS.md` §1 and must not drift.

---

## Open questions for the team

1. **Under whose business entity is the WhatsApp Business API registered?** A student team has no legal entity, it is the only non-Alibaba component, and it has the longest lead time. Decide the fallback by mid-January.
2. **433 MHz packets are unauthenticated.** A monitoring system whose inputs a cheap transmitter can forge is not yet a monitoring system. Unsolved.
3. **Who provides mains power, internet and permission** for a gateway on an HDB common-area wall? A precondition, not a line item.
4. **Nothing has been seen by anyone in the sector.** Every procedure in `design/04` is a proposal, not practice.

---

## The biggest gap

**~87,000 words of design and documentation, and no code.** The prototype is 25 marks and the agentic workflow another 20; design scores neither. `report/gotong-brief.pdf` page 13 has the build order, and it starts with the synthetic data generator — which is also the only writer of senior records, so there is no path to real personal data by construction.
