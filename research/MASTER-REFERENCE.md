# Gotong — master reference

**29 Dec 2026.** Single source of truth for architecture, scoring and data.
Written by reconciling the nine research notes against the running code. Where a note and
the code disagreed, the code won and the disagreement is recorded in §6.

> **Scope warning.** This repo holds only what was built in the cloud session of 29 Dec.
> The local session's artefacts — the ~44k words of memory markdown, the slide decks, the
> team PDF brief, the 12.3k-word report — were never pushed and exist only on the laptop.
> Nothing in this file draws on them.

---

## 1. What the product is, in one paragraph

Two battery sensor nodes in an elderly resident's HDB flat report through one LoRa gateway
per block. The system learns each resident's own baseline over 28 days, detects deviation
and trajectory, and ranks who needs a visit. An AI agent converses with the resident,
proposes a help pathway, and chases a referral to resolution — but a human operator
approves anything that commits the care centre's name. It is a **slow-decline detector and
triage instrument**, not an emergency-response system.

---

## 2. Sensor and node architecture — CURRENT (v4)

**v4 supersedes v3.** v3 specified three in-flat nodes; v4 folds the living-room node into
the bathroom doorway, because in a 1–2 room HDB flat that doorway opens onto the living
space. The driver was cost structure: node overhead is ~$6.05–6.65 regardless of what the
node senses, so **cutting node count beats cutting sensor quality.**

### Node 1 — bathroom doorway (collector + uplink)

| Function | Exact part | @1k |
|---|---|---|
| MCU + LoRa SoC | **Ebyte E77-900M22S** (STM32WLE5JC) | $3.00–3.40 |
| Motion / occupancy | **AM312** PIR | $0.60–0.70 |
| Door state | **MKA-14103** reed + magnet | $0.18–0.22 |
| Temp + humidity | **AHT20** | $0.40–0.50 |
| Board, enclosure, holder, passives, assembly | — | $3.05–3.30 |
| | | **$7.23–8.12** |

Pre-certified module over the bare SoC deliberately: ~$0.40 more, saves far more in IMDA
radio certification, which a self-designed antenna would require in full.

### Node 2 — bed

| Function | Exact part | @1k |
|---|---|---|
| MCU + LoRa SoC | same module — one firmware, one certification | $3.00–3.40 |
| Breathing / BCG | **TE Connectivity LDT0-028K** piezo film | $0.90–1.20 |
| Signal conditioning | **MCP6001** op-amp + passives | $0.45–0.55 |
| Board, strap, holder, assembly | — | $2.95–3.25 |
| | | **$7.30–8.40** |

Accelerometer dropped — the piezo detects gross movement as well as respiration, so the
LIS3DH was redundant.

### Gateway — one per block

**RAK7268** or **Dragino LPS8v2**, $85–190, in an HDB common area on the operator's or town
council's power (~5 W, ~S$13/yr). Amortised over 50–100 flats → **$0.90–2.20/household**.

### Totals

| Config | Contents | Per household @1k |
|---|---|---|
| **A — Core** *(current)* | 2 nodes + gateway share | **$15.40–18.70** |
| B — Core + gas | A, with **BME680** replacing the AHT20 | $18.70–22.40 |

**Quote $16–18 at 1,000 units.** The $15.40 floor is real but planning to a floor is how
hardware overruns. Config A delivers five of six stated requirements; the one it cannot buy
is the "is the home getting dirtier" signal, which needs the BME680.

### Power — why it is all battery

Everything in the flat runs on batteries. The only mains device is the block gateway,
outside the home. This was a deliberate reversal: an in-flat hub would have cost the
resident **≈ S$2.60/year** — immaterial in cents, but a resident on Public Assistance may
refuse a device that "uses my electricity" whatever the number says. Removing the question
beat winning the argument.

Budget for a duty-cycled node: ~146 mAh/yr → **realistically 5–8 years** on 2×AA, against a
2–4 year target. Consider **LiSOCl₂ (ER14505)** with a hybrid supercapacitor for the LoRa
transmit pulse.

### What was deliberately refused

- **mmWave radar** — 50–100 mA continuous, mains only. Breaks the battery promise.
- **PM2.5** — fan and heater cannot be duty-cycled into a battery budget. VOC is the better
  squalor proxy anyway.
- **Cameras and microphones** — never. What leaves the home is binary events and timestamps.
- **A map / GPS** — in Singapore the address *is* the coordinate. `Blk 164 Petir Road
  #08-112` is an exact dispatch location.

---

## 3. How the scores are calculated

