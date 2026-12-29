# Gotong — Baseline, Scoring, and Sensor-Failure Design

**Written 27 December 2026. This file designs four things that did not exist before it.**

`memory/01-purpose-and-architecture.md` §6.4 and §6.6 name them as holes:

1. **No baseline algorithm.** "Two weeks learning her normal" had no stated method.
2. **No definition of a departure from baseline**, and no handling of confounders.
3. **No computation for the two risk axes.** Urgency and Confidence were defined in words only.
4. **No failure handling for the sensors themselves.** The sources say "a flat battery and a crisis look identical" about silence from *her*, and never address silence from *a node*.

Everything below is a **design proposal**, not a finding. Nothing here has been built, run, or tested against data, because **there is no data** — no pilot, no labels, not one node on a bench.

---

## How to read the markings

| Marking | Meaning |
|---|---|
| **[ESTIMATE]** | A number I chose. It is a judgement, not a measurement. Every threshold and weight in this file is one of these unless marked otherwise. |
| **[ASSUMED]** | Something I took to be true that I did not read in any source. |
| **[DESIGN]** | A decision this file makes that no earlier source constrains. |
| **[GAP]** | Still undecided, including after this file. |
| Plain text | Read from `report/FACTS.md`, `memory/01-purpose-and-architecture.md` or `memory/02-sensors-hardware-cost.md`. |

**The honest headline, which must travel with every number in this file:**

> There is no labelled data and no pilot. Every weight is a judgement made by one person reading the behaviour documents. The pilot's main job is not to prove the system works — it is to **replace these numbers with measured ones**. §13 says exactly which measurement replaces which number.

Per the project's standing principle (`00-DECISIONS.md` §4, *claim lower than you calculate*): wherever a threshold could be set tight or loose, it is set **loose**, because a false alarm costs a coordinator's trust and this system cannot afford to spend any before it has earned some.

---

## Contents

