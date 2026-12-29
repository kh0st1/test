# Final BOM — exact parts, tight costs

> **SUPERSEDED.** This note was written in the cloud session without access to the
> local design work. `report/FACTS.md` and `design/` are authoritative; where they
> differ, they win. See `research/MASTER-REFERENCE.md` for the specific corrections.

**29 Dec 2026. Supersedes cost figures in all earlier notes.**
Basis: 1,000-unit order, LCSC-class sourcing. Still estimates, not quotes (both
distributors block automated access) — but part choices are now committed, so these can be
priced directly.

---

## 1. The cost driver nobody expects

Sensors are cheap. **Node overhead is not.** Every node carries ~$5.50–6.50 of fixed cost
regardless of what it senses:

| Fixed per node | Est. |
|---|---|
| MCU + LoRa radio | $3.00–3.40 |
| PCB | $0.35 |
| Enclosure | $0.95–1.10 |
| Battery holder | $0.35 |
| Passives, connectors | $0.45 |
| SMT assembly | $0.95–1.00 |
| **Overhead subtotal** | **$6.05–6.65** |

The sensors themselves are $0.20–3.80. **So the way to cut cost is to cut node count, not
sensor quality.** v3's three nodes were the problem, not the parts.

**v4 drops to two nodes.** In a 1–2 room HDB flat the bathroom doorway opens onto the living
space, so one node at that doorway can serve both bathroom occupancy *and* ambient
living-area air.

---

## 2. Node 1 — Bathroom doorway (collector + uplink)

| Function | **Exact part** | Est. @1k |
|---|---|---|
| MCU + LoRa SoC | **STM32WLE5JC** (or Ebyte **E77-900M22S** module) | $3.00–3.40 |
| Motion / occupancy | **AM312** PIR | $0.60–0.70 |
| Door state | reed switch + magnet (generic, e.g. **MKA-14103**) | $0.18–0.22 |
| Temp + humidity | **AHT20** | $0.40–0.50 |
| PCB, enclosure, holder, passives, assembly | — | $3.05–3.30 |
| **Subtotal** | | **$7.23–8.12** |

**Use the pre-certified module (E77) over the bare STM32WLE5JC.** It costs ~$0.40 more and
saves far more than that in IMDA radio certification, which a self-designed antenna would
require in full.

## 3. Node 2 — Bed

| Function | **Exact part** | Est. @1k |
|---|---|---|
| MCU + LoRa SoC | same as Node 1 (one firmware, one cert) | $3.00–3.40 |
| Breathing / BCG | **piezo film, e.g. TE Connectivity LDT0-028K** | $0.90–1.20 |
| Signal conditioning | op-amp (**MCP6001**) + passives | $0.45–0.55 |
| PCB, enclosure/strap, holder, passives, assembly | — | $2.95–3.25 |
| **Subtotal** | | **$7.30–8.40** |

**Accelerometer dropped.** The LDT0-028K piezo detects gross movement as well as
respiration, so the LIS3DH was redundant — saves ~$0.95 and a part.

## 4. Gateway — one per block

| | |
|---|---|
| LoRaWAN gateway | **RAK7268** or **Dragino LPS8v2**, $85–190 |
| Amortised over 50–100 flats | **$0.90–2.20/household** |
| Power | ~5 W, ~S$13/yr, **operator's supply** |

---

## 5. Totals

| Config | Contents | **Per household @1k** |
|---|---|---|
| **A — Core** | 2 nodes + gateway share | **$15.40–18.70** |
| **B — Core + gas** | A, with BME680 replacing AHT20 | **$18.70–22.40** |

### On the $15 target — straight answer

**Config A's floor is ~$15.40, and that is genuine.** But the top of the range is $18.70,
and planning to the floor is how hardware projects overrun. Three honest options:

1. **Quote "under $20 at 1,000 units, targeting $15 at 5,000."** Defensible, and volume
   genuinely moves it — at 5k the radio module and assembly both drop ~15–20%.
2. **Hit $15 hard with a satellite architecture:** give Node 2 a cheap transmit-only radio
   (**CMT2300A**, ~$0.80) instead of a second LoRa SoC, reporting to Node 1 as the only
   uplink. Saves ~$2.40 → **~$13.20–15.90**. Cost: a second RF design, a second
   certification, and two firmwares instead of one. **At 1k units I would not do this** —
   the NRE exceeds the savings. It becomes right at ~5k+.
3. **Accept ~$16–17 as the real number** and stop optimising. This is my recommendation.

**My recommendation: Config A, quoted as $16–18 at 1,000 units.** Tight enough to defend,
honest enough to survive a hardware-literate judge, and it does not depend on NRE you
haven't budgeted.

---

## 6. What Config A does and does not deliver

| Requirement | Delivered? | How |
|---|---|---|
| Is she alive — **breathing** | ✅ | LDT0-028K piezo, nightly |
| Is she alive — **toilet** | ✅ | AM312 + reed + humidity |
| Is she alive — **eating** | ⚠️ partial | Inferred from activity; no fridge node in Config A (+$2.50 to add) |
| Environment — **hotter** | ✅ | AHT20, overnight minimum trend |
| Environment — **more humid** | ✅ | AHT20, baseline trend |
| Environment — **dirtier** | ❌ | **Needs Config B (BME680, +$3.30)** |

**The "dirtier" requirement is what $15 costs you.** It is the only one of the six that
Config A cannot meet. If smell/squalor matters to the pitch, Config B at $19–22 is the
honest price; if it doesn't, Config A holds.

### Why BME680 over SGP40 for Config B

- Consolidates gas + temp + humidity into **one part**, replacing the AHT20 entirely
- **Forced mode is designed for duty-cycled operation** — which fixes the baseline-tracking
  problem I flagged against the SGP40, whose VOC Index algorithm expects continuous 1 Hz
  sampling
- One I2C device instead of two, less board area

---

## 7. Still to verify

- **Real price breaks** — Element14 SG for the prototype column, LCSC or a JLCPCB assembled
  quote for the 1k column. Part numbers above are specific enough to price directly.
- **LDT0-028K through a foam mattress** — the one component whose performance is unproven
- **LoRa penetration** from a common-area gateway into HDB flats, which sets whether the
  gateway amortises over 50 or 100 units
