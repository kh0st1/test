# Decisions, reversals and errors

**This file records what exists nowhere else.** The other memory files describe the project as it stands. This one records how it got there — what was tried and rejected, what was claimed and withdrawn, and what was simply wrong. A future reader who has only the current position will re-propose the rejected ideas and re-make the retracted claims.

Written by the assistant who ran the work, from the conversation that produced it. The conversation itself is not preserved.

---

## 1. Directions tried and rejected

### Wearable-first (rejected early)
The project began as a wristband measuring vitals and fall detection, plus environmental sensing on the wrist.

**Why rejected.** A wrist cannot measure room temperature — it reads body heat — and cannot detect dust at all, so environmental sensing moved to a static node. More fundamentally, vitals do not change an outreach decision: heart-rate variability and sleep staging are athletic-recovery metrics. What changes a decision is whether she left the flat, whether she is moving, whether she fell. And a wearable requires her to wear and charge it, which fails for exactly the people least able to.

**What survived:** the insight that the band could give her something — her own health data — was the best adoption idea in the original design. It died with the wearable. If a wearable ever returns, that reciprocity idea should return with it.

### Premium consumer wearables — Whoop, Oura (rejected)
Priced and considered. Rejected on three grounds: rings do not fit elderly hands reliably (oedema and arthritis change finger size), both require a paired smartphone running their app, and the per-person cost is hundreds of dollars against a population of tens of thousands.

### Discovery, and the block-level targeting map (cut late, and this one left a hole)
For some time the project claimed it could find seniors nobody knew about, via a map identifying blocks with high predicted concentrations of at-risk unenrolled residents, built from age demographics, rental-flat density, distance to the nearest centre, and the gap between seniors living somewhere and seniors anyone is in contact with.

**Why cut.** The user's own objection, and it was correct: it identifies *regions*, not people, and AIC could build the same map in a week from the same public data. Calling it discovery was overclaiming.

**The hole it left.** The *problem* the map answered is untouched: every observation channel requires a relationship, and the people in the worst condition are defined by having none. Detection capability is proportional to existing contact; need is inversely proportional to it. The answer was deleted; the question was not. **Treat this as a live gap, not a deleted feature.**

### Duolingo-style gamification and a mascot (mostly cut)
Proposed as a way to encourage the senior to seek help: a character, streaks, reactions.

**Why mostly cut.** Streaks run on loss aversion — the fear of breaking one is the engine. Here, missing days is the *symptom being detected*. A streak system would greet a woman returning after a bad week by telling her she had failed, which points a guilt engine at someone already ashamed. It also conflicts directly with the contact budget: habit formation needs daily contact, and the budget forbids it.

**What survived:** the warm, consistent persona. The argument for a character was never engagement — it was that telling a friendly nobody "I'm not coping" is easier than telling an institution. That remains true and is why the messages come from her own centre in a consistent voice.