1. [The five constraints the algorithm has to obey](#1-the-five-constraints-the-algorithm-has-to-obey)
2. [What is actually measured](#2-what-is-actually-measured)
3. [The baseline](#3-the-baseline)
4. [Departure from baseline](#4-departure-from-baseline)
5. [Confounders: away, hospital, Chinese New Year](#5-confounders-away-hospital-chinese-new-year)
6. [Urgency](#6-urgency)
7. [Confidence](#7-confidence)
8. [The grid, and what each cell does](#8-the-grid-and-what-each-cell-does)
   - 8.2 [**Suspicion kind — what a score is *about***](#82-suspicion-kind--what-a-score-is-about)
9. [Sensor failure: silence from a node](#9-sensor-failure-silence-from-a-node)
10. [Worked example: nine months of Mdm Tan](#10-worked-example-nine-months-of-mdm-tan)
11. [Every parameter in one table](#11-every-parameter-in-one-table)
12. [What would make each part wrong](#12-what-would-make-each-part-wrong)
13. [What the pilot must measure](#13-what-the-pilot-must-measure)
14. [What I assumed, and what is still a gap](#14-what-i-assumed-and-what-is-still-a-gap)

---

## 1. The five constraints the algorithm has to obey

These are not mine. They come from the sources and they rule out most of the obvious approaches.

**1. The output must be a ranked list of reasons, not a number.** `01-purpose-and-architecture.md` §4.10: every case carries the ranked list of contributing signals, and the coordinator can disagree with it. This rules out anything whose output is only a score — no neural network, no gradient-boosted ensemble, no embedding. **A transparent additive model is not a compromise here. It is the only thing that satisfies the requirement.**

**2. One line per signal, or it does not belong.** If a contribution cannot be written as a sentence a care worker understands without training — *"she has left the flat 4 times a day for the last three weeks, against 6 before"* — it is removed. This is a hard filter applied to every feature in §2.

**3. Two axes, never one number.** Urgency and Confidence are computed by **separate functions over separate inputs** and are never multiplied together into a single rank. The decisive cell is high urgency with low confidence, and it buys verification, not dispatch.

**4. Signal value = reliability × likelihood of ever being generated.** A signal that is perfectly accurate and never arrives contributes nothing. This governs the weights in §6 directly: the weight on a signal is capped by how often it actually turns up.

**5. Silence never escalates alone.** Stated in the sources about her non-reply. §9 extends the same rule to a node, which is the main thing this file adds.

A sixth constraint follows from the first five rather than from a source:

**6. [DESIGN] Nothing in the pipeline may be unexplainable *backwards*.** Given a score, the system must be able to reconstruct the exact inputs, baseline values and weights that produced it, months later, from the append-only log. Every computed score is written to the log with its inputs, not just its result. Without that, the three-condition gate (§4.5 of the architecture) cannot be audited after the fact, and the consent model depends on being able to prove what the system saw.

---

## 2. What is actually measured

### 2.1 The honest limit of a door contact, stated first

A magnet on the door and a sensor on the frame reports one thing: **the door's state changed.** It does not report:

- **who** moved it — her, a visitor, a delivery, the wind;
- **which direction** anyone went;
- whether she is in the flat at all.

Any feature below that talks about "going out" is an **inference from a pattern of state changes**, not an observation. This matters enough to put in the interface: the dashboard says *"door opened 4 times"*, never *"she went out twice"*, unless the outing-pairing rule in §2.3 fired, and then it says so.

### 2.2 The channels, and what each is worth

Ordered by the signal-value principle (reliability × likelihood of being generated). The ranking is inherited from the architecture file §4.11, with the hardware channels placed by me **[ASSUMED]**.

| # | Channel | Source | Reliability | Likelihood of arriving | Net value |
|---|---|---|---|---|---|
| 1 | Attendance at the centre drops | Operator's own records | High | Certain — already recorded | **Highest** |
| 2 | Front-door activity | Node A | High (as a state-change count) | Certain while the node lives | **High** |
| 3 | Toilet-door activity | Node B | High | Certain while the node lives | **High** |
| 4 | Unanswered check-in call | Operator's own records | Medium | Certain — already recorded | **High** |
| 5 | Befriender or staff visit note | Operator's records | High when it exists | Only where she is enrolled in befriending | Medium |
| 6 | Say/do contradiction | **Derived**, not sensed | High | Only when she replies at all | Medium — and see §6.5 |
| 7 | Flat temperature and humidity | Node A (AHT20) | High for the blunt thresholds it is used at | Certain while the node lives | Medium |
| 8 | Her WhatsApp replies | Tier 1 contact | Low on content, high on *existence* | Within contact budget | Low–medium |
| 9 | Presence with no movement | Node C, where fitted | Medium | Only in homes with an established concern | Situational |
| 10 | Administrative signals — arrears, pest complaints, utilities | Town council, partners | Medium | **Needs policy; mostly unavailable** | Low in practice |
| 11 | Neighbour report | — | Would be high | **Near zero — nobody installs an app to report a neighbour** | **Lowest** |

**[DESIGN] Build every channel as an adapter with the same output shape** — `(senior_id, channel_id, timestamp, feature, value, source_reliability)`. The old deck brief's adapter principle, recorded as worth re-adopting in `01-purpose-and-architecture.md` §7, is re-adopted here deliberately. The consequence that matters: channel 10 being unobtainable is a **missing adapter**, not a redesign, and the scoring code does not change when it arrives.

### 2.3 The daily feature vector

**[DESIGN]** One row per senior per local calendar day, built at 03:00 the following morning (chosen so a late-night event lands in the right day and so the scoring batch does not run while anybody is likely to act on it).

| Feature | Definition | Direction that matters | Why this one |
|---|---|---|---|
| `door_events` | Count of front-door state changes, 00:00–23:59 | **Down** | The clearest sign of engaging with the world outside the flat |
| `outings` | Count of front-door event pairs separated by 20 minutes to 12 hours **[ESTIMATE]** | **Down** | A crude "she left and came back". Honest about being an inference |
| `first_event_time` | Time of the first door or toilet event after 04:00 | **Later** | Getting up later is one of the earliest and cheapest signs |
| `last_event_time` | Time of the last event before 04:00 next day | Either | Pairs with `first_event_time` to give an active window |
| `active_window_h` | `last_event_time − first_event_time` | **Down** | A shrinking day |
| `longest_gap_h` | Longest stretch with no event of any kind between 07:00 and 22:00 | **Up** | A long daytime gap is the shape of someone not moving |
| `toilet_events` | Count of toilet-door state changes | **Down** | Near-involuntary, near-daily. The most regular thing in the flat |
| `night_toilet_events` | Toilet events 00:00–06:00 | **Up or down** | A rise suggests infection, a fall suggests not getting up at all |
| `max_temp_c` | Highest AHT20 reading | **Up** | Threshold at 32–35 °C, per the sensor spec |
| `max_rh_pct` | Highest humidity reading | **Up** | Threshold at 70–80 %RH |
| `hours_over_temp` | Hours at or above 32 °C | **Up** | A spike is weather; a day at 34 °C is a problem |
| `humidity_spikes` | Count of ≥8 %RH rises within one hour **[ESTIMATE]** | **Down** | A proxy for cooking and showering — ordinary life leaves a humidity trace. **See the caveat below** |
| `attendance` | Attended / did not attend / not scheduled | **Down** | Channel 1. The best signal available |
| `contact_outcome` | Answered / unanswered / refused / disclosed / unparseable | — | Feeds Confidence and the reply classifier, not Urgency directly |
| `node_state` per node | LIVE / LATE / SILENT / … (§9.3) | — | **Feeds Confidence only. Never Urgency** |

**The caveat on `humidity_spikes`, flagged because it is the weakest thing in the table:** it is an [ASSUMED] inference with no source behind it. A spike could be weather, a neighbour's cooking through a shared corridor, or rain. It is included because it is free — the AHT20 is already in Node A — and excluded from Urgency entirely; it may only contribute to Confidence as weak corroboration. **If the pilot cannot show it tracks cooking and showering, delete it and delete every claim that depends on it** — the discipline recorded in `02-sensors-hardware-cost.md` §9 about the ambient light sensor.

### 2.4 What is deliberately not a feature

- **Any rate faster than a day.** There is no feature with an hourly or minute-level definition, except inside `longest_gap_h`. The nodes send two summary packets a day (§9.2), so sub-daily resolution does not exist, and the thing being detected is a slide over weeks.
- **Anything about her health.** No vitals, no sleep. `00-DECISIONS.md` §1: vitals do not change an outreach decision.
- **Any aggregate of her replies' sentiment.** "I'm fine" is data, not a conclusion, and a reassuring self-report can never close a case. Reply content goes to a human; it does not move the score down.

---

## 3. The baseline

### 3.1 The statistic: median and MAD, never mean and standard deviation

For each feature, her baseline is two numbers:

- **`med`** — the **median** over the baseline window. *One line for a care worker: half her days are above this, half below.*
- **`mad`** — the **median absolute deviation**: the median of `|value − med|`. *One line: how much a typical day differs from her typical day.*

**Why not the mean and standard deviation.** One week in hospital, with fourteen days of zeroes either side of it, will drag a mean down and inflate a standard deviation so badly that nothing afterwards looks unusual. The median does not move and the MAD barely does. **For a population whose data will contain hospital stays, holidays and trips to a daughter's, a robust statistic is not a refinement — it is the only one that works.**

**Why this answers "a person whose behaviour is irregular."** The MAD *is* the answer. A woman who leaves the flat 1, 9, 2, 7, 3 times on successive days has a large MAD, so the system automatically demands a larger change before it reacts to her. A woman who leaves exactly twice every day has a tiny MAD and a small change is meaningful. **The sensitivity is set by her own irregularity, per feature, with no extra machinery.** A regular person is watched more closely than an irregular one, which is correct — there is more to see.

**The floor on MAD.** A perfectly regular feature gives `mad = 0` and division by zero. **[ESTIMATE]** Each feature carries a floor: `mad_eff = max(mad, mad_floor)`, with `mad_floor` set at roughly 15% of the feature's typical median — `door_events` 1.0, `toilet_events` 1.0, `longest_gap_h` 0.5, `first_event_time` 20 min, `outings` 0.5. Without the floor, one missed toilet trip in an unnaturally regular week reads as infinite deviation.

**Time-of-day features** are handled in minutes past midnight, with the day boundary at 04:00 **[ESTIMATE]** so that a 01:30 toilet trip belongs to the night before.

### 3.2 Two weeks is not enough, and here is what to do about it

**It is not enough, and the system must say so rather than pretend.** With 14 days:

- the **median** of a daily count is usable — it is roughly right from about 10 observations;
- the **MAD** is not. With 14 samples the MAD of a noisy count has an uncertainty of order ±30–40% **[ESTIMATE, from the general behaviour of robust scale estimators rather than from any calculation done here]**. Every deviation score computed from it inherits that error;
- **no weekly structure is visible at all.** Fourteen days gives four weekend-days. Her Tuesday group, her Sunday with her son, the week she collects her pension — none of these are separable from noise.

**[DESIGN] The three-stage baseline.** The fix is not to extend the silent period — a coordinator will not accept eight weeks of nothing, and the senior is at risk during it. The fix is to **let the baseline's immaturity suppress Confidence rather than suppress the system.**

| Stage | Window | What is scored | Confidence cap |
|---|---|---|---|
| **Provisional** | Days 1–14 | **Absolute rules only** (§3.4). No deviation scoring at all. | **35** |
| **Maturing** | Days 15–56 | Deviation scoring, with the cohort-shrunk MAD of §3.3 | **60** |
| **Mature** | Day 57 onward | Full scoring, her own MAD, day-type split enabled | **100** (no cap) |

This is the hinge between problem 1 and problem 3 in this file: **a thin baseline is not a reason to stay silent, it is a reason to be openly unsure.** A case raised on day 20 reaches the coordinator with Confidence capped at 60 and the words *"baseline still maturing — 20 days of 56"* on the card. That is an honest statement of what the system knows, and it lands in the verification column of the grid rather than the dispatch column, which is exactly where it belongs.

### 3.3 What to do in the meantime: borrow from the cohort, then give it back

**[DESIGN]** During the Maturing stage, her MAD is a blend of her own and the cohort's:

```
mad_blended = w * mad_her + (1 - w) * mad_cohort
w = n_valid_days / (n_valid_days + K),   K = 28          [ESTIMATE]
```

At 14 days `w = 0.33` — mostly the cohort. At 56 days `w = 0.67`. At 112 days `w = 0.80` and her own data dominates. **One line for a care worker: until we know how variable she is, we assume she is about as variable as everyone else at the centre, and we lean on that less every week.**

The **median is not blended.** Her median is hers from day one — that is the whole point of a personal baseline, and the sources are explicit that a senior who leaves the flat twice a week is not compared against one who leaves daily. Only the *spread* is borrowed, because spread is what 14 days cannot estimate.

`mad_cohort` is the median of `mad_her` across all mature-baseline seniors at the same centre. **Before the first 30 mature baselines exist [ESTIMATE], there is no cohort**, so a new deployment runs its first two months on absolute rules only and says so. That is a real cold-start cost and it should be stated to the first operator rather than discovered by them.

### 3.4 Absolute rules, which need no baseline at all

**[DESIGN]** These fire from day one, during enrolment, during a baseline period, and during a declared absence. They do not reference a median.

| Rule | Threshold | Why it needs no baseline |
|---|---|---|
| Flat at or above **35 °C** for 2+ hours | Hard | A health risk in itself, whoever she is |
| Flat at or above **32 °C** for 8+ hours on 3 consecutive days | Hard | Sustained heat, not a hot afternoon |
| Humidity at or above **80 %RH** for 3+ consecutive days | Hard | Persistent damp. Often means something else failed |
| **No toilet event for 24 hours** while Node B is LIVE and no absence is declared | Hard | No baseline can make this normal |
| **Front door reads OPEN continuously for 12 hours** | Hard | Implausible in an occupied Singapore flat. Usually an install fault — routes to §9, not to a care case |
| **Disclosure of something serious** in a reply | Hard | Straight to a named human, skipping every tier and timer |
| Node C: presence with **no movement for 6 hours** in a room, where fitted | Hard | The one thing Node C exists for |

Thresholds for temperature and humidity are read from the sensor spec (32–35 °C, 70–80 %RH); the durations attached to them are **[ESTIMATE]**. The 24-hour toilet figure is **[ESTIMATE]** and is the single most consequential number in this table — too short and it fires on every declared-absence failure, too long and it is useless.

### 3.5 Keeping the baseline from absorbing the decline

**This is the part that makes or breaks the whole thing, and a naive implementation gets it exactly wrong.**

A rolling baseline updated every day will, over nine months, quietly follow her down. Month 9's three door openings a day look perfectly normal against a baseline computed from months 7 and 8. **The system would watch the entire decline and never once register a deviation** — which is precisely the invisible-edge property the project exists to defeat (`01-purpose-and-architecture.md` §2.4). A rolling average is a machine for making a gradual decline invisible.

**[DESIGN] Three guards, all of them necessary:**

**Guard 1 — the anchor baseline.** Alongside the rolling 56-day baseline, keep a frozen **anchor**: the median of each feature over her **first 56 valid days**, never updated. Every day, compute the **drift ratio**:

```
drift = med_rolling_56 / med_anchor        (for down-direction features)
```

A sustained drift triggers on its own, with no daily spike required:

- `drift <= 0.80` held for **28 days** → **moderate drift flag** **[ESTIMATE]**
- `drift <= 0.60` held for **28 days** → **strong drift flag** **[ESTIMATE]**

**This is the mechanism that catches a slide with no edge.** Day-to-day scoring never fires on a 3%-a-month decline; the anchor comparison does, because it is measuring against who she was, not who she was last month.

**Guard 2 — freeze on open case.** While a case is open, **the rolling baseline stops updating.** Otherwise the deterioration that opened the case becomes the new normal while the coordinator is still working it, and the case self-closes by arithmetic.

**Guard 3 — exclude flagged days from the rolling window.** Days inside a declared absence, days with a SILENT node on the relevant channel, and days inside an open case are marked `excluded` and contribute to neither median nor MAD. They are kept in the log — nothing is deleted — but they do not define normal. A valid-day count under **10 in the last 21 days [ESTIMATE]** puts the baseline into **STALE** state, which caps Confidence at 50 and shows on the card.

**Anchor re-set is a human act, not an automatic one.** An anchor becomes wrong after a real, permanent change — she moves flat, she has a stroke and genuinely cannot do what she did, she recovers after a hip replacement. **[DESIGN]** The anchor may be re-set **only by a named coordinator, with a reason, written to the append-only log.** No timer resets it. If the software could re-anchor itself, it could erase its own evidence of decline, and the audit trail the consent model depends on would be worthless.

### 3.6 When each mechanism can first fire

**[DESIGN]** Worth stating plainly, because it is a real limitation and a coordinator will notice it:

| Mechanism | Earliest it works | Why |
|---|---|---|
| Absolute rules (§3.4) | **Day 1** | No baseline needed |
| Node liveness (§9) | **Day 1** | Needs only the heartbeat schedule |
| Daily deviation scoring | **Day 15** | Needs a median and a blended MAD |
| Day-of-week split | **Day 57** | Needs 8 samples per day type |
| **Anchor drift (§3.5)** | **≈ Day 85** | 56 days to freeze the anchor, then 28 days of sustained drift |

**So the mechanism that catches a slow decline takes about three months to arm.** There is no way around this with a personal baseline — you cannot detect drift from a baseline you do not yet have. What can be done, and should be in the first operator conversation: **the operator's own historical records can seed the anchor.** Attendance history goes back years. A senior whose attendance has already halved over eighteen months arrives with an anchor on day one for channel 1, even though her sensor anchor takes three months. **[ASSUMED]** that operators hold attendance history in a usable form — that is a question for the pilot, not a fact.

---

## 4. Departure from baseline

### 4.1 The deviation score

For a down-direction feature on day *d*:

```
z = (value_d - med) / (1.4826 * mad_eff)
```

The 1.4826 makes the MAD comparable to a standard deviation for a well-behaved distribution, so `z` reads on the familiar scale. *One line for a care worker: how many typical days' worth of difference today is from her typical day.*

**Each feature is scored in one direction only**, listed in §2.3, except `night_toilet_events`, which is scored in both. A woman who suddenly goes out *more* is not a case. This halves the false-alarm surface for free.

### 4.2 A single day never scores. Persistence is required.

**This is the answer to "an ordinary quiet Tuesday."** One quiet day is not a signal, however extreme. The ladder:

| Severity | Daily route | Drift route (§3.5) | `severity` value |
|---|---|---|---|
| **None** | — | — | 0 |
| **Mild** | `z ≤ −1.5` on **3 of the last 7 days** | `drift ≤ 0.85` held 28 days | 0.35 |
| **Moderate** | `z ≤ −2.0` on **4 of the last 7 days** | `drift ≤ 0.80` held 28 days | 0.70 |
| **Severe** | `z ≤ −3.0` on **5 of the last 7 days** | `drift ≤ 0.60` held 28 days | 1.00 |

All thresholds **[ESTIMATE]**. A channel takes the **higher** of its daily and drift severities — the two routes catch different shapes and a channel should not be punished for its decline being gradual.

**Why two routes.** The daily route catches a step change: she was fine on Monday and has not moved since Wednesday. The drift route catches the thing the project exists for: nine months in which no day looked different from the one before. **A system with only the daily route would have missed Mdm Tan entirely for eight of her nine months.**

**Velocity.** *"How bad, how fast"* needs the second half. **[DESIGN]** A single **velocity bonus of +10 urgency points** applies once per case when **any** channel went from `severity 0` to `severity ≥ 0.70` within 7 days. A cliff is more urgent than a slope of the same depth, because a cliff has a cause that is still happening.

### 4.3 The cohort control — the cheapest confounder defence there is

**[DESIGN] This is the single most useful thing in §4 and it costs almost nothing.**

Every day, compute the **cohort median deviation** for each feature: the median `z` across all enrolled seniors at the same centre with a mature baseline and no declared absence. Then:

```
z_adjusted = z_her - z_cohort
```

Scoring uses `z_adjusted`, always.

**What this buys.** If the whole centre's door openings dropped on the same day, it was not her. A public holiday, a thunderstorm, a haze day, a lift breakdown in a block, a week when the centre was shut — **all of them vanish automatically**, with no calendar to maintain and no list of festivals to keep up to date. The system does not need to know what Chinese New Year is. It needs to know that sixty-two of ninety-four seniors were quieter that day.

**And it is explainable in one line**, which is the test everything here has to pass: *"62 of 94 seniors at this centre were also quieter on 17–21 February."* That sentence appears on the case card next to the suppressed signal. A coordinator reads it and immediately agrees.

**Its limits, stated:**
- It needs **at least 30 mature baselines at that centre [ESTIMATE]** to be stable. Below that, fall back to a maintained holiday calendar (Chinese New Year, Hari Raya Puasa and Haji, Deepavali, Christmas, National Day) and a blunt rule: **during a listed festival window and the two days either side, every severity is reduced by one step.** The calendar is the fallback, not the primary mechanism, because calendars rot and cohorts do not.
- It **cannot** catch a confounder that affects only her — her own hospital stay, her own week at her daughter's. Those need §5.
- It **over-corrects** if a whole block genuinely has a problem — a building-wide power or water failure. **[DESIGN]** Guard: if the cohort deviation itself is extreme (cohort median `z ≤ −2.5` **[ESTIMATE]**), do not suppress — raise **one block-level or centre-level incident** instead of suppressing eighty individual signals. A correlated failure is still a failure.

---

## 5. Confounders: away, hospital, Chinese New Year

Chinese New Year is handled by §4.3 and needs nothing further. The two that remain are the ones where **she, specifically, is not in the flat.**

### 5.1 The absence register

**[DESIGN]** Every senior carries a status, and scoring behaves differently in each:

| Status | How it is set | Effect on scoring |
|---|---|---|
| **AT_HOME** | Default | Full scoring |
| **AWAY_DECLARED** | Family app, centre record, or her own reply | **All deviation scoring suspended.** Absolute rules suspended except environment (a flat can still overheat while empty, and a damp flat she returns to is still a problem). **Node liveness monitoring continues** |
| **IN_HOSPITAL** | Centre record, family app, her reply | As AWAY_DECLARED, plus: a **discharge follow-up** is scheduled for the expected return date |
| **IN_RESPITE** | Centre record | As AWAY_DECLARED |
| **POSSIBLY_AWAY** | **Inferred** by §5.2 | Deviation scoring suspended; a **single low-cost check** is raised (§5.3) |
| **UNKNOWN** | A declared absence has run past its end date with no return pattern | **This is a case, not a suspension.** Verification column of the grid |

**The family app gets an "Away" button**, and it is the highest-value control on it. **[DESIGN]** The daughter marks dates; the system confirms back to her in one line and writes it to the log. It costs the family five seconds and removes the most common false alarm in the entire system. **[ASSUMED]** that families will use it — that is a pilot question, and if they do not, §5.2 is all that is left.

### 5.2 Inferring an undeclared absence

**[DESIGN]** The signature of a flat with nobody in it is **coherent, simultaneous, total silence across every in-flat channel, beginning at a door event.** The signature of a decline is **partial and uneven** — fewer outings but still some, fewer toilet trips but not none, a later start but a start.

Classify `POSSIBLY_AWAY` when **all** of the following hold:

1. A front-door event occurred, and
2. **every** in-flat activity channel fell to **exactly zero** within the following 2 hours **[ESTIMATE]**, and
3. it has stayed at zero for **at least 36 hours [ESTIMATE]**, and
4. all relevant nodes are **LIVE** (§9) — if a node is silent, this is a node problem, not an absence, and
5. `humidity_spikes` is zero over the period — nobody is cooking or showering, and
6. the front door's last state change left it **closed**.

**Why "exactly zero" and not "very low".** Partial activity means somebody is in there. **A person declining still uses the toilet; an empty flat does not.** The discrimination is between *zero* and *not zero*, and that is the only clean line available. It is also why condition 4 matters so much: a dead Node B produces exactly the same zero, and §9 is what tells the two apart.

**What happens then:** this is **not** treated as reassurance and **not** treated as an alarm. It opens a `POSSIBLY_AWAY` status, suspends deviation scoring, and raises **one** check.

### 5.3 The cheapest possible check, and why it comes first

**[DESIGN]** Within the contact budget — 48-hour minimum gap, maximum three per ten days — a single Tier 1 message:

> *"Hello Mdm Tan, this is [Centre]. Just checking in — are you away at the moment? No need to reply if you'd rather not."*

Three things about that wording, each deliberate:

- It **asks about absence, not about trouble.** A woman visiting her daughter is not being accused of anything, and the message does not imply anyone is worried.
- It **gives permission not to reply**, because a non-reply must stay cheap. Silence from her never escalates alone, and a message that makes silence expensive breaks that rule.
- It is **one word in, one word out.** "At my daughter's" closes the whole thing.

**The order of verification, cheapest first, is a rule and not a preference:**

| Step | Verification action | Cost |
|---|---|---|
| **1** | **Check the node heartbeats** — instant, free, and resolves the most common cause | Nothing |
| **2** | **Check the operator's own records** — a planned admission, a respite booking, a cancelled appointment | Nothing — already written down |
| **3** | **Check the cohort** — is everyone quiet? | Nothing |
| **4** | **Ask her** (the message above) — one WhatsApp, within the contact budget | Seconds |
| **5** | **Ask the family through the app** — *"is she with you this week?"* | Seconds |
| **6** | **A staff phone call** | Minutes |
| **7** | **Ask a befriender already going to that block** | A diversion |
| **8a** | **Ask the neighbour responder to knock** — where one exists and both she and they agreed | A knock |
| **8b** | **A staff doorstep visit** | An hour and a journey |
| **9** | **Emergency services, by a named human's decision** | The last resort, and never automatic |

**Nothing jumps the queue except a disclosure or an absolute rule.** The ladder exists because the high-urgency/low-confidence cell must buy *verification*, and verification only counts as cheap if it starts cheap.

**Steps 8a and 8b are deliberately separated, and the separation is load-bearing.** They look like the same step — somebody goes to the door — and they are not. One of them sends a neighbour who may be seventy-eight years old and may not be able to lift anyone. **Which kinds of case may use 8a, and which may not, is settled in §8.2 by the suspicion kind, not by a coordinator's judgement in the moment.**

### 5.4 Coming back

**[DESIGN]** On return from any declared or inferred absence, the first **3 days [ESTIMATE]** are marked `excluded` and are not scored. Re-entry is noisy — unpacking, shopping, catching up, sleeping it off — and it generates exactly the kind of one-off spike §4.2 exists to ignore.

**But the return itself is checked.** A declared absence that ends with **no activity resuming within 24 hours of the stated return date [ESTIMATE]** moves her to `UNKNOWN`, and `UNKNOWN` is a case. The most dangerous moment in the whole absence mechanism is the one where the system has been told to stop watching and nobody told it to start again.

---

## 6. Urgency

### 6.1 How it is computed

**[DESIGN]** Urgency is a capped sum of per-channel contributions. Nothing more sophisticated than that, deliberately.

```
for each channel c:
    severity_c = max(daily_severity(c), drift_severity(c))      # 0, 0.35, 0.70, 1.00
    if channel_blind(c):                                        # §9
        contribution_c = last_valid_contribution_c              # frozen, not zeroed
        mark c as "frozen — no data"
    else:
        contribution_c = cap_c * severity_c

urgency = min(100, sum(contribution_c) + velocity_bonus)
urgency = 100 if any hard_override fired                        # §3.4
```

### 6.2 The weights

Each channel's `cap_c` is the most urgency it can contribute on its own. **Every one is [ESTIMATE].** They are set by the signal-value principle: reliability × the chance the signal ever arrives.

| Channel | `cap_c` | The one line that appears on the card |
|---|---|---|
| Toilet-door activity | **22** | *"She is using the toilet 3 times a day, against 7 before."* |
| Front-door activity | **20** | *"She has left the flat 3 times a day for 3 weeks, against 6 before."* |
| Attendance at the centre | **20** | *"She has missed 4 of the last 4 Tuesday groups."* |
| Node C presence, no movement | **20** | *"Somebody is in the bedroom and has not moved for 6 hours."* |
| Befriender or staff note of concern | **15** | *"Befriender note, 14 Mar: 'did not come to the door, meal from yesterday still outside'."* |
| Environment — heat or damp | **15** | *"The flat has been above 32 °C for 8 hours a day, 3 days running."* |
| Longest daytime gap | **12** | *"Her longest quiet stretch is 7.5 hours, against 3.5 before."* |
| Say/do contradiction | **12** | *"She said she was fine on 2 Feb; attendance and door activity both fell further afterwards."* |
| Unanswered check-in calls | **10** | *"Two check-in calls unanswered in 10 days."* |
| Active window shrinking / later start | **8** | *"Her day now starts at 09:40, against 07:10 before."* |
| Administrative signal (arrears, pest, utilities) | **8** | *"Town council pest complaint logged for this unit, 8 Mar."* |
| **Velocity bonus** | **+10** | *"This changed in a week, not over months."* |

**Why toilet outranks front door.** Regularity. Toilet use is near-involuntary and near-daily, so a break in it is a sharper event than a break in door use, which is already erratic. That is the same reasoning that moved Node B off the fridge, applied to the weights.

**Why attendance is as high as the sensors despite being free.** Because the signal-value principle says so. It is high-reliability and it arrives with certainty, already recorded, for everyone. **The best signals are boring and free.**

**Why the caps sum to 162 rather than 100.** So that no single channel can reach high urgency alone. To cross 60 — the high-urgency line — takes at least three channels at moderate, or two at severe. **The weights themselves enforce the independence requirement**, rather than leaving it to a separate rule.

**Why the neighbour report is not in the table at all.** Its value is near zero on the second factor. Giving it a weight would imply it will arrive. It will not.

### 6.3 Hard overrides

A fired absolute rule (§3.4) sets urgency to **100** and bypasses the arithmetic entirely. There are seven of them, they are listed in §3.4, and **a disclosure of something serious is the only one that also bypasses Confidence** — it goes straight to a named human, skipping every tier and every timer, regardless of what the system thinks it knows.

### 6.4 What Urgency never includes

- **Node health.** A dead node does not make her situation worse. §9.
- **Her reassurance.** "I'm fine" does not reduce urgency. It cannot close a case and it does not move the score down. It is logged, and it may raise the say/do contradiction later.
- **Absence of a signal that was never going to arrive.** No neighbour report is not evidence of anything.

### 6.5 The say/do contradiction, and the constraint attached to it

It is the most valuable thing the system computes, and it carries a design constraint the sources are explicit about: **it goes to a human and never back to her.** The system must never confront her with the discrepancy. **[DESIGN]** Enforced in code, not in guidance: the contradiction signal is flagged `coordinator_only`, and the Tier 1 message templates have no access to it. A template that could render it would eventually render it.

**Definition [DESIGN]:** fires when she states she is fine or declines help, and within the following 21 days **[ESTIMATE]** at least one non-verbal channel's severity *increases*. The asymmetry the sources name is the whole mechanism: *she can say anything, but she cannot make herself appear at the Tuesday group.*

---

## 7. Confidence

### 7.1 What it is, and what it is not

Confidence is **how much the system trusts its own reading of the situation** — not how likely she is to be in trouble. Those are different questions and merging them is the error the two-axis model exists to prevent.

**[DESIGN]** Five components, weighted, then capped:

```
base = 100 * ( 0.20 * coverage
             + 0.35 * corroboration
             + 0.15 * reliability
             + 0.15 * recency
             + 0.15 * consistency )

confidence = min(base, cap_baseline, cap_liveness, cap_stale, cap_single_family)
```

| Component | Weight | How it is computed | One line for the card |
|---|---|---|---|
| **Coverage** | 0.20 | Fraction of her expected channels that reported in the last 48h | *"4 of 5 channels reporting."* |
| **Corroboration** | 0.35 | Count of **independent signal families** contributing: 1 → 0.20, 2 → 0.55, 3 → 0.85, 4+ → 1.00 | *"Three independent kinds of evidence."* |
| **Reliability** | 0.15 | Contribution-weighted mean of source reliability: high 1.0, medium 0.6, low 0.3 | *"Mostly from her own centre's records and the door sensors."* |
| **Recency** | 0.15 | Contribution-weighted `exp(−age_days / 10)` **[ESTIMATE]** | *"Newest evidence is 2 days old."* |
| **Consistency** | 0.15 | All channels agree 1.0; one contradicts 0.6; channels split 0.3 | *"Her reply disagrees with the records."* |

**Recency is weighted low on purpose.** A befriender's note from three weeks ago is not stale in this domain — the thing being measured moves over months. A 10-day half-life means a 30-day-old note still carries 5% of its weight, which is right for an observation about a slow decline and wrong for an alarm. **If the pilot shows the system is over-trusting old notes, this is the first parameter to tighten.**

### 7.2 Independent signal families — closing a named gap

`01-purpose-and-architecture.md` §6.4 records that *"the taxonomy of signal types is not written down anywhere"*, while condition 2 of the climb-past-a-no gate depends on it. **[DESIGN] Here it is. Six families. Two signals are independent if and only if they come from different families.**

| Family | Contains | Why it is its own family |
|---|---|---|
| **A — In-flat sensing** | Node A door, Node B door, temperature, humidity, Node C | **One gateway, one radio link, one install visit, one failure mode.** All of it goes blind together. Two door sensors are *not* two signals |
| **B — Service and attendance records** | Attendance, check-in call outcomes, meal delivery, appointment attendance | Generated by the operator's own operations, independent of any hardware |
| **C — Human observation** | Befriender notes, staff visit notes, cleaner notes | A person's eyes. Independent of both the above |
| **D — Her own words** | WhatsApp replies, including refusals, incoherence and disclosure | Comes from her, and she is the one party who can choose what it says |
| **E — Administrative and third-party** | Arrears, pest complaints, utility status, town council records | Independent institutions. Mostly unavailable today |
| **F — Family** | App reports, family-initiated contact | Independent observers with their own motives |

**The consequence that matters, and it is the reason the taxonomy had to be written down:** *"two weeks of the same door sensor saying the same thing is one signal, not two"* — and so is the toilet sensor saying it too. **Both doors are family A.** A case built entirely on sensors can never satisfy condition 2 of the gate, no matter how many sensors there are. That is correct, and it should be uncomfortable: **the hardware alone cannot authorise climbing past a refusal.** It needs the records, or a human, or her.

### 7.3 The caps

Caps bind absolutely; they are not averaged in. **All [ESTIMATE].**

| Cap | Value | When |
|---|---|---|
| `cap_baseline` | **35** | Provisional baseline (days 1–14) |
| `cap_baseline` | **60** | Maturing baseline (days 15–56) |
| `cap_liveness` | **60** | Any contributing channel has a LATE, SILENT or UNRELIABLE node |
| `cap_stale` | **50** | Fewer than 10 valid days in the last 21 |
| `cap_single_family` | **55** | Only **one** independent signal family is contributing |

`cap_single_family` is the one that earns its place: it writes constraint 5 — **silence never escalates alone** — directly into the Confidence axis, so that a sensor-only case *cannot* reach the dispatch column of the grid however bad it looks. It will reach the verification column instead, which is where it belongs.

---

## 8. The grid, and what each cell does

**[DESIGN]** Urgency: low `<30`, moderate `30–59`, high `≥60`. Confidence: low `<50`, medium `50–74`, high `≥75`. All **[ESTIMATE]**.

| | **Confidence low (<50)** | **Confidence medium (50–74)** | **Confidence high (≥75)** |
|---|---|---|---|
| **Urgency high (≥60)** | **VERIFY — priority.** Node check, records check, staff phone call, befriender already in the block, doorstep. **Never a dispatch.** Shown at the top of the queue, in the verification colour, not the alarm colour | **VERIFY, then act.** Cheap checks run automatically; if any confirms, this becomes the cell to its right within hours | **ACT.** Tier 1 if not yet spent; otherwise the Tier 2 gate, and Tier 3 with the three-condition gate and a coordinator's sign-off |
| **Urgency moderate (30–59)** | **RESOLVE THE UNCERTAINTY.** Usually a node fault or a thin baseline. Fix the instrumentation, do not contact anybody yet | **ASK HER.** Tier 1, within the contact budget. Match before you ask | **ASK HER, and prepare the match.** Eligibility and availability checked before the message goes out |
| **Urgency low (<30)** | **WATCH.** No contact. Often a brand-new enrolment | **WATCH.** On the coordinator's list, no action | **WATCH, and note it.** A confident "probably nothing" — the cheapest cell in the grid and the one a single number would confuse with the top-left |

**The two cells that justify two axes:** top-left and bottom-right can produce the *same* single number. A shaky "she might be dying" and a confident "probably nothing" are opposite situations calling for opposite responses. **Collapsing the axes makes them indistinguishable, which is why the project committed to two.**

### 8.1 The numbers the gates were missing

`01-purpose-and-architecture.md` §6.4: *"Every source says 'a set number of days.' No source gives the number."* **[DESIGN], all [ESTIMATE]:**

| Gate | Proposed | Reasoning |
|---|---|---|
| Tier 2 (family and nearest neighbour), condition "the trend worsens" | **Deterioration sustained 14 days**, and severity increased at least one step during them | Two weeks is long enough that it is not a quiet fortnight and short enough that a coordinator has not already acted |
| **Climbing past a "no"**, condition 1 | **Deterioration sustained 28 days** | Deliberately double the Tier 2 figure. After a no, the bar goes **up** |
| Climbing past a "no", condition 2 | **Two different signal families** (§7.2) | Closes the gap §6.4 names |
| Climbing past a "no", condition 3 | A named coordinator's sign-off, written to the log | Unchanged, from the sources |
| Tier 3 (organisations) | Deterioration continued **14 days past Tier 2**, plus the one-click referral release | The sources do not say whether Tier 3 has its own sign-off beyond the release. **[DESIGN]** It does not — the one click is the gate, because a gate that takes a form becomes a backlog |

**And the thresholds she was told at enrolment must be these exact numbers.** *Nothing happens that she was not warned about* is not satisfied by "if things get worse." It is satisfied by *"if you haven't been out much for about a month, and something else we can see also changes, and a person at the centre agrees, we will ring your daughter."* **[GAP]** How that sentence is actually said, in four languages, to a person who may not want to hear it, is the enrolment-script problem, and it is not solved here.

### 8.2 Suspicion kind — what a score is *about*

**[DESIGN] This closes a hole the data model found (`02-data-model.md`, ambiguity 22) and it is a taxonomy problem, not a schema one.**

`04-operational-procedures.md` §4.6 states an absolute rule: **the system never asks a neighbour responder to knock on a case where the suspicion is a fall or a collapse.** An elderly neighbour first on scene at a medical emergency is two casualties instead of one.

**As designed so far, that rule could not be enforced.** A scoring run carried urgency, confidence and a recommended action, and **none of the three distinguishes *"she has not been out in six days"* from *"we think she is on the floor right now."*** Both arrive as high urgency with a `verify` action. There was no field to key on, so the rule survived only as a condition in application code — which is precisely where the operations document says a constraint must not live, because code paths get refactored and a boundary does not.

So the scoring output gains a third thing alongside urgency and confidence: **what the score is about.**

#### 8.2.1 The eight kinds

Small, enumerated, and derived from the six signal families (§7.2) and eight node states (§9.3) that already exist. One per scoring run.

| # | `suspicion_kind` | What it means | What sets it |
|---|---|---|---|
| 1 | **`gradual_decline`** | The nine-month shape. Multi-channel, slow, no edge | Drift route (§3.5), families A + B + C |
| 2 | **`activity_cessation`** | **Abrupt, total, nodes alive.** Everything stopped at once and the hardware is healthy | Family A, all channels at zero, all nodes LIVE, no declared absence |
| 3 | **`acute_event_suspected`** | Positive indication of a **medical emergency in progress** | Families C, D, F — a human saying so, or **her own disclosure**. Node C stillness where fitted, with the caveat in §8.2.2 |
| 4 | **`environmental_hazard`** | The **flat** is dangerous. **Makes no claim about her state at all** | AHT20 absolute rules (§3.4) |
| 5 | **`disengagement`** | She is **moving at home but has stopped coming out or answering** | Family B, with family A normal |
| 6 | **`self_disclosed_need`** | **She told us something.** The knee-and-stairs case — a refusal containing the need | Family D |
| 7 | **`instrumentation_fault`** | **Not about her.** A node, a gateway, an install | §9 node states only |
| 8 | **`indeterminate`** | A signal we cannot type. **The default, and it is not a failure state** | Fallback |

**Precedence, when several apply: the most restrictive kind wins.** `acute_event_suspected` → `activity_cessation` → `environmental_hazard` → `gradual_decline` → `disengagement` → `self_disclosed_need` → `indeterminate`. A case that is both a hot flat and a possible collapse is treated as a possible collapse. Other applicable kinds are listed as secondary and shown on the card, but **they do not widen what is permitted.** `instrumentation_fault` sits outside the order: it applies only when node health is the *sole* driver, and when it applies **no care case is opened at all.**

#### 8.2.2 Which kinds the sensors can actually produce — the honest part

**Nothing in the current hardware can indicate "she is on the floor right now." Not one thing.**

- **Node A and Node B** send **two summary packets a day** (§9.2). They report counts and a door state. They cannot report a moment, and the fastest they notice anything is the next scheduled packet. A fall is invisible to them as an event.
- **The AHT20** reports the room, not the person.
- **Node C** is the nearest thing and it is not close. It reports **presence with no movement**, it is **mains-powered and fitted only where a concern is already established**, so most homes do not have one — and it **cannot separate sleeping from collapsed**, which is the entire distinction being asked for. It is **not fall detection and must never be called that.**

| Kind | Derivable from the standard two-node install? |
|---|---|
| 1 `gradual_decline` | **Yes.** The design's home ground |
| 2 `activity_cessation` | **Yes** — and only because §9's heartbeats make "nodes alive" meaningful. Without §9 this kind cannot exist |
| 3 `acute_event_suspected` | **No.** Set by a human, by her own words, or by Node C where fitted and with the caveat above |
| 4 `environmental_hazard` | **Yes** |
| 5 `disengagement` | **Yes, with no hardware at all** — the operator's own records |
| 6 `self_disclosed_need` | **Yes** — her replies |
| 7 `instrumentation_fault` | **Yes** |
| 8 `indeterminate` | By construction |

**What this means for the guarantee, stated precisely, because the distinction matters:**

> **The rule is enforced. The detection is absent.** The enum value exists, the permission matrix below is real, and a database constraint can refuse a responder request on an `acute_event_suspected` case. What is missing is any ability for the hardware to *raise* that kind. Kind 3 only ever arrives with a human already attached to it — a befriender, a family member, or her own message — so in practice there is always somebody who already knows before the system does.

**And here is the consequence that is worse than the hole being closed, which the team should see plainly:**

> **An unwitnessed fall does not present as kind 3. It presents as kind 2.**

A woman who falls on Monday and is still on the floor on Thursday produces exactly what the hardware can see: no door events, no toilet events, nodes alive, coverage zero. That is `activity_cessation` — and if `activity_cessation` were allowed to send a neighbour, **the rule would be defeated in the one case where it matters most**, because the system would have correctly refused to send a neighbour to a reported fall and then sent one to an unreported one.

**Therefore kind 2 carries the identical responder restriction to kind 3**, on the only reasoning that holds: *we cannot tell these two apart, so the restriction must cover both, or it covers nothing.* That is the single most important line in §8.2.

#### 8.2.3 The permission matrix

**[DESIGN]** Ladder steps are from §5.3. **P** permitted · **F** forbidden · **R** required before anything further.

| Kind | 1 nodes | 2 records | 3 cohort | 4 ask her | 5 family | 6 staff call | 7 befriender | **8a neighbour knock** | 8b staff visit | 9 emergency |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 `gradual_decline` | R | P | P | P | P | P | P | **P** | P | F |
| 2 `activity_cessation` | **R** | P | P | P | P | **R** | P | **F** | P | P |
| 3 `acute_event_suspected` | P | P | F | P | P | **R** | F | **F** | P | P |
| 4 `environmental_hazard` | R | P | P | P | P | P | P | **P** | P | F |
| 5 `disengagement` | P | R | P | P | P | P | P | **P** | P | F |
| 6 `self_disclosed_need` | P | P | F | P | P | P | P | **P** | P | F |
| 7 `instrumentation_fault` | R | F | F | **F** | F | F | F | **F** | F | F |
| 8 `indeterminate` | R | P | P | P | P | P | P | **F** | P | F |

**Reading the rows that carry the weight:**

- **Kinds 2 and 3 forbid 8a and require a staff phone call first.** The responder restriction now **falls out of the taxonomy** rather than being bolted on: there is no code path to disable, because there is no permitted step to take.
- **Kind 3 forbids the cohort check and the befriender diversion** — both are slow, and a befriender re-routed across a district is the wrong instrument for an emergency.
- **Kind 7 forbids contacting her at all.** A broken sensor is not a reason to message a woman. This makes *"a node fault rendered as a care case"* a constraint violation rather than a user-interface bug.
- **Kind 8 `indeterminate` forbids 8a.** When the system does not know what it is looking at, it does not get to spend a neighbour on finding out. **Default to the restriction, not away from it.**
- **Kinds 1, 4, 5 and 6 permit the knock**, which is correct and is the point of the role — the responder **is** the verification mechanism for exactly the slow, ambiguous cases the project is built around.
- **Step 9 is permitted for kinds 2 and 3 only, and never automatically.** A named human decides. The system never calls 995.

**[DESIGN] Where this must live, for the data-model owner:** `suspicion_kind` as a `NOT NULL` enumerated column on `scoring_run`, plus the matrix above as a **reference table** — `suspicion_kind_permitted_step(kind, ladder_step, permission)` — with a foreign-key check from whatever row records a verification step being taken. **The matrix must be data, not a `CASE` statement.** A constraint written as rows can be read by a coordinator, audited after the fact and changed by the operator who owns the responders; a constraint written as code can be refactored away by somebody who never read §4.6.

**[DESIGN] And the contact budget does not gate emergency verification.** The 48-hour minimum and three-per-ten-days ceiling govern Tier 1 outreach. On kinds 2 and 3, step 6 runs regardless of budget, and the budget is logged as overridden with the kind as the reason. A boundary designed to stop a nuisance must not stop a phone call to a woman who may be on the floor.

#### 8.2.4 What changes on the grid and the dashboard

**The grid does not change. What it means does.** The 3×3 grid gives the **tier of response** — watch, verify, ask, act. The suspicion kind gives the **permitted channels**. **The action shown to the coordinator is the intersection of the two**, and where the intersection is empty — say, high urgency on an `instrumentation_fault` — the card says so rather than offering an action it will then refuse.

**[DESIGN] Five dashboard consequences:**

1. **The kind is a label in words, above the score, always.** *"Gradual decline"* · *"Activity stopped — we cannot rule out a collapse"* · *"Possible emergency — staff only"*. **The coordinator reads what it is before reading how bad it is**, because the kind decides what they are allowed to do and the number does not.
2. **Kinds 2 and 3 get their own badge**, distinct from the urgency colour. A high-urgency gradual decline and a possible collapse must not look alike at a glance, however close their scores.
3. **Forbidden steps are shown disabled, with the reason, never hidden.** *"Ask neighbour responder — not available: we cannot rule out a collapse on this case."* **Hiding the step teaches nothing and a coordinator will phone the neighbour themselves.** Showing it greyed, with one line of reason, teaches the rule every time it appears.
4. **The required step is pre-selected.** On kinds 2 and 3 the staff phone call is the default action on the card, not an option among nine.
5. **The maintenance queue is keyed on kind 7**, not on a flag. One enum now separates the two queues of §9.6, which removes the risk that a node fault is ever rendered in the care colour.

**[GAP] What would make §8.2 wrong.** If coordinators find the kinds do not match how they actually think about cases — if, say, `disengagement` and `gradual_decline` are one thing to them and `environmental_hazard` splits into three — the taxonomy is an invention imposed on their work rather than a description of it. **Eight kinds is my guess at the right granularity and nothing more.** The pilot test is cheap: show a coordinator fifty case cards and ask them to sort the cards into piles, before showing them this list.

---

## 9. Sensor failure: silence from a node

### 9.1 The problem, stated as badly as it deserves

**A magnet that falls off the door frame, a cell that dies, and a gateway that loses power all produce exactly the pattern this system hunts for: silence.**

The sources have a rule for silence from *her* — it never escalates alone, because a flat battery and a crisis look identical. **There is no equivalent rule for silence from a node, and without one the system's most alarming output is also its most common hardware fault.** A deployment of 1,000 homes has 2,000 battery nodes, every one of which will eventually fail. If each failure reads as a potential crisis, the coordinator stops reading the queue within a month, and the product is dead.

There is also a quieter version of the same failure that is worse, because nobody notices it: **a node that is alive and reporting zero.** A magnet that falls off still leaves a node happily transmitting, with a perfectly healthy battery, reporting a door that never opens. That is not a silence. That is a confident lie.

### 9.2 The heartbeat, and why it is nearly free

**[DESIGN]** The design already requires that nodes **count locally and transmit a summary**, because the battery arithmetic forces it. Working it out from the sources:

- The energy budget is **27 mAh per node per year** at **two messages a day**. That is **≈0.037 mAh per transmission [ASSUMED — the sources do not break the 27 mAh down, so this is division, not a measurement].**
- A toilet door at 7 openings a day, transmitting each event, would be **2,555 transmissions a year ≈ 95 mAh/year** — **three and a half times the entire budget**, which a 220 mAh cell survives for barely two years.
- So **per-event transmission is not affordable and was never the design.** Nodes count events in RAM and send a summary.

**The consequence, and it must be said out loud to anyone who expects an alarm product:**

> **This is a daily-summary system, not a real-time alarm system.** The fastest it can notice anything is the next scheduled packet. *An alert fires and is done; a case is not done until somebody has been* — and this system is built for the second thing.

**And here is the part that makes the whole of §9 affordable: the summary packet *is* the heartbeat.** A node that sends a scheduled packet whether or not anything happened is, by that act, reporting that it is alive. **No extra transmission is needed and no extra battery is spent.** What costs nothing is making the packet that already exists carry more in it.

**[DESIGN] Packet contents** — the radio cost is in opening the mouth, not in the number of words, so every field below is free once the packet is being sent at all:

| Field | Bytes | What it buys |
|---|---|---|
| `node_id` | 3 | Which node |
| `seq` | 1 | Rolling counter. **Distinguishes "a packet was lost" from "the node stopped"** |
| `v_batt_loaded` | 1 | Battery voltage *measured during the transmit burst*, which is the only reading that means anything on a coin cell |
| `door_state` | 1 bit | **Current** state, not just the count. This is what catches a fallen magnet |
| `event_count` | 1 | Events since the last packet |
| `retry_count` | 4 bits | How many retries the last packets took. A free link-quality indicator |
| `temp`, `rh`, `max_temp`, `hours_over_32` (Node A) | 5 | Environment |
| Authentication | — | **[GAP]** 433 MHz is an open, shared, unprotected band. Packets need at minimum a rolling counter and a short message authentication code, or anybody with a S$5 transmitter can inject door events. **Not designed here. It must be, before deployment.** |

**[DESIGN] Schedule: two packets a day, at roughly 00:00 and 12:00 local, with ±15 minutes of per-node random jitter** so that 100–200 nodes in one block do not transmit into each other.

**Why not more.** The arithmetic above: four packets a day is 54 mAh/year, which gives about 4 years nominal and **2–3 years derated — and that breaks the publicly claimed 3–5 years.** Three a day is 40 mAh/year and marginal. **Two stays, and the detection latency is accepted as the price.**

**[DESIGN] One exception: a priority transmission budget.** A node may send **up to one unscheduled packet per day** for a locally detectable absolute-rule condition — the door stuck open past 12 hours, temperature at or above 35 °C. Expected use is close to zero, so the budget cost is negligible, and it means the two conditions a node can see for itself do not wait for midnight.

### 9.3 Node states

**[DESIGN]** All thresholds **[ESTIMATE]**.

| State | Condition | What it means |
|---|---|---|
| **LIVE** | Last packet within **14 h** | Normal |
| **LATE** | 14–26 h since last packet | One packet missed. Usually radio interference. Often resolves itself |
| **SILENT** | **> 26 h** | Two packets missed. The node, its cell, or the link has failed |
| **LOW_BATTERY** | `v_batt_loaded` below **2.5 V** | Alive, but weeks of life left. Forecast a replacement date from the voltage trend |
| **STUCK_STATE** | Heartbeating, `door_state` unchanged and `event_count` zero for **> 72 h** | **The fallen-magnet signature.** Alive and reporting nothing |
| **FLAPPING** | More than **60 events/day** on any door, or more than 4× her own baseline rate | Loose mount, vibration, a magnet barely in range |
| **UNRELIABLE** | STUCK_STATE or FLAPPING | Alive, not trustworthy |
| **UNKNOWN** | Its gateway is GW_DOWN | **We do not know whether this node is fine. Say so; do not guess** |

**Gateway states.** The gateway is mains-powered, so it can afford to speak often. **[DESIGN]** A heartbeat every **15 minutes**, carrying a **roster** — which node IDs it has heard from in the last period. GW_LATE at 45 minutes, **GW_DOWN at 2 hours [ESTIMATE]**.

### 9.4 Telling a dead sensor from a motionless person

**Six discriminators, cheapest first. The first one does most of the work.**

| # | Discriminator | What it separates |
|---|---|---|
| **1** | **Heartbeat present, event count zero** | **This is the whole answer, and it is why the heartbeat exists.** A node that reports in and says "nothing happened" is *alive and seeing real stillness*. A node that stops reporting at all is *broken*. Two completely different situations that are indistinguishable without a heartbeat and trivially distinguishable with one |
| **2** | **Door state constant** | A fallen or displaced magnet leaves the state pinned. **Zero events plus a pinned state for 72 h is a fault.** Zero events with the state still *changing* occasionally is a person |
| **3** | **Battery voltage trend** | A cell dies predictably — loaded voltage sags for weeks first. A node that goes SILENT with no prior voltage decline did **not** die of a flat battery. It was knocked off, or the link broke |
| **4** | **Simultaneity across nodes** | Two nodes in one flat going quiet within the same hour is **not** two coincidental failures. It is the gateway, the block's power, or somebody moving house. One node quiet while its sibling reports normally is a node fault |
| **5** | **Gateway roster** | If the gateway still hears the other 80 flats, the fault is this node. If the gateway is silent, the fault is the gateway, and **80 flats just went blind at once** — one incident, not 80 cases |
| **6** | **Age-since-install prior** | Failures cluster at both ends. **Weeks 1–4: install faults** — bad adhesive, poor alignment, a magnet mounted on a door that swells. **Years 3–5: cells.** A node that goes quiet in week 2 is far more likely mis-fitted than dead, and the maintenance task should say so, because the fix is different |

**Where it still cannot tell, and this must be admitted rather than engineered around:** a **toilet door that genuinely stops being used** and a **toilet door whose magnet fell off while the node keeps heartbeating with a pinned closed state** produce the *same* observation. Discriminator 2 narrows it; it does not settle it. **That ambiguity is exactly the high-urgency/low-confidence cell, and the answer is the §5.3 verification ladder: check the sibling node, check attendance, check the cohort, then ring her.** The system's correct output here is *"we cannot tell, and here is why"* — not a guess in either direction.

### 9.5 The rule that keeps a dead node from becoming a care case

**[DESIGN] The rule, in one line:**

> **A dead node never adds urgency. It subtracts confidence.**

Mechanically:

1. A channel whose node is SILENT or UNRELIABLE is **blind**. Its urgency contribution is **frozen at its last valid value** — not zeroed, not inflated. Zeroing would make her look *better* because a sensor broke; inflating would alarm on a fault.
2. The frozen contribution is labelled on the card: *"frozen — Node B has reported nothing since 8 March."*
3. `cap_liveness` caps Confidence at **60**, so a case with a blind channel cannot reach the dispatch column.
4. A node fault raises a **maintenance task**, in a **separate queue**, in a **separate colour**, with its own SLA. **It is not a care case and must never be rendered as one.**

**[DESIGN] And the one exception that matters — the coverage-loss rule.** If a node goes SILENT or UNRELIABLE **while her urgency has been ≥30 at any point in the previous 14 days [ESTIMATE]**, the maintenance task is raised at **priority, with a 48-hour SLA, and a verification task is raised alongside it.**

The reasoning, and it is the single most important sentence in §9 after the heartbeat rule: **we have just lost sight of somebody we were already worried about.** That is not a maintenance problem. A failure of instrumentation on a person already sliding is the worst state the system can be in, and it is the one state where a hardware fault does legitimately deserve a coordinator's attention — **as a request to go and look, never as an alarm about her.**

**[DESIGN] Maintenance SLAs [ESTIMATE]:**

| Condition | SLA | Note |
|---|---|---|
| LOW_BATTERY | **30 days** | Forecast from the voltage trend. **Batch by block and pair with an already-scheduled visit** — a visit for a battery is a visit, and visits are the scarce thing |
| SILENT, no prior concern | **7 days** | |
| SILENT or UNRELIABLE, prior concern (coverage-loss rule) | **48 hours** | Plus a verification task |
| GW_DOWN | **4 hours** | 50–100 flats are blind |
| STUCK_STATE in weeks 1–4 after install | **7 days**, flagged *"probable install fault"* | Tells the fitter what to bring |

### 9.6 What the coordinator's screen says, rather than guessing silently

**This is the part that decides whether any of §9 actually works**, because an uncertainty the interface hides is an uncertainty that does not exist.

**[DESIGN] Five rules for the dashboard:**

1. **Never draw a line across a gap.** Missing days render as a hatched band labelled *"no data — Node B silent 8–15 March"*. A chart that interpolates across a dead sensor is the system guessing silently, which is the exact failure this section exists to prevent.
2. **Every case card carries a coverage strip** — one small mark per channel, LIVE / LATE / SILENT / UNRELIABLE / not fitted. It is always visible, not behind a menu, and it is read before the score.
3. **Never show a score without what it was computed from.** The ranked contributing signals are not a detail view; they are the card. The number is the smallest thing on it.
4. **Frozen contributions are visibly frozen**, with the date the data stopped, and they are sorted to the bottom of the ranked list regardless of their weight — a frozen signal is a *memory*, not an observation.
5. **Two queues, never one.** Care cases and maintenance tasks are different colours, different columns, different SLAs. Mixing them trains coordinators to ignore both. **[ASSUMED]** this is the right split — it should be tested with real coordinators in week one of any pilot, because it is a usability claim and I have not spoken to one. **The split is keyed on `suspicion_kind = instrumentation_fault` (§8.2), not on a separate flag**, so a node fault appearing in the care queue is a constraint violation rather than a styling mistake.

**And the block-level incident.** When a gateway goes down, the screen shows **one card**: *"Block 123 gateway offline since 14:20. 78 homes not reporting. Scoring suspended for all 78."* It does **not** show 78 cards. Every affected senior's status becomes `UNKNOWN` for the in-flat family, their Confidence is capped, and **their scoring is suspended rather than computed on missing data.**

### 9.7 What this forces onto the gateway, which is still undesigned

The gateway is recorded as the largest hole in the architecture. **[DESIGN]** This design does not fill it, but it imposes four requirements on whoever does:

1. **Timestamp at the gateway, not at the server.** Otherwise a backfill after an outage is indistinguishable from a burst of live events.
2. **Store and forward, with a buffer sized for a multi-day outage.** A backhaul failure must not destroy data; it must delay it.
3. **Late data must arrive labelled late**, and the scoring must be able to **recompute the affected days** and correct the log by appending, never by editing.
4. **The gateway heartbeat and roster are mandatory, not optional.** Without the roster, discriminator 5 does not exist and every gateway outage looks like a mass casualty event.

---

## 10. Worked example: nine months of Mdm Tan

**[DESIGN / ILLUSTRATIVE]** The nine-month decline is described in the deck material; **the month-by-month figures below are constructed by me to show the mechanism, not read from any source.** They are arithmetically consistent with the parameters in §11 and nothing more.

**Her anchor baseline, frozen at day 56:** front door **6** openings/day (MAD 2) · toilet **7** events/day (MAD 2) · first event **07:10** (MAD 20 min) · longest daytime gap **3.5 h** (MAD 1.1) · attendance **3 of 4** sessions · max temp 31.2 °C · max RH 72%.

| Month | Door /day | Toilet /day | Longest gap | Attendance | What the system computes | **U** | **C** | Action |
|---|---|---|---|---|---|---|---|---|
| **1–2** | 6 | 7 | 3.5 h | 3 of 4 | Baseline forming. Absolute rules only, then deviation scoring from day 15 | 0 | cap 60 | Nothing |
| **3** | 5 | 7 | 3.8 h | 3 of 4 | Door drift 0.83, but **only 20 days sustained** — below the 28-day rule. Daily z = −0.34, nowhere near −1.5 | **0** | — | **Nothing, and this is correct.** One quiet month is not a case |
| **4** | 4.5 | 6 | 4.2 h | 2 of 4 | Door drift 0.75 × 28 days → **moderate** (14). Toilet drift 0.86 → **mild** (7.7). Missed 2 of 4 sessions → **mild** (7) | **29** | **84** | **WATCH.** Low urgency, high confidence. On the list, no contact. The system is confidently seeing a small real change and correctly doing nothing |
| **5** | 4 | 6 | 4.5 h | **1 of 4** | Door moderate (14) · toilet mild (7.7) · attendance **moderate** (14) · day now starts 08:20, z = +2.4 → moderate (5.6) | **41** | **84** | **ASK HER.** Tier 1, in her language, from her centre. **She replies "I'm fine."** Logged. *Urgency does not move* — a reassuring self-report cannot close a case |
| **6** | 3.9 | **0** | 4.6 h | 1 of 4 | **Node B's magnet falls off on 8 March.** Node keeps heartbeating, battery healthy at 2.9 V, `door_state` pinned CLOSED, `event_count` 0. At 72 h → **STUCK_STATE → UNRELIABLE**. Toilet contribution **frozen at 7.7** | **41** | **60** | **Maintenance task, 48 h SLA** (coverage-loss rule — her urgency was ≥30 in the last 14 days). Confidence falls 84 → 60. **Urgency does not move at all** |
| | | | | | **Without §9, the same week reads:** toilet 0/day → severe → 22 instead of 7.7 → **urgency 55**, confidence 84, and a coordinator spends an afternoon on a fallen magnet | *55* | *84* | *The false case this design exists to prevent* |
| **7** | 3.8 | 5 | 5.1 h | 1 of 4 | Magnet refitted 15 March; real data resumes. Toilet drift 0.71 → moderate (15.4) · door drift 0.63 → moderate (14) · attendance moderate (14) · later start (5.6) · **say/do contradiction fires** — she said she was fine and two non-verbal channels worsened within 21 days (8.4) | **57** | **88** | **ASK, WITH THE MATCH READY.** She replies: *"I've just been lazy. My knee hurts. I won't take the stairs."* **The refusal is honoured and the disclosure is kept:** a knee problem, a stairs problem, and the reason the attendance fell. Contact interval doubles |
| **8** | 2 for 5 days | 5 | 5.2 h | 0 of 4 | A festival week. Her door activity halves. **Cohort control: 62 of 94 seniors at this centre were also quieter. `z_adjusted` = −0.6. No severity change** | **57** | **88** | **No spike. No contact.** The card shows the suppression line, and the coordinator agrees with it in one read |
| **9** | **3** | **4** | **7.5 h** | **0 of 4** | Door drift 0.50 → **severe** (20) · toilet drift 0.57 → **severe** (22) · longest gap z = +2.45 sustained → moderate (8.4) · attendance **severe** (20) · 2 unanswered check-in calls → moderate (7) · befriender note *"did not come to the door, yesterday's meal still outside"* → moderate (10.5) · contradiction (8.4) | **96** | **94** | **ACT.** Tier 2 gate: she declined **and** the trend worsened 14 days — both conditions met. Climb-past-a-no gate: 28 days sustained ✓, **two independent families** (A in-flat, C human observation) ✓, **coordinator sign-off** ✓. Tier 3: cleaning, physiotherapy, utilities check, befriending — split, chased on the 4 h / 12 h / 7 day timers, **and the case closes only when every referral closes** |

### 10.1 The counterfactual that makes the anchor baseline worth having

**Month 9, scored against a rolling 56-day baseline alone:** her rolling median by then is **3.2 door openings a day**. Today's 3 gives `z = −0.07`. The toilet gives `z ≈ −0.1`.

> **Urgency 0. The system would have watched the entire nine-month decline and never once registered a deviation.**

That is not a hypothetical failure mode; it is the default behaviour of every rolling-window monitor, and it is the precise mechanism by which *no single morning looks different from the one before.* **The anchor baseline is the only part of this design that addresses the project's founding observation directly.** If one thing in this file survives review, it should be that one.

### 10.2 And the cell that justifies two axes

A different senior, **day 20 of her enrolment**: Node B has reported nothing for 30 hours — **SILENT** — and before it went quiet there had been no toilet event for 20 hours.

- **Urgency 60.** The absolute rule nearly fired and the pattern is alarming.
- **Confidence 32.** Provisional baseline (cap 35), a SILENT node on the only channel that matters, one signal family (cap 55). The binding cap is the baseline.
- **Grid cell: high urgency, low confidence.** → **VERIFY, priority. Never dispatch.**
- **The ladder runs in order, and resolves in step one:** the gateway roster shows Node A in the same flat reported normally at 00:07, and Node B's last packet showed `v_batt_loaded` at 2.1 V after four weeks of decline. **The cell died.** A maintenance task, a replacement cell, and an apology to nobody.

**A single collapsed score would have put that flat at the top of the queue as an emergency.**

---

## 11. Every parameter in one table

**Every value below is a starting estimate chosen by judgement. None is a finding. None has been tested.**

| # | Parameter | Value | §  |
|---|---|---|---|
| 1 | Baseline statistic | Median and MAD, not mean and SD | 3.1 |
| 2 | MAD scaling constant | 1.4826 | 3.1 |
| 3 | MAD floors | door 1.0, toilet 1.0, gap 0.5 h, first-event 20 min, outings 0.5 | 3.1 |
| 4 | Day boundary | 04:00 | 3.1 |
| 5 | Provisional baseline | Days 1–14, absolute rules only, Confidence cap **35** | 3.2 |
| 6 | Maturing baseline | Days 15–56, Confidence cap **60** | 3.2 |
| 7 | Mature baseline | Day 57+, no cap | 3.2 |
| 8 | Cohort shrinkage constant K | **28** days | 3.3 |
| 9 | Minimum cohort for shrinkage / control | **30** mature baselines at the centre | 3.3, 4.3 |
| 10 | Rolling baseline window | **56** days | 3.5 |
| 11 | Anchor baseline | First **56** valid days, frozen, human re-set only | 3.5 |
| 12 | Drift flag — moderate | ratio ≤ **0.80** held **28** days | 3.5 |
| 13 | Drift flag — strong | ratio ≤ **0.60** held **28** days | 3.5 |
| 14 | Stale baseline | < **10** valid days in last 21 → Confidence cap **50** | 3.5 |
| 15 | Absolute: heat | **35 °C** for 2 h; **32 °C** for 8 h on 3 consecutive days | 3.4 |
| 16 | Absolute: damp | **80 %RH** for 3 consecutive days | 3.4 |
| 17 | Absolute: no toilet event | **24 h** with node LIVE and no declared absence | 3.4 |
| 18 | Absolute: door stuck open | **12 h** | 3.4 |
| 19 | Absolute: Node C stillness | **6 h** presence with no movement | 3.4 |
| 20 | Severity — mild | z ≤ −1.5 on 3 of 7 days, or drift ≤ 0.85 × 28 d → **0.35** | 4.2 |
| 21 | Severity — moderate | z ≤ −2.0 on 4 of 7 days, or drift ≤ 0.80 × 28 d → **0.70** | 4.2 |
| 22 | Severity — severe | z ≤ −3.0 on 5 of 7 days, or drift ≤ 0.60 × 28 d → **1.00** | 4.2 |
| 23 | Velocity bonus | **+10**, once per case, 0 → ≥0.70 within 7 days | 4.2 |
| 24 | Urgency caps per channel | 22 / 20 / 20 / 20 / 15 / 15 / 12 / 12 / 10 / 8 / 8 | 6.2 |
| 25 | Urgency thresholds | low < 30, moderate 30–59, high ≥ 60 | 8 |
| 26 | Confidence weights | coverage .20, corroboration .35, reliability .15, recency .15, consistency .15 | 7.1 |
| 27 | Corroboration by family count | 1 → 0.20, 2 → 0.55, 3 → 0.85, 4+ → 1.00 | 7.1 |
| 28 | Recency half-life | **10** days | 7.1 |
| 29 | Confidence caps | baseline 35/60 · liveness **60** · stale **50** · single-family **55** | 7.3 |
| 30 | Confidence thresholds | low < 50, medium 50–74, high ≥ 75 | 8 |
| 31 | Tier 2 gate | deterioration sustained **14** days + one step worse | 8.1 |
| 32 | Climb-past-a-no gate | **28** days + **2 families** + coordinator sign-off | 8.1 |
| 33 | Tier 3 gate | **14** days past Tier 2 + one-click release | 8.1 |
| 34 | Say/do contradiction window | **21** days | 6.5 |
| 35 | Possibly-away inference | all channels zero within 2 h of a door event, held **36 h**, nodes LIVE, no humidity spikes | 5.2 |
| 36 | Post-absence exclusion | **3** days | 5.4 |
| 37 | Overdue return | **24 h** past stated return with no activity → UNKNOWN | 5.4 |
| 38 | Heartbeat schedule | **2/day**, ±15 min jitter, + up to 1 priority packet/day | 9.2 |
| 39 | Node LATE / SILENT | **14 h** / **26 h** | 9.3 |
| 40 | LOW_BATTERY | `v_batt_loaded` < **2.5 V** | 9.3 |
| 41 | STUCK_STATE | pinned state + zero events for **72 h** while heartbeating | 9.3 |
| 42 | FLAPPING | > **60** events/day, or > 4× her baseline rate | 9.3 |
| 43 | Gateway LATE / DOWN | **45 min** / **2 h**, heartbeat every 15 min with roster | 9.3 |
| 44 | Coverage-loss rule | node lost while urgency ≥ **30** in last **14** days → 48 h SLA + verification | 9.5 |
| 45 | Cohort over-correction guard | cohort median z ≤ **−2.5** → raise one block/centre incident instead of suppressing | 4.3 |
| 46 | **Suspicion kinds** | **8**, one per scoring run, most-restrictive-wins precedence | 8.2 |
| 47 | **Neighbour-knock restriction** | **Forbidden** on `acute_event_suspected`, `activity_cessation`, `instrumentation_fault` and `indeterminate` | 8.2.3 |
| 48 | Contact-budget override | Step 6 (staff call) runs regardless of budget on kinds 2 and 3, logged with the kind as the reason | 8.2.3 |

---

## 12. What would make each part wrong

Said plainly, because a design that cannot be falsified is not a design.

| Part | What would make it wrong | How you would find out |
|---|---|---|
| **Median + MAD** | If her behaviour is **multi-modal** rather than noisy — e.g. two completely different kinds of day, a "goes out" day and a "stays in" day — then the median describes neither, and the MAD is huge, and the system goes blind to her. **This is the most likely way §3 fails.** | Plot per-senior daily histograms in month one of the pilot. If they are bimodal for a material fraction, the fix is a two-state baseline (a mixture), which costs explainability — and the one line becomes *"she has two kinds of day and she has stopped having the busy kind"*, which is still sayable |
| **The anchor baseline** | If seniors' behaviour normally drifts 20–40% over a year **without** any decline — seasons, a changed bus route, a grandchild born — then the anchor produces a steady background of false drift flags and gets switched off | Measure the distribution of 9-month drift ratios across the whole cohort. If the healthy median drift is already near 0.80, the thresholds are wrong, not the mechanism |
| **The cohort control** | If centre populations are **too heterogeneous** for a shared daily effect to exist, `z_cohort` is noise and subtracting it makes everything worse | Compare false-alarm rates on known festival days with the control on and off. This is a clean A/B and it needs no labels |
| **The 28-day drift window** | If real decline is faster than that — a post-discharge collapse happens in ten days — the drift route is too slow and the daily route has to carry it | Look at the time between the first flag and the eventual coordinator action on every true case |
| **The urgency weights** | They are **entirely invented.** If coordinators consistently rank cases differently from the system, the weights are wrong — and the coordinators are right, because they are the ones with the job | Every case card gets *agree / disagree / wrong signal at the top*. See §13 |
| **Toilet weighted above front door** | If Node B turns out to be the least reliable node in practice — the toilet door is humid, the adhesive fails, the magnet corrodes — then the highest weight sits on the flakiest channel | Node failure census by node position (§13) |
| **The two-axis grid** | If coordinators read the grid as a single queue and work top-to-bottom by urgency, ignoring confidence, the whole model collapses into one number in use even though it is two in code | Watch them. Count how many verification-cell cases get a dispatch response |
| **The heartbeat (§9)** | If the real failure mode is not a dead node but a **node that keeps heartbeating and reports garbage**, discriminator 1 does nothing and the design's central claim is weaker than stated. **STUCK_STATE and FLAPPING are my attempt at this, and they are guesses** | The node failure census. Classify every real failure by mode |
| **`humidity_spikes`** | Almost certainly wrong. It is the weakest feature in the file | Correlate against a diary from a handful of consenting homes. If it does not track cooking and showering, **delete it, and delete everything that depends on it** |
| **The whole premise** | If centres already visit by need rather than on a cycle, a ranked queue is not worth anything, however good the ranking. **This is the project's load-bearing unverified assumption and no algorithm fixes it** | One conversation with one centre |

---

## 13. What the pilot must measure

**Six months, one operator, one district, using their own existing records as the starting data.** In priority order:

1. **A node failure census.** Every failure, classified by mode (dead cell / displaced magnet / mis-fit / radio / gateway), by node position (front door / toilet), and by weeks since install. **Nothing else in §9 can be tuned without this, and it is the cheapest thing on the list.** Target: the fraction of all silences that turn out to be hardware. My guess is **over half in year one [ESTIMATE]** — if it is, §9 is the most valuable part of this file and §§3–8 are second.
2. **The coordinator label loop — the only source of labels this project will ever get.** Every case card carries three buttons: **agree · disagree · the top signal is wrong.** Every press is a label, costs one click, and is written to the append-only log with the full input vector (constraint 6). After six months that is a few hundred labels. **Then, and only then**, fit a logistic regression on the same features, compare it against the hand weights, and **adopt it only if it beats them *and* its coefficients are still one-line explainable.** A model that wins by 3% and cannot be read out loud does not get adopted.
3. **Is fourteen days enough?** Compute every senior's baseline from their first 14 days and again from their first 56, and measure the disagreement in the scores that result. **This directly tests §3.2's central claim and needs no labels and no incidents.** If 14-day and 56-day baselines agree within a few points, the Provisional stage can be shortened and the Confidence caps relaxed.
4. **False alarms per 100 senior-months**, split by cause: node fault, undeclared absence, festival, genuine quiet spell, real case. **This is the number that decides whether a coordinator keeps using it.** The budget should be stated to the operator in advance — my suggestion, **under 1 per 100 senior-months reaching the verification column, and under 0.2 reaching dispatch [ESTIMATE]**.
5. **Verification cost per true positive** — how many phone calls, befriender diversions and doorstep visits each real case cost before it was confirmed. **This is the actual product metric.** The pitch is *we tell you which forty changed*; the test is whether the forty are worth visiting.
6. **Per-feature MAD stability against sample size.** Plot MAD against n for every feature. It tells you the real minimum baseline length, which is currently a guess.
7. **Day-of-week structure.** Does it exist and is it worth modelling? If seniors' weeks are flat, the day-type split in §3.2 can be deleted and the design gets simpler.
8. **Family "Away" button usage.** If families do not press it, §5.2's inference carries the entire absence problem alone, and its thresholds need to be much better than guesses.
9. **Whether coordinators read the coverage strip.** A usability question with a factual answer, and §9.6 depends entirely on it.

**One measurement is worth more than the other eight: whether the coordinator agreed.** Every other number in this file is a parameter. That one is the product.

---

## 14. What I assumed, and what is still a gap

### Assumed, not read in any source

- **That the nodes count locally and transmit a summary** rather than per event. The sources never say this, but the battery arithmetic leaves no alternative (§9.2), and the architecture file's line about *sending summaries, not streams* is consistent with it.
- **That 27 mAh/year divides evenly across transmissions** at ≈0.037 mAh each. This is division, not measurement, and the sources explicitly record that whether the budget includes acknowledgement-and-retry overhead **is unresolved**. If it does not, every heartbeat figure in §9.2 is optimistic.
- **Where the hardware channels sit in the signal-value ranking.** The sources rank attendance, door-knock observations, befriender notes, the say/do contradiction and neighbour reports. They do **not** place the door sensors in that list. I placed them second and third. That is a judgement and it drives the weights.
- **That operators hold attendance history in a usable form**, which is what would let the anchor baseline start on day one for channel 1 rather than day 56.
- **That families will use an "Away" button.**
- **That separating the care queue from the maintenance queue is right.** A usability claim, untested, and I have spoken to no coordinator.
- **The month-by-month figures in §10.** Constructed to demonstrate the mechanism. Only the nine-month shape, the attendance drop, the befriender observation and her actual words are from the project's own material.

### Still a gap, after this file

- **[GAP] Packet authentication.** 433 MHz is open, shared and unprotected. Nothing here designs the authentication that stops injected events, and **a monitoring system whose inputs can be forged by a S$5 transmitter is not a monitoring system.** This is the most serious unaddressed item in §9.
- **[GAP] The gateway.** Still undesigned. §9.7 lists the four things this design needs from it; it does not provide them.
- **[GAP] Data retention, deletion and withdrawal.** An append-only log of a woman's door-opening patterns is sensitive, and the architecture file names this hole. **This design makes it worse**, because constraint 6 requires writing the full input vector of every score. Nothing here says how long any of that is kept, who may read it, or what happens when she withdraws.
- **[GAP] The enrolment script.** §8.1 proposes the exact day-counts she must be told at enrolment, in four languages, to satisfy *nothing happens that she was not warned about*. How that is actually said is not designed.
- **[GAP] Cold start.** This design serves the already-enrolled, and the enrolled are by definition the ones somebody is already in contact with. The block-map answer was cut; the question was not.
- **[GAP] Node C scoring.** It carries a cap of 20 and one absolute rule, and that is all. Presence-and-stillness deserves its own small model and does not have one — and §8.2.2 makes it the only hardware channel with any bearing on `acute_event_suspected`, which raises its importance well above the attention it has had here.
- **[GAP] Nothing in the hardware can detect a fall, and §8.2 does not change that.** It gives the fall case a name, a forbidden-step list and a place in the audit trail. It does not give the system eyes. **An unwitnessed fall still presents as `activity_cessation` and is still found by a staff phone call or a doorstep visit, up to a day later** — which is the honest ceiling of a two-packet-a-day design and should be said to any operator before they infer otherwise.
- **[GAP] The eight kinds are an invention.** Granularity untested, and the sort-the-cards test in §8.2.4 has not been run on anyone.
- **[GAP] Multiple seniors in one flat.** Everything above assumes one person. A couple, or a senior with a live-in helper, breaks every door-count baseline in the file, and nothing here handles it.

---

*End of file. Companions: `memory/01-purpose-and-architecture.md` (the behavioural architecture and the gap list this file answers), `memory/02-sensors-hardware-cost.md` (what the sensors are and what they cost), `report/FACTS.md` (the single source of truth — if anything here contradicts it, this file loses).*
