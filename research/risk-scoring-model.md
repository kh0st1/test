# Risk scoring model

> **SUPERSEDED.** This note was written in the cloud session without access to the
> local design work. `report/FACTS.md` and `design/` are authoritative; where they
> differ, they win. See `research/MASTER-REFERENCE.md` for the specific corrections.

**29 Dec 2026**
Requirements: produce **confidence** and **urgency** scores from sensors, visitor notes,
WhatsApp replies and partner-organisation updates; detect **decline vs improvement**;
detect **dirty or broken sensors**. Must be simple and explainable.

Design stance: **rules and per-person baselines, not a black box.** Every score must be
traceable to named metrics in one sentence a care staffer can read. An LLM is used only for
*extraction* from free text, never for judgement.

---

## 1. Three scores, deliberately separate

Collapsing these into one number is the classic mistake.

| Score | Question | Range |
|---|---|---|
| **Urgency** | How fast must someone act? | 0–5 |
| **Confidence** | How much do we trust that? | 0–100% |
| **Trajectory** | Declining or improving, how fast? | −3 … +3 |

They are orthogonal. High urgency + low confidence = *check before dispatching*. High
confidence + slow decline = *schedule next week*. One blended number destroys both
decisions.

---

## 2. Layer 0 — Device health (runs FIRST)

Nothing is scored until we know the data is real. This is also the single biggest
false-alarm defence.

| State | Detection rule |
|---|---|
| **Silent** | No heartbeat in 3× expected interval. Every node heartbeats even with zero events. |
| **Stuck / dirty** | Signal variance over 48 h below a floor. A PIR in an occupied flat *must* fire; humidity *must* fluctuate. Zero variance = dust, obstruction or failure. |
| **Implausible** | Value outside physical range (humidity pinned at 100%, temp > 45 °C). |
| **Detached** | Piezo reports no respiration *while the other node reports activity*. |
| **Magnet lost** | Reed stuck in one state while PIR logs bathroom entries. |

### The rule that matters most: cross-node contradiction

> If one node reports "no life" and the other reports activity, **the sensor is broken, not
> the senior.**

That single rule prevents the worst failure mode — dispatching staff because a piezo fell
off the bed frame.

**Output:** a **data-quality factor (0–1) per signal**, feeding confidence. A broken sensor
does not raise urgency; it raises a *maintenance* ticket, which is a different queue.

---

## 3. Layer 1 — Her own baseline

Everything is measured against **her own history**, never a population norm. A senior who
has always used the toilet four times a night is not declining.

- Rolling **median** and **MAD** (median absolute deviation) over a trailing 28 days
- MAD not standard deviation — robust to outliers, which sparse event data produces constantly
- **Minimum 14 days** before any score is emitted; until then confidence is capped at 40%

**Metrics tracked (all from the two nodes):**

| Metric | Worse direction |
|---|---|
| Night toilet trips / night | ↑ |
| Toilet visit duration (median) | ↑ |
| Shower events / week | ↓ |
| Bed-exit clock time | later |
| Time in bed per 24 h | ↑ |
| Bed→bathroom transit time *(gait proxy)* | ↑ |
| Respiration detected per night | ↓ |
| Daytime activity events / day | ↓ |
| Overnight minimum temperature | ↑ |
| Baseline humidity | ↑ |

---

## 4. Layer 2 — Deviation score

For each metric: **robust z = (today − median) / (1.4826 × MAD)**

| \|z\| | Signal score |
|---|---|
| < 2 | 0 — normal |
| 2–3 | 1 — mild |
| 3–4 | 2 — marked |
| ≥ 4 | 3 — extreme |

Sign carries direction, interpreted per-metric from the table above.

Explainable by construction: *"Night toilet trips went from her usual 1.2 to 4.0 — 3.4
deviations above her own normal."*

---

## 5. Layer 3 — Trajectory (decline vs improvement)

Level is not direction. Trajectory is computed separately:

- **Slope of the 7-day mean across the last 28 days**, per metric, in MAD-units per week
- Classify: `rapidly declining / declining / stable / improving`
- **Require ≥ 2 metrics moving the same way** before declaring a trajectory — one metric
  drifting is noise

Explainable: *"Three of her eight metrics have worsened steadily for three weeks."*

Improvement is reported with equal weight. An operator needs to know an intervention worked,
and it is what lets us show outcome, not just alarm.

---

## 6. Layer 4 — Urgency

Driven by **time-criticality**, not severity alone.

### Acute triggers — hours

| Trigger | Urgency |
|---|---|
| No respiration overnight **AND** no activity on other node *(both healthy)* | **5** |
| Bathroom occupancy > 60 min with no following event | **4** |
| No activity for > her personal longest quiet period × 1.5 | **4** |
| Overnight temp > 32 °C sustained | **3** |

### Chronic triggers — weeks

| Trigger | Urgency |
|---|---|
| Declining trajectory on ≥ 3 metrics | **2** |
| Declining trajectory on 1–2 metrics | **1** |

### Urgency → action (maps onto the existing escalation ladder)

