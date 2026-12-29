# Start here

**Gotong** is a triage system for Active Ageing Centres in Singapore, built for the NYP × Alibaba Cloud hackathon on 4 March 2027. It watches for signs that an elderly person living alone is declining, asks that person first, and then routes and chases whatever help she agrees to until somebody confirms it happened. The one-line thesis: **AIC knows who she is. Nobody knows how she is today.**

Nothing has been built beyond two pitch decks and this documentation. There is no software, no hardware, no pilot, no users and no contact with anyone in the sector.

---

## Which file to read first

| If you need… | Read |
|---|---|
| Why this project exists and how it works | `01-purpose-and-architecture.md` |
| The sensors, what they cost, and the radio regulations | `02-sensors-hardware-cost.md` |
| Who buys it, and what AIC already does | `03-market-aic-competition-buyers.md` |
| What was decided, reversed, or got wrong | `00-DECISIONS.md` |
| What was built and how not to break it | `04-build-record.md` |
| The single source of truth for any fact | `../report/FACTS.md` |

**If you are picking this up cold, read `00-DECISIONS.md` first.** It is the shortest file and it records what was tried and rejected. Without it you will re-propose ideas that were already killed for good reasons.

---

## The memory files

| File | Words | What it holds |
|---|---|---|
| `00-DECISIONS.md` | 2,100 | Directions rejected, claims withdrawn, errors made, principles that emerged, decisions still open. **Exists nowhere else — written from the conversation, which is not preserved.** |
| `01-purpose-and-architecture.md` | 10,400 | The problem, the thesis, the three surfaces, the escalation ladder, consent, the reply classifier, the contact budget, the risk model, the referral lifecycle. Includes a 19-row table of superseded positions and a catalogue of gaps. |
| `02-sensors-hardware-cost.md` | 11,800 | Every sensor with its alternatives and the reasoning, the costs with sources, the battery analysis, the regulatory position, everything excluded from the figures. |
| `03-market-aic-competition-buyers.md` | 7,500 | AIC's systems in full, the dated 2027 risk, the sector, competitors, the three buyer roles, operator counts, the incentive problem. Carries a numbered source index. |
| `04-build-record.md` | 5,200 | The two decks, the three design systems, the mechanisms inside the decks, and the verification methods used to audit them. |

---

## Other files in the project

**Current and authoritative**
- `../report/FACTS.md` — the single source of truth. Every memory file was written from it. If something contradicts, this wins.
- `../style-a-spec.md`, `../style-b-spec.md`, `../style-c-dispatch.md` — three design systems, two reverse-engineered from reference decks and one synthesised.
- `../decks/sequoia-bone-sage.html` — 27 slides. Current.
- `../decks/dispatch-evidence-ladder.html` — 28 sections. Current.
- `../deck-photos/` — 18 Pexels-licensed photographs with a manifest. Free for commercial use, no attribution required.
- `../report/01-purpose.md` … `05-sensors-and-cost.md` — the five sections of a 12,300-word report. Superseded by the memory files, which are more detailed.
- `../report/gotong-team-report.html` — that report as a web page.
- `../report/gotong-brief.pdf` — a 12-page visual briefing.

**Superseded — do not use**
- `../deck-content-brief.md` — **outdated.** Predates the pivot, the sensor change, the costing and the regulatory work. It contradicts current positions in at least nineteen places, catalogued in `01-purpose-and-architecture.md`. Kept only as a record of the earlier position.
- `../decks/yc-illustrated.html` — a third deck, abandoned. **Carries the pre-pivot thesis and at least three claims later established as false.** Do not present it.
- `../reference-decks/` — the two PDFs the design systems were reverse-engineered from.

---

## Four things to know before you change anything

**1. The thesis is narrow on purpose.** It claims only the gap between visits. It does not claim discovery, and it does not claim coordination — AIC already does that, live, and does it well. Widening the claim back out will not survive contact with anyone who works in the sector.

**2. Three numbers are calculated, not measured** — the battery life, the per-home cost, and the signal rankings. Each is labelled as such everywhere it appears. The battery figure is deliberately claimed *lower* than the arithmetic supports. Do not "correct" it upward.

**3. Absence is stated as absence.** The phrase *"not described in anything published"* appears throughout and is load-bearing. It is a claim about the literature, not about what AIC can or will do. Changing it to "they cannot" or "they don't" makes a claim nobody here can support.

**4. The decks have audit methods built around them.** `04-build-record.md` describes how to re-run the checks for widowed lines, out-of-bounds text, accent counts and minimum type size. They found real defects repeatedly. Re-run them after any edit.

---

## What is not here

The architecture files describe behaviour, not systems. There is **no software architecture, no data model, no baseline algorithm, no enrolment procedure, no sensor-failure handling and nothing on data retention or withdrawal.** These are catalogued in `01-purpose-and-architecture.md` §6. A reader expecting "architecture" to mean systems architecture will not find it.

The most consequential open questions are in `00-DECISIONS.md` §6.
