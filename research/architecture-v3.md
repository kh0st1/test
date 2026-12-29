# Architecture v3 — all-battery in the home, one gateway per block

> **SUPERSEDED.** This note was written in the cloud session without access to the
> local design work. `report/FACTS.md` and `design/` are authoritative; where they
> differ, they win. See `research/MASTER-REFERENCE.md` for the specific corrections.

**29 Dec 2026. Supersedes the hub design in `sensor-redesign.md` and `bom-at-scale.md`.**

Two corrections from the team:
1. The hub should be **one per block**, not one per household
2. **No load on the senior's electricity bill**

Both are right. v2 conflated two different functions into one box.

---

## 1. The error, and the fix

| Function | Must be | Why |
|---|---|---|
| **Uplink / gateway** | One per **block**, mains, common area | Radio aggregation point. Nothing to do with her home. |
| **Environment sensing** | One per **household** | You are measuring *her* air. It has to be inside her flat. |

v2 merged these into a mains hub inside the home. Wrong: the gateway doesn't belong in the
flat, and putting the air sensor on her mains was only ever a workaround for the power
budget.

**v3: everything inside the flat is battery. The only mains device is the block gateway,
sited in an HDB common area and powered by the operator or town council — not the senior.**

---

## 2. The electricity question, answered with numbers

Worth having this figure regardless, because a senior will ask:

| | |
|---|---|
| Hypothetical in-home hub | ~1 W continuous |
| Annual consumption | 8.76 kWh |
| SG tariff (~S$0.30/kWh) | **≈ S$2.60/year, about 22 cents a month** |

So the actual cost was never material. **But the instinct is still correct** — a senior on
Public Assistance who counts every cent may refuse a device that "uses my electricity" no
matter how small the number. Perception is the barrier, not the cents. Removing the
question entirely is worth more than winning the argument.

**Block gateway:** a LoRaWAN gateway draws ~5 W → ~44 kWh/yr → ~S$13/year, paid by the
operator, spread across every household on the block. Immaterial.

---

## 3. Can the VOC sensor actually run on battery?

This was the real blocker. The answer is yes, by duty-cycling.

**SGP40 continuous:** ~2.6 mA → hopeless on AA.

**SGP40 sampled every 30 min**, ~5 s awake including hotplate settling:

| | |
|---|---|
| Per sample | 2.6 mA × 5 s ≈ 13 mA·s |
| Per day (48 samples) | ≈ 0.17 mAh |
| Per year | **≈ 63 mAh** |

Against 2×AA at 2800 mAh, VOC sensing costs ~2% of the budget per year.

**Full living-room node budget:**

| Draw | Annual |
|---|---|
| VOC, duty-cycled | ~63 mAh |
| LoRa TX, ~24 packets/day | ~29 mAh |
| MCU sleep (~5 µA) | ~44 mAh |
| Temp/humidity | ~10 mAh |
| **Total** | **~146 mAh/yr** |

Theoretical life is well over a decade; **realistically 5–8 years** after self-discharge and
cold-start inefficiency. Comfortably beyond the 2–4 year target.

**Consider LiSOCl₂ primary cells** (ER14505, ~2400 mAh at 3.6 V, 10-year shelf life, ~$2–4)
paired with a hybrid supercapacitor for the LoRa TX pulse. That is what long-life industrial
IoT actually uses, and it suits a very low duty cycle better than alkaline.

### The honest caveat

Sensirion's **VOC Index algorithm expects continuous 1 Hz operation** to track its baseline.
Sampling every 30 minutes means not using it as designed — we would need our own baseline
tracking over days and weeks. For *relative trend* ("is this home's VOC drifting upward
over a month?") that should be adequate. For absolute readings it is not. **This needs
bench validation before we claim it.**

**Drop PM2.5.** The fan and heater are the genuine power hogs and cannot be duty-cycled into
a battery budget. VOC is the better squalor proxy anyway.

---

## 4. Revised architecture

### In the flat — all battery, no mains, no wiring

| Node | Sensors | Yields |
|---|---|---|
| **Bathroom** | PIR, temp/humidity, door reed | Toilet frequency, nocturia, visit duration, shower via humidity spike |
| **Bed** | Piezo BCG, accelerometer | Breathing, bed-exit time, time-in-bed, did-she-get-up |
| **Living room** | Temp/humidity, VOC (duty-cycled) | Heat trend, damp trend, squalor trend |
| *Fridge (optional)* | *Reed* | *Eating proxy* |

### On the block — one gateway

LoRaWAN gateway in a common area, operator-powered, serving every instrumented flat on the
block. This is also the aggregation point that produces the **block-level risk map** for
door-knocking teams — the same architecture serves both purposes.

---

## 5. Revised cost

| Node | Est. @1k |
|---|---|
| Bathroom | $4.92–9.00 |
| Bed | $5.20–10.50 |
| Living room (VOC) | $6.50–11.00 |
| **Three-node subtotal** | **$16.62–30.50** |
| *+ fridge node* | *+$2.47–4.80* |
| Block gateway, amortised (50–100 flats) | +$1–4 |
| **Per household** | **~$18–35** |

Still estimates, not quotes — see `bom-at-scale.md` §8. Roughly the same envelope as v2,
but now with **zero household electricity** and the gateway cost explicitly on the
operator's side of the line.

### What improved beyond cost

- No AC-DC module in the home → fewer failure modes, no mains isolation/safety
  certification for an in-flat device
- No dependence on a free wall socket, which 1-room flats may not have
- Nothing to unplug, and nothing a senior can be blamed for
- The "does it cost me anything to run?" conversation disappears

---

## 6. Open items

- **Bench-validate duty-cycled VOC baseline tracking** — the one real technical risk here
- **LoRa range into HDB flats** from a common-area gateway: reinforced concrete is hostile,
  and this determines how many flats one gateway truly covers, which drives the amortised
  cost
- Piezo BCG through a foam mattress — still untested
- Shower humidity detection where the shower is over the toilet
