# Reconciliation — cloud session vs the authoritative local work

**29 Dec 2026.** Replaces the "master reference" first written at this path.

That earlier version was written before the local session's work reached this repo, and it
set itself up as a single source of truth. It is not one. `report/FACTS.md` is, and
`HANDOVER.md` says so explicitly: *"If something contradicts, this wins."*

This file now does the only useful job left: **record what the cloud session got wrong,
what it genuinely adds, and where to actually look.**

---

## 1. Where the truth lives

| Topic | Authoritative file | Size |
|---|---|---|
| **Everything — the source of truth** | `report/FACTS.md` | 432 lines |
| What was tried, rejected and withdrawn | `memory/00-DECISIONS.md` | — |
| Baseline, scoring, sensor failure | `design/03-baseline-and-scoring.md` | **15,642 words** |
| Data model, identity, consent | `design/02-data-model.md` | **16,105 words** |
| System architecture | `design/01-system-architecture.md` | — |
| Operational procedures | `design/04-operational-procedures.md` | — |
| Project map, cold start | `memory/00-INDEX.md` | — |

**Read `memory/00-DECISIONS.md` before proposing anything.** Its opening line is a warning
that this session then proved true: *"A future reader who has only the current position
will re-propose the rejected ideas and re-make the retracted claims."*

---

## 2. What the cloud session got wrong

The cloud session re-derived a sensor and cost design from scratch, without the local work.
It reached a **worse answer than already existed**, and re-proposed three things that had
already been rejected with reasons.

| Cloud session said | FACTS.md says | Verdict |
|---|---|---|
| **AM312 PIR** in the bathroom node | PIR on battery is **~105 mAh/yr against a 27 mAh budget** — 4× the entire budget, needs AA cells, which break the S$10 target | **Re-proposed a rejected part** |
| **2×AA**, 5–8 year life | **CR2032**, 220 mAh. *"2×AA breaks the S$10 budget on its own."* Claim **3–5 years** publicly, 4–6 on paper | **Wrong, and over-claimed life** |
| **STM32WLE5 / LoRa radio in each node** (~$3.00–3.40) | **PY32F002 MCU (~S$0.20) + VG4455 433 MHz transmitter (~S$0.12)**. The node never touches the internet; a **CC1101** receiver sits in the block gateway | **Wrong by ~10× on the most expensive line** |
| **Reed switch MKA-14103** | **DRV5032 Hall-effect** — ~3× cheaper at citable prices (S$0.26 vs S$0.73) | **Wrong part** |
| **Piezo BCG bed node** for breathing | No bed node in the costed design at all | **Invented a node that does not exist** |
| **BME680 / VOC** for "is the home dirtier" | *"VOC, gas and particulate sensors"* ruled out — heated element and fan are **milliamps continuous, mains only.** *"This is why air quality on battery does not work"* | **Re-proposed a rejected class of sensor** |
| **mmWave refused** on power grounds | mmWave **included** as optional **mains-powered Node C** (HLK-LD2410C class) | **Right constraint, wrong conclusion** |
| **$15.40–18.70/household** | **S$10 budget.** Enclosures are **58% of unit cost**; all silicon, board and assembly is **S$2.21** | **Wrong cost model entirely** |

### The actual sensor specification (from FACTS.md §4)

- **Node A — front door.** DRV5032 Hall + magnet. AHT20 temp/humidity.
- **Node B — toilet door.** Same Hall sensor. *The toilet replaced the fridge because people
  use the toilet with far more regularity than they open a fridge.*
- **Node C — optional, mains.** mmWave presence (HLK-LD2410C class). Offered only where a
  concern is already established. **Never call it fall detection.**
- **Excluded:** camera, microphone, ambient light (dropped, and the "dark flat = power cut"
  claim retired with it), wearable, VOC/gas/particulate.
- **Governing rule:** a sensor either draws nothing until something happens, or can be read
  at intervals and slept. Anything sensing *continuously* lasts months, not years.
- **Cadence:** hourly batching, 15–30 byte packets.
- **The one node-local rule:** toilet door opens, then no door opens anywhere for 45 minutes.
  The timer runs **in the node**, because a node reporting twice a day would not notice for
  hours. It is a node-local rule and **must never be described as fall detection**.

### On fall detection, which the cloud session kept circling

Ruled out 27 Dec with an argument worth reproducing: the clinical marker is the **long lie**
(on the floor over an hour). But an elderly woman alone is completely still for an hour
*many times a day*. **The window that matters is shorter than the window of normal
stillness**, so no threshold works. It is not a tuning problem and no better number fixes it.

