# PPTX rebuild — file ownership

**Goal: a one-to-one PowerPoint copy of `..\decks\sequoia-bone-sage.html`.** 34 slides. Every slide must carry the same content, in the same order, in the same design, as the HTML original.

**Five agents work in parallel. Each owns exactly one file and must not edit any other.** The orchestrator owns `build.js` and integrates.

| File | Owner | Responsibility |
|---|---|---|
| `theme.js` | **Background & chrome** | Slide backgrounds, the gradient wash, colour constants, fonts, the header bar, the hairline, light/dark treatment, footers, overall grid and margins. **Also every slide title and body paragraph** via theme.text() |
| `content.js` | **Text** | Extracting every slide's text from the HTML and returning it structured and complete. Titles, body, labels, captions, numerals, speaker notes. **Nothing may be lost or reordered.** |
| `media.js` | **Pictures** | Every photograph: which slide, where, what size, what crop, any treatment (duotone, desaturation, bleed) |
| `figures.js` | **Designs & figures** | Sage cards and their white tab-pills with the blue square, stat pills, metric boxes, tables, numbered stacks, verb rows, the cloud diagram, every drawn element |
| `extras.js` | **Everything else** | Slide order, speaker notes, per-slide special cases, anything the other four do not cover. Also the final sweep for slides that do not match the HTML |

## The interface

`build.js` calls, in this order, for each slide:

```js
theme.background(sl, slide, ctx)      // paints bg, must be first
theme.chrome(sl, slide, ctx)          // header bar, rules, folio
theme.text(sl, slide, ctx)            // TITLES and BODY PARAGRAPHS — added 28 Dec, was missing
media.place(sl, slide, ctx)           // photographs
figures.draw(sl, slide, ctx)          // cards, pills, metrics, tables, diagrams
extras.apply(sl, slide, ctx)          // notes, special cases, anything left
```

`content.extract()` is called **once** before any slide is built and returns the array of slide objects.

`ctx` carries `{ pres, pptxgen, theme, W, H, M, DECK }` so every module can reach the shared constants and shape helpers.

**Each function must be safe to call on every slide** — return early when it has nothing to do for that slide.

## Rules

1. **Match the HTML exactly.** Open `..\decks\sequoia-bone-sage.html` in the browser pane, look at the slide you are working on, and copy it. Do not improvise a new design.
2. **Never edit a file you do not own.** If you need a change in another module, say so in your report and the orchestrator will route it.
3. **Hex colours are 6 digits, no `#`.** An 8-digit value silently renders black. Use `transparency: 0-100` for translucency.
4. **Set `isTextBox: true`** on every `addText` that is not a placeholder, and `margin: 0` when text must align to a shape.
5. **Build fresh option objects** — pptxgenjs mutates them in place, so never share one between two calls.
6. **Look at your work.** `node build.js` then render and inspect before reporting. Do not hand back a slide you have not seen.

## Rendering to check your work

```bash
cd "C:/Users/Chris Kevin Seelan/Gls/Hackathons/NYPxAlibaba Hackathon/pptx-build"
node build.js
powershell -NoProfile -Command "\$p=New-Object -ComObject PowerPoint.Application; \$d=\$p.Presentations.Open('C:\Users\Chris Kevin Seelan\Gls\Hackathons\NYPxAlibaba Hackathon\decks\gotong-sequoia.pptx',\$true,\$false,\$false); \$d.Export('C:\Users\Chris Kevin Seelan\Gls\Hackathons\NYPxAlibaba Hackathon\pptx-build\_render','PNG',1280,720); \$d.Close(); \$p.Quit()"
```

Then read the PNGs in `_render\`. **PowerPoint is installed on this machine — there is no excuse for reporting work you have not looked at.**

To see the HTML original, open it in the browser pane and use `window.go(n)` (0-indexed) to jump to a slide, then screenshot.