**Three scores, deliberately separate.** Collapsing them is the classic mistake: high
urgency + low confidence means *check before dispatching*; high confidence + slow decline
means *schedule next week*. One blended number destroys both decisions.

| Score | Question | Range |
|---|---|---|
| Urgency | How fast must someone act? | 0–5 |
| Confidence | How far do we trust that? | 0–100% |
| Trajectory | Declining or improving, how fast? | −3 … +3 |

### Layer 0 — device health runs FIRST

Nothing is scored until the data is known good.

| State | Detection rule |
|---|---|
| Silent | No heartbeat in 3× expected interval |
| Stuck / dirty | Signal variance over 48 h below a floor — a PIR in an occupied flat *must* fire |
| Implausible | Outside physical range (humidity pinned 100%, temp > 45 °C) |
| Detached | Piezo reports no respiration *while the other node reports activity* |
| Magnet lost | Reed stuck while PIR logs entries |

**The load-bearing rule:** if one node reports "no life" and the other reports activity,
**the sensor is broken, not the resident.** This single cross-node contradiction check
prevents the worst failure mode — dispatching staff because a piezo slipped off a bed frame.

Output is a **data-quality factor 0–1 per signal**, feeding confidence. A broken sensor
never raises urgency; it opens a *maintenance* ticket, a different queue.

### Layer 1 — her own baseline

Rolling **median** and **MAD** (median absolute deviation) over a trailing **28 days**.
MAD not standard deviation — robust to the outliers sparse event data constantly produces.
**Minimum 14 days** before any score is emitted; until then confidence is capped at 40%.

Never a population norm. A resident who has always used the toilet four times a night is
not declining.

### Layer 2 — deviation

```
robust z = (today − median) / (1.4826 × MAD)
```

| \|z\| | Signal score |
|---|---|
| < 2 | 0 — normal |
| 2–3 | 1 — mild |
| 3–4 | 2 — marked |
| ≥ 4 | 3 — extreme |

Sign carries direction, interpreted per metric. Explainable by construction: *"Night
bathroom visits went from her usual 1.2 to 4.0 — 3.4 deviations above her own normal."*

### Layer 3 — trajectory

Level is not direction. Trajectory is the **slope of the 7-day mean across the last 28
days**, per metric, in MAD-units per week. **≥ 2 metrics must move the same way** before a
trajectory is declared — one metric drifting is noise. Improvement is reported with equal
weight.

### Layer 4 — urgency (time-criticality, not severity)

**Acute — hours**

| Trigger | Urgency |
|---|---|
| No respiration overnight AND no activity on the other node *(both healthy)* | 5 |
| Bathroom occupancy > 60 min with no following event | 4 |
| No activity for > her personal longest quiet period × 1.5 | 4 |
| Overnight temp > 32 °C sustained | 3 |

**Chronic — weeks**

| Trigger | Urgency |
|---|---|
| Declining trajectory on ≥ 3 metrics | 2 |
| Declining trajectory on 1–2 metrics | 1 |

**Urgency → action:** 5 dispatch now · 4 agent check → staff call within the hour → dispatch
if no reply · 3 contact today · 2 visit this week · 1 next case review · 0 nothing.

### Layer 5 — confidence

```
confidence = data_quality × baseline_maturity × corroboration × recency
```

**Multiplicative on purpose** — any one factor collapsing kills the score, which is correct.
If the sensors are broken, nothing else matters. `baseline_maturity = days_of_history / 28`,
capped at 1.

### Source weighting

| Source | Weight |
|---|---|
| Sensor (healthy) | 1.0 |
| Partner org update via CC-DSA | 1.0 |
| Volunteer / staff visit note | 0.9 |
| Resident's own reply to the agent | 0.8 |
| Family report | 0.6 |
| **Non-response** | **0.4** |

A non-response is ambiguous — flat battery, out, or ignoring — and **raises urgency rather
than resolving it.**

### Free text → fixed flags (where the LLM belongs)

Visit notes and replies are prose. Raw text never enters a score. An LLM extracts a fixed
vocabulary — `mobility_change · mood_change · hygiene_concern · home_condition · appetite ·
pain · social_contact · refused_help` — each as `{flag, direction, confidence}`, then scored
0–3 exactly like a sensor metric. **The LLM extracts; arithmetic decides.**

### Suppression — stops the holiday false alarm

| Condition | Effect |
|---|---|
| She told the agent she is away | Suppress sensor alarms N days |
| Partner org reports hospital admission | Suppress — she is not home |
| Node in maintenance state | Exclude that signal, flag for service |

### Worked example — Mdm Tan, day 19