---

## 3. What the cloud session genuinely adds

Not everything was waste. These are new and not duplicated in the local work:

| Artefact | Why it is worth keeping |
|---|---|
| **`dashboard/`** | A working operator dashboard — the first running UI in the project. Survived three adversarial audit passes against 60 principles. |
| **`research/dashboard-ux-principles.md`** | 60 numbered principles from situation-awareness research, ISA-18.2 alarm standards, clinical alarm fatigue, vigilance research and trust calibration. Each marked for evidence quality. |
| **`research/data-sharing-landscape.md`** | **2026 policy research that may post-date the local work.** 84 ICCP sub-regions live; one assessment from Apr 2026, one care plan from Oct 2026; **Health Information Act enacted Feb 2026** enabling non-NEHR sharing for community care. This kills the "fragmentation" pitch and replaces it with a stronger one. **Check this against the deck.** |
| **`research/visit-frequency.md`** | MOH parliamentary answers: Silver Generation Ambassadors visit at-risk seniors **once a year**; AAC befrienders **monthly**. Lions Befrienders' own report: **~7% of 13,000 registered seniors** are in any intensively-visited programme. Plus NTUC Health's CEO naming the homebound cohort as unreached, and **CHISEL** as a live procurement route. |
| **`variants/`** | Four alternative dashboard visual treatments. **Incomplete** — the builds stopped partway when the account hit its rate limit. |

### Where the two scoring models agree

The cloud scoring note and `design/03` independently reached the same core: **median and MAD,
never mean and standard deviation**, and **urgency and confidence as two axes, never one
number**, with the decisive cell being *high urgency + low confidence buys verification, not
dispatch*. That convergence is worth noting.

`design/03` is far deeper and is authoritative. It carries what the cloud version lacks:
per-feature **MAD floors**, **cohort shrinkage** while a baseline is immature, maturity tiers
with confidence caps (Learning / Maturing / Mature at 60 / 100), a **persistence requirement**
so a single day never scores, a **cohort control** for confounders, and an **absence register**
with undeclared-absence inference.

---

## 4. Status of the other files in `research/`

| File | Status |
|---|---|
| `sensor-redesign.md` | **SUPERSEDED** by `report/FACTS.md` §4 |
| `architecture-v3.md` | **SUPERSEDED** by `report/FACTS.md` §4 |
| `bom-at-scale.md` | **SUPERSEDED** by `report/FACTS.md` §5 |
| `bom-final.md` | **SUPERSEDED** by `report/FACTS.md` §5 |
| `risk-scoring-model.md` | **SUPERSEDED** by `design/03-baseline-and-scoring.md`; compatible but much thinner |
| `agent-architecture.md` | Partly new — check against `design/01` before using |
| `dashboard-ux-principles.md` | **Current.** No local equivalent found. |
| `data-sharing-landscape.md` | **Current, and possibly newer than the deck.** Verify. |
| `visit-frequency.md` | **Current.** No local equivalent found. |

---

## 5. The demo dataset (`dashboard/data.js`)

This describes the **synthetic dataset behind the dashboard**, not the production data model.
`design/02-data-model.md` is the real one. Recorded here only so the dashboard is readable.

`META` · `SENIORS[11]` · `DEVICES[5]` · `BLOCKS[6]` · `GATEWAYS[6]`

**SENIORS**: `id, name, unit, block, age, urgency(critical|high|medium|low|none),
urgencyLabel, confidence(0–100), confidenceLimiter, trend30/trendAll(−3…+3),
trendLabel30/All, weeksInTrend, reason, evidence[{source,weight,detail,at}],
lastContact/lastContactHours, dataStale, agentCase{pathway,stage,stageIndex,stages[7],opened,
lastStep,outcome}, agentRequest{ask,rationale,options[]}, agentHistory[{at,actor,action,
outcome}], metrics[{name,unit,median,mad,current,series[28],worseDirection}],
declineIndex[90]`

**Conventions that bite:** `trend30` negative = declining = worse, but `declineIndex` rising
= worse — **opposite signs**. `series` and `declineIndex` run oldest→newest; `agentHistory`
runs newest first. `unit + block` is the dispatch address; Singapore needs no coordinates.

Evidence weights in use: Sensor 1.0 · Partner 1.0 · Visit 0.9 · Agent 0.8 · Family 0.6 ·
non-response 0.4.

**Known drift:** the demo metric names do not match any spec, and three are
*pathway-outcome* metrics (Replies to the agent, Meals accepted, Physio sessions logged)
that no scoring document defines. They must not silently enter a baseline z-score.
