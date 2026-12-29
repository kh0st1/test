# Sensor architecture v2 — liveness + environment

> **SUPERSEDED.** This note was written in the cloud session without access to the
> local design work. `report/FACTS.md` and `design/` are authoritative; where they
> differ, they win. See `research/MASTER-REFERENCE.md` for the specific corrections.

**Design note — 29 Dec 2026. Supersedes v1.**
Requirements set by the team:
1. **Is she alive** — ideally via breathing, eating, or toilet use
2. **Is her environment degrading** — more humid, dustier/dirtier, hotter

---

## 1. The architectural move: split battery from mains

Breathing detection and air-quality sensing are both power-hungry. Forcing them onto
coin/AA power is what makes this design hard. The answer is to stop trying.

| | Placement | Power | Why |
|---|---|---|---|
| **Hub** | Living room / kitchen wall socket | **Mains** | Air quality + uplink. Needs power anyway to be the gateway. |
| **Bathroom node** | Doorway | Battery | Socket placement impractical |
| **Bed node** | Under mattress | Battery | Socket placement impractical |
| **Fridge node** | Fridge door | Battery | Trivial power draw |

The hub being mains-powered solves the VOC/particulate power problem outright, and it is
the LoRa/WiFi gateway the battery nodes report through. One device, two jobs.

---

## 2. Requirement 1 — is she alive

### Breathing — what actually works on battery

| Option | Cost | Verdict |
|---|---|---|
| **mmWave radar** (LD2410) continuous | $3–6 | ❌ 50–100 mA continuous. ~40 days on 2×AA. Dead on arrival. |
| **mmWave, PIR-gated** | $3–6 | ✅ See below |
| **Under-mattress piezo / BCG** | $2–5 | ✅ **Recommended** |
| Accelerometer alone | $0.80 | ⚠️ Gross movement yes, respiration unreliable |

**Under-mattress ballistocardiography (BCG)** is the right primary. A piezo film or strain
element under the mattress picks up the body's mechanical movement from breathing and
heartbeat. This is how commercial sleep sensors work. Duty-cycled sampling keeps it in the
hundreds-of-µA range, not tens of mA. It only works while she is in bed — which is
precisely when you want nightly confirmation that she is breathing.

**PIR-gated mmWave** is the clever fallback for out-of-bed hours. Run the PIR as the cheap
always-on gate; fire the mmWave for ~10 s only when PIR reports presence-without-motion, or
on a scheduled check. Six checks a night at 10 s each is ~1.3 mAh/day — around **6 years on
2×AA**. The expensive sensor runs for one minute a day instead of continuously.

### Eating

| Signal | Sensor | Cost | Note |
|---|---|---|---|
| Fridge opened | Reed switch | ~$0.10 | Zero idle draw. Best single proxy. |
| Kettle / stove / rice cooker | Thermistor or current sense | ~$0.50 | Heat event = cooking |
| Microwave use | Vibration/accel | ~$0.80 | Matters for delivered meals |

For a homebound senior on **Meals on Wheels**, cooking signals are weak — fridge and
microwave matter far more than the stove. Worth designing around delivered food as the
default case, not the exception.

### Toilet use

Already solved by the bathroom node: PIR occupancy + door reed + humidity. Optionally add a
**piezo on the cistern pipe** (~$1, interrupt-driven, near-zero idle) for discrete **flush
events** — a cleaner count than door openings, and it distinguishes a real toilet visit
from merely entering the room.

---

## 3. Requirement 2 — is the environment degrading

| Dimension | Sensor | Cost | Power |
|---|---|---|---|
| **Hotter** | AHT20 / SHT30 | ~$0.50 | ~20 µA duty-cycled |
| **More humid** | same part | — | — |
| **Dustier** | Sharp GP2Y1010AU0F or PMS7003 | $5–15 | 10–100 mA — **mains only** |
| **Dirtier (smell)** | SGP40 VOC | $3–4 | ~2.6 mA — **mains only** |

### The non-obvious point about "dirtier"

Dust is not what volunteers actually report. When a volunteer says a home has deteriorated,
what they describe is **smell, damp and clutter**. So:

- **VOC (SGP40)** captures the smell dimension — spoiled food, poor sanitation,
  incontinence, no ventilation. This is probably a **better squalor proxy than PM2.5.**
- **Humidity trend** captures damp and mould risk.
- **PM2.5** captures dust accumulation and is the weakest of the three for our purpose.

If budget forces a choice, **take VOC over particulate.**

Clutter and hoarding we cannot sense without a camera, and we are not putting one in. Be
honest about that limit rather than implying full environmental assessment.

### Heat specifically

Overnight *minimum* temperature is the figure to trend, not the daytime average. A rising
night-time floor in a Singapore flat means she has stopped using the fan — which is itself
a decline signal (cost avoidance, apathy, or inability to operate it) as well as a direct
heat-stress risk.

---

## 4. Consolidated bill of materials

| Node | Contents | Power | Est. cost |
|---|---|---|---|
| **Hub** | Temp/humidity, VOC, optional PM2.5, LoRa/WiFi gateway, optional mmWave | Mains | $12–18 |
| **Bathroom** | PIR, temp/humidity, door reed, optional flush piezo | 2×AA, 2–4 yr | $6–9 |
| **Bed** | Under-mattress piezo (BCG) + accelerometer | 2×AA, 2–4 yr | $5–8 |
| **Fridge** | Reed switch | Coin cell, 3–5 yr | $2–3 |
| | | **Total** | **~$25–38** |

### The $10 target is gone — say so plainly

v1 was ~$10 because it only measured door openings. Breathing detection and air quality are
genuinely more expensive capabilities. Three honest tiers:

- **Tier 1 — $8–11.** Bathroom node only. Toilet frequency, nocturia, shower detection.
  No liveness confirmation, no environment.
- **Tier 2 — $18–25.** Hub + bathroom + bed. Breathing at night, toilet, temp/humidity/VOC.
  **Meets both stated requirements.** Recommended.
- **Tier 3 — $30–38.** Adds fridge, flush piezo, PM2.5, mmWave. Full set.

---

## 5. Strategic caution on "is she alive"

Liveness detection moves us toward **emergency response** — which we deliberately stepped
away from, because the field is crowded and because **Thye Hua Kwan already runs an Alert
Alarm System** for vulnerable homebound seniors.

The distinction to hold in the pitch:

> AAS is a **panic button**: it fires when she presses it. We measure when she **doesn't**.

So frame liveness as the **safety floor beneath the product, not the product**. The thing
we sell is still *slow decline detected over weeks*. "She is alive and breathing" is the
reassurance that makes an operator comfortable deploying it — not the headline claim. If
liveness becomes the headline, we are competing with AAS and losing the decline story that
is actually defensible.

---

## 6. Open questions

- **Element14 SG volume pricing** — every figure above is order-of-magnitude, not a quote.
- **BCG through an HDB mattress** — foam thickness and bed type materially affect signal.
  Needs bench testing before we claim nightly breathing confirmation.
- **Shower humidity detection in 1–2 room HDB flats**, where the shower is over the toilet
  and ventilation is poor — the exact housing MOH named. Baseline humidity may be high
  enough to mask the spike.
- **Does she have a free wall socket?** The mains hub assumes one. Worth checking against
  real 1-room flat layouts.
