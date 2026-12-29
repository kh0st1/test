# Node cost at scale — BOM breakdown

> **SUPERSEDED.** This note was written in the cloud session without access to the
> local design work. `report/FACTS.md` and `design/` are authoritative; where they
> differ, they win. See `research/MASTER-REFERENCE.md` for the specific corrections.

**29 Dec 2026. Supersedes the cost section of `sensor-redesign.md`.**

> ⚠️ **These are engineering estimates, not quotes.** Element14 SG refuses automated
> access (TLS fingerprint rejection) and LCSC renders prices client-side behind a blocked
> asset host. Nobody should put these on a slide as sourced figures until someone pulls
> them manually — see §5.

Basis: ~1,000-unit order, chip/module level, LCSC-class sourcing.

---

## 1. Hub — mains powered, living room

| Item | Part | Est. @1k |
|---|---|---|
| MCU + radio | ESP32-C3-MINI-1 | $1.40–2.00 |
| Temp + humidity | AHT20 | $0.35–0.60 |
| **VOC** | **SGP40** | **$2.80–3.80** |
| AC-DC supply | HLK-PM01 (5 V, 1 W) | $1.60–2.40 |
| PCB | 4-layer, 1k panel | $0.30–0.60 |
| Enclosure | injection moulded | $0.80–1.80 |
| Passives, connectors | — | $0.40–0.80 |
| SMT assembly | — | $0.80–1.50 |
| **Subtotal** | | **$8.45–13.50** |
| *+ PM2.5 (optional)* | *GP2Y1010AU0F* | *+$3.50–5.00* |

The SGP40 is the single most expensive component in the whole system. It is also what
delivers the "is the home getting dirtier" requirement.

## 2. Bathroom node — battery

| Item | Part | Est. @1k |
|---|---|---|
| MCU + BLE/sub-GHz | nRF52832 module | $1.80–2.80 |
| PIR | AM312 | $0.45–0.90 |
| Temp + humidity | AHT20 | $0.35–0.60 |
| Door reed + magnet | — | $0.12–0.30 |
| Battery holder | 2×AA | $0.25–0.50 |
| PCB + enclosure | — | $0.95–2.00 |
| Passives | — | $0.30–0.60 |
| Assembly | — | $0.70–1.30 |
| **Subtotal** | | **$4.92–9.00** |

## 3. Bed node — battery

| Item | Part | Est. @1k |
|---|---|---|
| MCU + radio | nRF52832 module | $1.80–2.80 |
| **Piezo / BCG element** | film or load cell | **$0.60–2.00** |
| Signal conditioning | op-amp + passives | $0.30–0.70 |
| Accelerometer | LIS3DH | $0.70–1.30 |
| Battery holder | 2×AA | $0.25–0.50 |
| PCB + enclosure/strap | — | $0.85–1.90 |
| Assembly | — | $0.70–1.30 |
| **Subtotal** | | **$5.20–10.50** |

The piezo range is wide because film sensors and load cells differ by 3×, and we have not
bench-tested which survives an HDB foam mattress.

## 4. Fridge node — battery

Reed + minimal BLE SoC + coin cell + enclosure: **$2.47–4.80**

---

## 5. Totals

| Tier | Contents | Est. @1k |
|---|---|---|
| **Minimum viable** | Hub + bathroom | **$13.40–22.50** |
| **Meets both requirements** | Hub + bathroom + bed | **$18.60–33.00** |
| **Full** | + fridge, PM2.5, flush piezo | **$26–43** |

**A correction to what I told you earlier:** I said $18–25 for the middle tier. The careful
breakdown puts it at **$18.60–33**. The top of that range is the honest number to plan
against, not the bottom.

### A note on "Tier 1, bathroom only"

It does not exist as a standalone. A battery node has no uplink — it needs either the hub
or a block-level LoRa gateway to reach the cloud. **Any configuration includes a gateway
cost.** Dropping the hub only works if you amortise a block-level gateway across many
households, which is the better architecture anyway and the same one that produces the
block-level risk aggregation.

---

## 6. What is NOT in these numbers

| Excluded | Why it matters |
|---|---|
| **IMDA equipment registration** | Radio equipment deployed in SG requires it. One-off, not per-unit, but real and must be budgeted. |
| Shipping + SG GST | ~10–20% on landed cost |
| Installation labour | Someone must enter the home and mount 2–3 devices |
| Battery replacement visits | 2–4 yr cycle; a recurring operational cost for the operator |
| Cloud / connectivity | Per-household per-month, not capex |
| Certification, tooling, moulds | Enclosure tooling alone is $3–8k one-off |

**Installed cost per household is meaningfully higher than BOM.** If the pitch quotes BOM
as the price, a judge with hardware experience will ask about the other six lines.

---

## 7. Prototype cost ≠ scale cost — important for the pitch

**Element14 / Farnell prices run roughly 2–4× LCSC for commodity sensors.** They are the
right supplier for a prototype — fast, local, reliable, properly documented — and the wrong
reference for a scale figure.

So quote **two separate numbers** and label them:

- **Prototype, Element14 SG, single units:** expect roughly **2–3× the figures above**
- **At scale, 1k+, LCSC-class sourcing:** the figures above

Conflating them is how hardware pitches lose credibility. Quoting the Element14 single-unit
price as the scale cost makes the product look unaffordable; quoting the scale cost as the
prototype price makes the team look naive.

---

## 8. To get real numbers

Element14 and LCSC both block automated access, so this needs a human:

1. Open `sg.element14.com`, search each part, read the **price-break table** (1 / 10 / 100 /
   500 / 1000) — screenshot it for the slide, since judges like a sourced table.
2. For scale, use **LCSC** or **JLCPCB's assembly quote** — JLCPCB will price the whole
   assembled board at 1k, which is more useful than summing parts.
3. For anything above ~5k units, request a **formal quote** from the distributor; published
   price breaks stop being representative.