| Input | Reading | Signal |
|---|---|---|
| Night bathroom visits | 4.0 vs median 1.2, MAD 0.6 → z = +3.4 | 2 |
| Bed→bathroom transit | 41 s vs 22 s → z = +2.6 | 1 |
| Showers/week | 1 vs 3 → z = −2.2 | 1 |
| Time in bed | 11.4 h vs 9.8 h → z = +2.1 | 1 |

Trajectory: 4 metrics declining 3 weeks → `declining`.
Urgency: no acute trigger, ≥3 declining → **2, visit this week**.
Confidence: `1.0 × (19/28 = 0.68) × 1.15 × 0.95` = **74%**.

---

## 4. Master data dictionary

Extracted from `dashboard/data.js` — the authoritative schema.

### META
| Field | Type | Example |
|---|---|---|
| subRegion | string | "Bukit Panjang" |
| operatorName | string | "Grace Teo" |
| enrolled | number | 1184 |
| asOf | string | "Tue 29 Dec 2026, 9:05 am" |
| dataFreshMinutes | number | 4 |
| alertLoadToday / alertLoad14dAvg | number | 7 / 5.4 |

### SENIORS[]
| Field | Type | Notes |
|---|---|---|
| id | string | `S-01` … `S-11` |
| name, unit, block | string | `#08-112`, `Blk 164 Petir Road` — **unit + block IS the dispatch address** |
| age | number | |
| **urgency** | enum | `critical \| high \| medium \| low \| none` |
| **urgencyLabel** | enum | Dispatch now \| Contact today \| Visit this week \| Next review \| No action |
| **confidence** | 0–100 | |
| confidenceLimiter | string\|null | e.g. "Only 19 days of baseline in this flat" |
| **trend30 / trendAll** | −3…+3 | **negative = declining = worse** |
| trendLabel30 / trendLabelAll | enum | declining \| slowly declining \| stable \| improving |
| weeksInTrend | number | |
| reason | string | ≤160 chars, plain English, compared to her own baseline |
| evidence[] | object[] | `{source, weight, detail, at}` |
| lastContact / lastContactHours | string / number | sort on the number; the string is display only |
| dataStale | boolean | true iff a node has not reported in >24 h |
| agentCase | object\|null | `{pathway, stage, stageIndex 0–6, stages[7], opened, lastStep, outcome}` |
| agentRequest | object\|null | `{ask, rationale, options[]}` — what the agent needs the operator to decide |
| agentHistory[] | object[] | `{at, actor, action, outcome}`, **newest first** |
| metrics[] | object[] | `{name, unit, median, mad, current, series[28], worseDirection}` |
| **declineIndex** | number[90] | 0–100 composite. **Rising = worse** — opposite sign to trend30 |

**Array order:** `series` (28) and `declineIndex` (90) run **oldest → newest**;
`agentHistory` runs **newest first**.

**Enumerations in use:**
- evidence.source: `Sensor \| Agent \| Visit \| Family \| Partner`
- evidence.weight: `1 \| 0.9 \| 0.8 \| 0.6 \| 0.4`
- agentHistory.actor: `System \| Sensor \| Agent \| Operator \| Partner`
- case stages: `Identified → Offered → Consented → Referred → Acknowledged → Delivered → Verified`
- pathways: At-home health check-up \| Befriending \| Meal delivery \| Physiotherapy referral

### DEVICES[]
`{seniorId, seniorName, unit, node, nodeType, severity, issue, diagnosis, lastSeen,
batteryPct, rssi, action}` · severity `critical | degraded | minor` · nodeType
`Piezo BCG + STM32WLE5 | PIR + AHT20 + reed`

### BLOCKS[]
`{name, seniorsEnrolled, byUrgency{critical,high,medium,low,none}, gatewayId, note}`

### GATEWAYS[]
`{id, block, status, statusLabel, uptimePct30d, nodesOnline, nodesTotal, lastSeen, rssiAvg,
model, note}` · status `online | degraded | offline`

---

## 5. AI agent architecture

### Chasing is a state machine, not a memory

**LLMs are unreliable at remembering to follow up.** So chasing lives in a database with SLA
timers; the agent *executes* the chase, it never decides to.

| State | SLA | Chase if breached |
|---|---|---|
| identified | — | — |
| offered | 24 h | re-ask, softer wording |
| consented / declined / no_response | 48 h | staff phone call |
| referred → acknowledged | 3 days | chase the org, then escalate |
| scheduled | 7 days | chase the org |
| delivered | 14 days | flag as stalled |
| **verified** | 21 days | **reopen the case** |