| | Action |
|---|---|
| **5** | Dispatch now |
| **4** | WhatsApp check → staff call within the hour → dispatch if no reply |
| **3** | Contact today |
| **2** | Visit within a week |
| **1** | Flag at next case review |
| **0** | Nothing |

---

## 7. Layer 5 — Confidence

**Multiplicative**, so any one collapsing factor kills the score — which is correct. If the
sensors are broken, nothing else matters.

```
confidence = data_quality × baseline_maturity × corroboration × recency
```

| Factor | How |
|---|---|
| **data_quality** | From Layer 0, 0–1 |
| **baseline_maturity** | days_of_history / 28, capped at 1 |
| **corroboration** | Agreeing independent sources raise it; contradicting sources lower it |
| **recency** | Decays with age of the newest supporting evidence |

---

## 8. The human and partner inputs

### Source weighting

Earlier in the project we established that a direct sensor reading beats a second-hand
report. Made explicit:

| Source | Weight | Rationale |
|---|---|---|
| Sensor (healthy) | **1.0** | Objective, continuous |
| Partner org update via CC-DSA (e.g. hospital discharge) | **1.0** | Authoritative, but may be stale |
| Volunteer / staff visit note | **0.9** | Trained observer, but a snapshot |
| WhatsApp reply from her | **0.8** | Direct, but she may minimise |
| Family report | **0.6** | Informed, subjective |
| WhatsApp **non**-response | **0.4** | Ambiguous — flat battery, out, or ignoring |

### WhatsApp is the disambiguator, not just an input

When an acute trigger fires, the agent asks **her** before anyone escalates. Her reply does
three jobs:

1. Confirms liveness — resolving the single biggest false positive
2. Adds context the sensors cannot see — *"I'm at my daughter's this week"*
3. **A non-reply raises urgency rather than resolving it**

### Free text → fixed flags (where the LLM belongs)

Visitor notes and WhatsApp replies are prose. Do **not** feed raw text into a score. Extract
a small fixed vocabulary:

`mobility_change · mood_change · hygiene_concern · home_condition · appetite · pain ·
social_contact · refused_help`

Each returned as `{flag, direction, confidence}`, then scored 0–3 exactly like a sensor
metric.

This keeps the LLM in **extraction** — auditable, bounded, correctable — rather than
judgement. It is also the honest answer to "appropriate use of AI": the model reads
handwriting-grade prose into structure, and transparent arithmetic does the deciding.

### Suppression — stops the holiday false alarm

| Condition | Effect |
|---|---|
| She told the agent she is away | Suppress sensor alarms N days |
| Partner org reports hospital admission | Suppress — she is not home |
| Node in maintenance state | Exclude that signal, flag for service |

This directly answers the failure mode raised earlier: a trip overseas must not read as
death.

---

## 9. Worked example

**Mdm Tan, day 19 after install.**

| Input | Reading | Signal |
|---|---|---|
| Night toilet trips | 4.0 vs median 1.2, MAD 0.6 → z = +3.4 | **2** (worse) |
| Bed→bathroom transit | 41 s vs median 22 s → z = +2.6 | **1** (worse) |
| Shower events/week | 1 vs median 3 → z = −2.2 | **1** (worse) |
| Time in bed | 11.4 h vs 9.8 h → z = +2.1 | **1** (worse) |
| Volunteer note, 4 days ago | "slower getting to the door, flat smelled stale" | mobility ↓, home_condition ↓ |
| WhatsApp reply | "a bit tired lately, nothing serious" | mood ↓, self-minimising |
| Device health | Both nodes healthy, variance normal | DQ = 1.0 |

**Trajectory:** 4 metrics declining over 3 weeks → `declining`
**Urgency:** no acute trigger; ≥3 metrics declining → **2 — visit within a week**
**Confidence:** 1.0 × (19/28 = 0.68) × 1.15 corroboration × 0.95 recency = **74%**

**The card a care staffer reads:**

> **Mdm Tan — Urgency 2, Confidence 74%, Declining (3 weeks)**
> Night toilet trips up from 1.2 to 4.0. Walking to the bathroom is taking almost twice as
> long. Showering once a week instead of three. A volunteer noted she was slower to the door
> and the flat smelled stale. She says she is "a bit tired, nothing serious."
> *Confidence limited: only 19 days of baseline.*

That is the whole product in six lines — and a nurse can act on it without understanding any
of the arithmetic above.

---

## 10. Why this satisfies the rubric

- **Confidence and urgency scores** — explicitly required, separately computed
- **Explainable** — every score decomposes into named metrics with her own numbers
- **Appropriate AI** — LLM extracts structure from prose; arithmetic decides; no black box
- **Tracking to resolution** — trajectory records whether an intervention worked

## 11. Open items

- MAD window length (28 d) and z-thresholds are first guesses; they need tuning on pilot data
- "Personal longest quiet period × 1.5" needs a floor, or a senior who never leaves gets an
  unusably tight threshold
- Source weights are reasoned, not measured — they should be revisited once we see how often
  each source proves right