**Unresolved, not decided.** The current design answers the shame problem with institutional familiarity (her own centre's account). The mascot answered it with a face-saving intermediary. Both are reasoned and they are in tension. No decision between them is recorded.

### A neighbour-facing reporting app (rejected)
**Why.** Nobody installs an app to report a stranger, and on a corridor of elderly residents neighbours may barely see each other. This was confirmed by the signal analysis: a neighbour report scores near-zero on likelihood of ever being generated, however reliable it would be if it existed.

### Town councils and grassroots as the primary buyer (proposed, then withdrawn)
Floated when the AIC research first appeared to undermine the operator pitch. Withdrawn within the hour: without the discovery story their use case is thin, and their budgets and mandate were never researched. They remain a *signal source* — pest complaints, arrears, hoarding reports — not a buyer.

### The third deck — Y Combinator framework (superseded)
Three decks were built. The YC one, in an illustrated style, was superseded when the project settled on two. Its file may still exist. **It carries the pre-pivot thesis and at least three claims later established as false.** Do not present it.

### Fall detection and immediate response (ruled out deliberately, 27 December 2026)

**Decided by the team, not drifted into.** The project will not present itself as a fall detector, a panic button or an immediate-response system. Its aim is to find long-term decline and get the right organisation to act.

**Why it was ruled out, in one argument that is worth being able to reproduce.** The clinical marker is the **long lie** — on the floor more than an hour, after which outcomes worsen sharply — so a fall is worth catching as an emergency only inside about an hour. But an elderly woman alone is completely still for an hour *many times a day*. **The window that matters is shorter than the window of normal stillness**, so no threshold works: short enough to catch a long lie means firing constantly on a healthy woman, quiet enough to live with means arriving after it mattered. It is not a tuning problem and no better number fixes it.

**And others already do it.** Enhanced home care (HPC+) includes round-the-clock technology-enabled fall monitoring. Competing there means fighting a strong incumbent with hardware that cannot win.

**What was considered and not taken:** a PIR movement sensor on battery (about 105 mAh a year against a 27 mAh budget — roughly four times the entire budget, so it needs AA cells, which break the S$10 target); an accelerometer for impact (about S$1.50, battery-viable, but door-frame mounting is weak for falls and HDB concrete carries vibration from dropped pots and slammed doors — **untested, and it must not be claimed before bench testing**); mains presence sensing, which works but still cannot separate sleeping from collapsed.

**What was kept.** One node-local rule: the toilet door opens, then no door opens anywhere for 45 minutes. Free, covers the room where falls happen, and **the timer must live in the node** — a node reporting twice a day would not otherwise notice for hours. It is a node-local rule and must never be described as fall detection.

**Both decks were checked against this decision on the day it was made and already complied** — they score "—" on *catches an emergency* and "Yes" on *sees change between visits*, and state outright "we are not an emergency system". No deck edits were needed. **That scoring must not drift.**

See [[02-sensors-hardware-cost]] for the sensor figures and [[01-purpose-and-architecture]] for where this sits in the escalation ladder.

---

## 2. Claims made and withdrawn

Each of these was on a slide or in a document before research retired it.

| Claim | Why it was withdrawn |
|---|---|
| "We coordinate care across organisations" | AIC already does this, live, via BRIGHT and CCPS. The whole thesis narrowed to the gap between visits. |
| "The real incumbent is a WhatsApp group and a spreadsheet" | No public source says any operator shares client records that way. Unverifiable and embarrassing if challenged. |
| "Nobody detects" | Enhanced home care already includes round-the-clock fall monitoring. |
| AIC scored low on reconciling sources and coordinating | They do both, well. The competition table was scoring them on their strengths as if they were weaknesses. |
| "A flat with no light at night may have lost power" | True while an ambient light sensor was in the design. It was dropped from the costed build and the claim was not retired with it — it sat on a slide, no longer true, until a builder caught it. |
| "S$25–45 per home" | An estimate. The sourced figure is S$7.11 at volume. The old number was wrong by a factor of four and had propagated into the financials slide. |
| "She installs nothing" | True of software, false of the flat — two units are fitted. Now: *nothing for her to install, charge, wear or learn; one twenty-minute visit, once.* |
| "920–925 MHz is Singapore's LPWAN band" | Widened to 917–925 MHz on 1 September 2023. Three years out of date. |
| Battery life of 4–6 years | The calculation, not a measurement, and it assumes an unsolved engineering problem. Publicly claimed as 3–5. |

**The pattern worth noticing:** most of these were not invented. They were *true earlier*, or true of a different design, and survived a change that should have killed them. A claim outlives the premise that justified it unless somebody goes looking.

---

## 3. Errors I made, and what they cost

Recorded because the same mistakes are available to the next person.

**I signed off two decks without looking at them.** I delegated the reading to save budget, then cut the reviewer too, and accepted the builders' own measurements. Nothing in that process could have caught a word arranged wrongly on a slide — only looking could. The user found the faults instead. **Reading a report about a page is not inspecting the page.**

**I told a builder to keep the prose.** The style guide warned that under-filled cards look hollow; I passed that on as "keep the body copy". The right reading was the opposite — cut the prose and redesign the cards. The result was a deck whose most interesting sentences sat in 18pt fine print while category labels occupied 90pt. The hierarchy was inverted and I had caused it.

**I approved a deviation that damaged a signature.** I asked for a connector between numbered badges, using the accent square as a node. That turned the accent from terminal punctuation into a waypoint — the one thing it was never meant to be. The builder flagged the cost; I withdrew the instruction. The more faithful answer was simply to add nothing.

**I overran a budget by twenty points** because I estimated from my own context window rather than measuring plan usage, having *already identified* that subagent work lands on one and not the other. The lesson is not "estimate better". It is: when you have named a blind spot, instrument it.

**Three of my verification greps returned misleading results in a single turn** — text present as HTML entities, wrappers present under a class my pattern missed. Each time the correct check was the browser. Grep tells you what is in a file; only rendering tells you what is on a page.

**I wrote a facts file with four internal inconsistencies**, each caught by a different writer: an operator count that disagreed with its own list, missing chase timers, a sensor spec naming one part while the costed bill priced another, and a chip listed as a risk without saying where it sits. Every one was found by someone reading carefully and asking rather than assuming.

---

## 4. Principles that emerged, and are worth keeping

**Claim lower than you calculate.** Claiming 4–6 years and measuring 4 is a public retreat. Claiming 3–5 and measuring 5 is arriving with good news. Applies to every number that is computed rather than observed — currently the battery life, the per-home cost and the signal rankings.

**Name the gap rather than filling it.** An honest "not yet designed" is worth more than a plausible invention somebody then has to defend. This produced the gateway admission, the IMDA open question and the unpriced-components disclosure, all of which strengthen the work rather than weakening it.

**State absence as absence.** "Not described in anything published" is a claim about the literature. "They cannot do it" is a claim about an organisation's capabilities and roadmap, which nobody here can support. The distinction is the whole competitive position.

**The refusal usually contains the need.** People decline help in general and explain their specific problem in the same breath. A system that hears only the "no" discards the actionable half.

**Silence is not evidence.** A flat battery and a crisis look identical. This holds for her phone, and — as the architecture writer noticed and nobody else had — for a sensor node too.

**Likelihood is engineerable; reliability usually is not.** A signal's value is reliability × the chance it is ever generated. The second factor is the one design can move, by removing effort from the person who would generate it.

---

## 5. What the research overturned

Three pieces of research changed the project materially. Each is worth re-running if the position is ever challenged.

**The AIC research** turned the thesis from coordination to continuity. It established that BRIGHT, interRAI and CCPS exist and work, which deleted half the original claim and sharpened what remained.

**The costing** replaced a S$25–45 guess with S$7.11 sourced from live pages, and produced the most useful single finding in the hardware work: the enclosures cost more than the electronics.

**The IMDA research** overturned my own prediction. I expected 433 MHz to be unavailable in Singapore and the design to need moving to 917–925 MHz. The opposite was true: 433 is authorised and licence-exempt. I was also three years out of date on the alternative band. **My prior was confidently wrong, and checking cost one agent.**

---

## 6. Decisions still open

Beyond the gaps catalogued in the architecture file, these are decisions nobody has made:

- **Whether the warm persona or the institutional voice answers the shame problem.** Both are reasoned; they are in tension; no decision is recorded.
- **What replaces the block map** as an answer to the cold-start problem, or whether the project simply accepts that it serves the already-enrolled.
- **Whether a pilot deployment into third parties' flats is exempt from IMDA registration.** No published provision covers it. Needs a written answer before any unit goes into a home.
- **Whether centres currently visit on a cycle rather than by need.** Unverified, unpublished, and the whole value proposition rests on it. One conversation with one centre settles it.

---

## 7. One thing to carry forward

Almost everything good in this project came from somebody reading carefully and refusing to assume: a builder noticing a deck still claimed something retired as untrue, a writer noticing two sections cited different parts for the same function, a researcher noticing that a text-extraction setting silently misaligns a regulatory table and produces the wrong power limit.

None of that came from being clever. It came from checking, and from saying so when the check failed.