`verified` is the one that matters: a referral delivered but producing no measurable
improvement **reopens**. That is what "tracking to resolution" means.

### Model tiers (Alibaba Cloud Model Studio)

| Job | Model |
|---|---|
| Intent classification, flag extraction | **Qwen-Turbo** |
| Conversation with the resident | **Qwen-Plus** |
| Weekly case review, hard escalations | **Qwen-Max** |

Voice notes via **Intelligent Speech Interaction**. Four official languages; dialect is
future work.

### Memory — three kinds, never conflated

| Kind | Store | In context? |
|---|---|---|
| Case state | **ApsaraDB RDS PostgreSQL** | injected as structured facts |
| Episodic (transcripts) | **OSS** | rolling summary + last N turns only |
| Knowledge (service catalogue, eligibility, SOPs) | **RAG** | retrieved per turn, with citations |
| Sensor series | **Tablestore** | never — only computed metrics |

**RAG holds knowledge, not her.** Person-specific facts are fetched by primary key, never by
similarity — a vector store returns them fuzzy and ranked, which is how an agent ends up
confidently wrong about whether a specific person already receives meal delivery.

### Hallucination control — six layers

1. **The model never recalls facts about her.** Every person-specific fact is injected from
   the database. Not in context → "I don't know, let me check."
2. **Constrained action space** — structured JSON from an enumerated set
   (`offer_pathway`, `ask_clarifying_question`, `confirm_consent`, `escalate_to_staff`,
   `acknowledge_and_close`), schema-validated before send.
3. **No unverified service claims** — post-generation validation scans for named entities and
   checks each against the retrieval set; fail → "let me check with a staff member".
4. **Human in the loop at the consequential step** — referrals are staff-approved.
5. **Hard refusal to diagnose** — *"shall I ask a nurse to call?"*, never *"this could be a
   UTI"*. System-prompt rule plus output filter.
6. **Full reproducibility** — every message logged with the context that produced it.

### The division of labour

> **The agent scales attention. The operator scales judgement.**

Agent: detection, baseline learning, conversation, drafting, chasing, booking, tracking.
Operator: the calls that carry consequence or need context the system cannot see — the
daughter who visits Tuesdays, the resident who will not answer a phone, the lift that is out.

Three reasons the operator exists: **accountability** (the centre is the data controller and
signs the CC-DSA; no centre lets an AI file referrals in its name), **context** the sensors
cannot reach, and **calibration** — the approve/decline stream is the only evidence anyone
will have about whether the signal is any good.

### Messaging channel

**WhatsApp's 24-hour window** is the constraint that shapes conversation design: free-form
replies only within 24 h of her last message; outside it, pre-approved templates only. So
proactive check-ins must be templates, which need Meta approval and can be rejected.
**Demo on Telegram, architect behind a channel interface, ship WhatsApp in production.**

---

## 6. Known drift and open questions

Recorded rather than smoothed over.

1. **The metric names in the spec and the demo data do not match.** `risk-scoring-model.md`
   lists ten baseline metrics (night toilet trips, bed-exit clock time, bed→bathroom transit,
   overnight minimum temperature…). `data.js` uses friendlier names and adds three
   *pathway-outcome* metrics the spec never defined: **Replies to the agent, Meals accepted,
   Physio sessions logged**. Those are a reasonable idea — outcome tracking for an open case
   — but they are undefined, unweighted, and should not silently enter a baseline z-score.
   **Decide whether they are baseline metrics or case-outcome metrics, and name them in the
   spec.**
2. **Config A cannot sense "dirtier".** The VOC sensor lives only in Config B. Five of your
   six stated requirements are met at $16–18; the sixth costs ~$3.30 more.
3. **Duty-cycled VOC breaks Sensirion's algorithm.** The VOC Index expects continuous 1 Hz
   operation; sampling every 30 min means writing our own baseline tracking. Fine for
   relative trend, not for absolute readings. **Needs bench validation.**
4. **Unvalidated physical assumptions:** BCG through an HDB foam mattress; shower detection by
   humidity spike in a 1-room flat where the shower is over the toilet and baseline humidity
   is already high; LoRa penetration from a common-area gateway into reinforced concrete,
   which sets whether a gateway covers 50 or 100 flats and therefore the amortised cost.
5. **Thresholds are first guesses.** The 28-day window, the z-bands and the source weights are
   reasoned, not measured. "Longest quiet period × 1.5" needs a floor or a never-leaves
   resident gets an unusably tight threshold.
6. **#49 remains unanswered** — nobody has measured whether the sensor signal predicts decline
   earlier than the existing touchpoint. No UI work can answer it; only a pilot can.
