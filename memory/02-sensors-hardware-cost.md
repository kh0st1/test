# Gotong — Sensors, Hardware, Costs and Regulatory Position

**Durable reference file. Written 26 December 2026.**

This file exists so that somebody with **no memory of this project and no access to the conversation that produced it** can pick up the hardware story in full: what is in the flat, why each part was chosen over the more obvious part, what it costs, what the figure leaves out, and what Singapore's radio regulator permits. It is deliberately longer and more detailed than the team report. Detail beats brevity here — this is an archive, not a summary.

**Sources this file is built from** (all inside `C:\Users\Chris Kevin Seelan\Gls\Hackathons\NYPxAlibaba Hackathon\`):
- `report\FACTS.md` — the project's declared single source of truth, sections 4 (sensors), 5 (costs) and 6 (regulatory)
- `report\05-sensors-and-cost.md` — the long-form written section
- `deck-photos\MANIFEST.md` — the photograph library

**Conventions used below**
- Every price and every regulatory claim carries its source URL.
- Anything **inferred** rather than read from a source is marked `[INFERRED]`.
- Anything **unverified or assumed** is marked `[ASSUMED]`.
- Part numbers and figures are reproduced exactly. Do not round them in later documents.

---

## Contents

1. [Dates, currency and what "sourced" means here](#1-dates-currency-and-what-sourced-means-here)
2. [Glossary — every technical term, explained once](#2-glossary--every-technical-term-explained-once)
3. [What physically goes into a flat](#3-what-physically-goes-into-a-flat)
4. [Node A — the front door](#4-node-a--the-front-door)
5. [Node B — the toilet door, and why it replaced the fridge](#5-node-b--the-toilet-door-and-why-it-replaced-the-fridge)
6. [Node C — the optional radar node, and the rule that must never be blurred](#6-node-c--the-optional-radar-node-and-the-rule-that-must-never-be-blurred)
7. [The part-by-part choices, with the judgement attached](#7-the-part-by-part-choices-with-the-judgement-attached)
   - 7.1 [AHT20 over Sensirion SHT40](#71-aht20-over-sensirion-sht40)
   - 7.2 [DRV5032 Hall sensor over a reed switch](#72-drv5032-hall-sensor-over-a-reed-switch)
   - 7.3 [PY32F002 microcontroller over the STM8L051](#73-py32f002-microcontroller-over-the-stm8l051)
   - 7.4 [VG4455 radio over the SYN115](#74-vg4455-radio-over-the-syn115)
   - 7.5 [CR2032 coin cell over two AA lithium cells](#75-cr2032-coin-cell-over-two-aa-lithium-cells)
8. [What was deliberately excluded, and why](#8-what-was-deliberately-excluded-and-why)
9. [The ambient light sensor, and the claim that was retired with it](#9-the-ambient-light-sensor-and-the-claim-that-was-retired-with-it)
10. [The battery-life rule, explained for a non-engineer](#10-the-battery-life-rule-explained-for-a-non-engineer)
11. [Calculated versus claimed — the 8 / 4–6 / 3–5 year distinction](#11-calculated-versus-claimed--the-8--46--35-year-distinction)
12. [Costs, complete](#12-costs-complete)
    - 12.1 [Per household at both quantities](#121-per-household-at-both-quantities)
    - 12.2 [Every priced part, with MPN, code, price and URL](#122-every-priced-part-with-mpn-code-price-and-url)
    - 12.3 [The box costs more than the brains](#123-the-box-costs-more-than-the-brains)
    - 12.4 [Everything excluded from the figure](#124-everything-excluded-from-the-figure)
    - 12.5 [The biggest hole — unpriced cells and magnets](#125-the-biggest-hole--unpriced-cells-and-magnets)
    - 12.6 [Brokered supply, and which brokered part sits where](#126-brokered-supply-and-which-brokered-part-sits-where)
    - 12.7 [The LCSC dependency and stock depth](#127-the-lcsc-dependency-and-stock-depth)
    - 12.8 [The gateway, and why its real cost is recurring](#128-the-gateway-and-why-its-real-cost-is-recurring)
    - 12.9 [Prototype costs — do not build from components](#129-prototype-costs--do-not-build-from-components)
13. [The regulatory position, in full](#13-the-regulatory-position-in-full)
    - 13.1 [Band, sub-band, power ceiling, duty cycle](#131-band-sub-band-power-ceiling-duty-cycle)
    - 13.2 [Licence exemption and its legal instrument](#132-licence-exemption-and-its-legal-instrument)
    - 13.3 [Shared and unprotected — the amateur allocation](#133-shared-and-unprotected--the-amateur-allocation)
    - 13.4 [Selling: dealer's licence and ESER registration](#134-selling-dealers-licence-and-eser-registration)
    - 13.5 [The fallback band](#135-the-fallback-band)
    - 13.6 [60 GHz](#136-60-ghz)
    - 13.7 [Claims that must never be made](#137-claims-that-must-never-be-made)
    - 13.8 [The one question still open, and who to ask](#138-the-one-question-still-open-and-who-to-ask)
    - 13.9 [The engineering consequence of a 10 mW ceiling](#139-the-engineering-consequence-of-a-10-mw-ceiling)
14. [The verification trap in the IMDA specification](#14-the-verification-trap-in-the-imda-specification)
15. [The photograph library — an asset worth recording](#15-the-photograph-library--an-asset-worth-recording)
16. [Quick answers to the questions this will be challenged with](#16-quick-answers-to-the-questions-this-will-be-challenged-with)
17. [What this file does not contain](#17-what-this-file-does-not-contain)

---

## 1. Dates, currency and what "sourced" means here

**Every LCSC component price in this file was read from a live product page on 26 December 2026.** Prices are in **US dollars**, **excluding GST** and **excluding shipping**.

**Exchange rate used throughout: 1 USD = 1.29887 SGD.** Source: exchangerate-api.com, timestamped **26 December 2026, 00:02 UTC**.

Two consequences a future reader must hold on to:

- **The prices will have drifted.** Anything quoted here is a snapshot of one day. Before reusing a figure in front of anybody, re-open the URL. Component pricing on LCSC moves with stock and with pack quantity.
- **"Sourced" means a live product page with a URL.** In this project, a price that cannot be opened in a browser is not a sourced price — it is an assumption, and it is labelled as one. That rule is why some odd-looking choices were made (see the Hall sensor, §7.2): the cheaper part was rejected not because it was worse but because **no citable price page existed for it**.

**Which numbers are solid:** the LCSC and element14 component prices. Read from live pages, with URLs, on a dated FX rate.
**Which are not:** everything in §12.4 and §12.5 — the exclusions and the unpriced items.

---

## 2. Glossary — every technical term, explained once

Read this once and the rest of the file is plain English.

| Term | Plain meaning |
|---|---|
| **Reed switch** | Two thin metal strips sealed inside a small glass tube. Bring a magnet near and the strips are physically pulled together, closing the circuit; take the magnet away and they spring apart. Put the magnet on the door and the switch on the door frame: door shut = circuit closed, door open = circuit open. It is purely mechanical and **uses no power at all** when nothing is moving. |
| **Hall sensor** | A tiny chip that does the same job electronically — it *senses* a magnet instead of being physically pulled by one. No moving parts, so there is nothing to wear out or stick. The trade is that it needs a constant trickle of power to stay awake and watching. |
| **Hall effect** | The physical principle the chip uses: a magnetic field pushes the flow of electricity sideways inside a material, and that sideways push can be measured. Named after Edwin Hall. It is why a magnet can be detected without anything moving. |
| **mmWave** | Short for *millimetre-wave radar*. The device emits a very high-frequency radio signal and listens for the echo coming back. Tiny movements — a chest rising and falling as somebody breathes — change the echo. **It sees movement without seeing a picture.** No lens, no image, nothing recognisable about a person. |
| **Duty cycle** | The share of time a radio is actually transmitting, expressed as a percentage. A sensor sending two short messages a day is transmitting for a fraction of a second out of 86,400 — a very low duty cycle. Regulators cap duty cycle to stop one device hogging a shared band. |
| **e.r.p.** (effective radiated power) | How strong the signal is **once it actually leaves the antenna** — not how much power the chip burns internally. Regulators cap the number that reaches the air. **The same hardware can pass or fail depending on which antenna is bolted to it.** |
| **e.i.r.p.** | A closely related measure used for some bands (it is referenced to a theoretical point-source antenna rather than a simple dipole). The important point for this project: **e.r.p. and e.i.r.p. are different numbers for the same transmitter and must never be swapped.** The 433 MHz limit here is stated in e.r.p.; the 60 GHz limit is stated in e.i.r.p. |
| **Conducted power** | The power measured at the chip's output pin, *before* the antenna. Always a different number from e.r.p. Quoting conducted power where the regulation asks for e.r.p. understates what actually goes into the air. |
| **Microcontroller** | The cheap little "brain" chip. It wakes up, reads the sensor, tells the radio to send, and goes back to sleep. In this design it does almost nothing — which is the whole reason a very cheap one is sufficient. |
| **MPN** | Manufacturer's Part Number — the exact code the chip's maker stamps on it. The only unambiguous way to name a part. |
| **LCSC code** | The stock-keeping code at LCSC, the Chinese component distributor this costing is built on. Format `C` followed by digits. |
| **Brokered supply** | A part the distributor does **not** hold in its own warehouse. The distributor sources it from a third party on demand. LCSC calls this its "Other Suppliers" channel, and its own page carries the warning *"price and lead time need to be re-confirmed."* A brokered price is an indication, not a quotation. |
| **Reservoir capacitor** | A small local energy store on the circuit board. It charges slowly from the battery and then dumps its charge quickly when the radio transmits, so the battery does not have to supply the sudden surge itself. |
| **Derating** | Deliberately discounting a theoretical figure to allow for real-world losses — self-discharge, temperature, cells not delivering their full rated capacity. Battery arithmetic is always derated before it is believed. |
| **Gateway** | A mains-powered box in the block (not in the flat) that listens for the battery nodes' short radio messages and relays them onward over the internet. |
| **Backhaul** | The internet connection out of the block — the link from the gateway to the servers. It is a recurring monthly cost. |
| **HDB** | Singapore's Housing and Development Board — public housing. "An HDB block" is a public housing apartment block, built of concrete, which is the material the radio has to get through. |
| **VOC** | Volatile organic compounds — airborne chemicals. Measured by a class of air-quality sensor. |
| **PCB** | Printed circuit board — the green board the chips are soldered to. |
| **GST** | Goods and Services Tax. Singapore's rate at the time of writing: **9%**, payable on import. |

---

## 3. What physically goes into a flat

**Two battery-powered sensor nodes inside the flat. One mains-powered gateway in the block, shared across 50–100 flats.** A third node exists but is optional and is not standard.

| Node | Where it goes | Power | What is in it | What it tells you |
|---|---|---|---|---|
| **Node A** | The front door | Battery (CR2032 coin cell) | Magnetic door sensor + magnet (**DRV5032 Hall-effect sensor**) + **AHT20** temperature and humidity sensor | Did she go out today. Is the flat dangerously hot, or persistently damp. |
| **Node B** | The toilet door | Battery (CR2032 coin cell) | Magnetic door sensor + magnet — **the same part as Node A** | Is she up and moving about. |
| **Node C** | A room where a concern already exists | **Mains** | mmWave presence module, **HLK-LD2410C class** | Somebody is in the room and has **stopped moving**. |

**How both doors are sensed, identically:** the **magnet goes on the door**, the **sensor goes on the frame**. Opening the door moves the magnet away from the sensor, and that change is the event. Nothing is detected while the door sits still — which is exactly what makes it cheap in power terms.

**Node C is not in the per-household cost figure** and is not part of a standard install. It is offered only where a concern has already been established.

### What the senior has to do

**Nothing.** Nothing to install, nothing to charge, nothing to wear, nothing to learn. **One twenty-minute fitting visit, once**, by whoever enrols her. Her daughter installs the phone app; the team fits the sensors; the senior installs nothing. This is a deliberate design constraint, not a convenience — it is why wearables were excluded (§8).

---

## 4. Node A — the front door

**Placement:** magnet on the front door leaf, Hall sensor on the door frame. The temperature/humidity sensor rides on the same small board, inside the same enclosure, mounted on the wall beside the door.

**What it tells you — two distinct signals from one box:**

1. **Did she go out today.** Door openings over a day, compared against her own established baseline. The system learns that baseline over roughly two weeks at enrolment. The useful observation is not "the door opened" — it is "the door stopped opening in a way it never used to."
2. **Is the flat dangerously hot, or persistently damp.** Temperature above roughly **32–35 °C**, or relative humidity above roughly **70–80 %RH**. These thresholds matter enormously for the sensor choice (§7.1): they are deliberately blunt.

**Parts in Node A:** PY32F002 microcontroller, VG4455 433 MHz transmitter, DRV5032 Hall sensor, AHT20 temperature/humidity sensor, MY-2032-16 coin cell holder, CR2032 cell, door magnet, 30 × 25 mm 2-layer PCB, Hammond 1551V1BK ABS enclosure.

---

## 5. Node B — the toilet door, and why it replaced the fridge

**Placement:** magnet on the toilet door, Hall sensor on the frame. **The same DRV5032 part as Node A** — one part number covers both nodes, which simplifies both the bill of materials and the firmware.

**What it tells you:** is she up and moving about. Toilet-door openings are a direct read on whether somebody is getting out of bed and moving around the flat during the day.

### Why the toilet door replaced the fridge — in full

**An earlier version of this design watched the fridge door.** It was changed, and the reason is one sentence long:

> **People use the toilet several times a day, with far more regularity than they open a fridge.**

The longer version matters because it is a general principle this project leans on repeatedly:

- **Regularity is what makes a signal useful.** What you are looking for is a *pattern you can see breaking*. A signal only becomes informative when its normal shape is stable enough that a change stands out against it.
- **Fridge use is erratic by nature.** Somebody might shop once a week and barely open the fridge for three days. Somebody might graze all day. The same person varies hugely week to week. So a quiet fridge means very little — the false-alarm rate would be high and the detection would be late.
- **Toilet use is near-involuntary and near-daily.** A toilet door that stops opening is a much sharper event, because the normal rate is high and consistent.

**Same part, same cost, strictly better signal.** The change cost nothing and improved the design — which is why it was made.

---

## 6. Node C — the optional radar node, and the rule that must never be blurred

**What it is:** an **mmWave presence module, HLK-LD2410C class**, **mains powered**. It cannot run on a coin cell — radar has to keep looking, continuously, which is exactly the thing §10 says kills batteries.

**What it actually does:** it tells you that **somebody is in the room and has stopped moving.** That is all it does.

### The blind spot it closes

This is the reason it exists, and it is a genuine one:

> **A door sensor — or a plain motion sensor — seeing *no* motion cannot tell the difference between sleeping and unconscious.**

Both look identical to a device that only reports movement: nothing is happening. Radar can detect **breathing-scale movement**, the rise and fall of a chest, where a motion sensor sees absolutely nothing. That is a narrow gain, but it is a real one, and it is exactly the gap the two door nodes cannot fill.

Because the gain is narrow and the node needs mains power and a wall socket, **it is offered only where a concern has already been established** — not as part of the standard install.

### The hard rule: this is NOT fall detection

**It is not fall detection, and it must never be called that. In any deck, any demo, any conversation.**

Cheap radar gives **presence** and **movement**. Nothing more.

**Why the distinction is a rule and not a nuance.** If the word "fall detection" is used, a coordinator hears *the system will tell me when she falls*, and will then rely on it to do something it cannot do. **The failure is silent** — nobody finds out the feature was never there until the day it was needed. And **it lands on a senior**, not on the team. Overclaiming a safety feature is worse than not having the feature at all, because not having it leaves the existing human checks in place.

**The required phrasing, everywhere: "presence and stopped-movement."** Never "fall detection."

### What real fall detection would cost, and why it is less reliable than it sounds

- **A dedicated module — Seeed MR60FDA2 class — costs S$25–35.** That is **three to four times the entire per-household hardware budget**, for a single node, in a design whose whole argument is that it comes in under ten dollars.
- **And the honest note that must travel with that figure: actual fall-detection modules are less reliable in practice than their marketing implies.** So the trade is not "spend more, get certainty." It is "spend four times the budget, and still have to hedge the claim." That is why the money was not spent.

`[INFERRED]` The sources do not give a measured accuracy figure for the MR60FDA2 or any competitor — the reliability caution is stated as a general judgement, not as a benchmarked result. Treat it as the team's engineering view, not as a cited statistic.

---

## 7. The part-by-part choices, with the judgement attached

This is the most valuable material in the file. Somebody will ask **"why that sensor and not a better one?"** — so each choice below is recorded with three things: **the price difference, the capability difference, and the judgement about why the difference does or does not matter in this application.**

Every one of these is a cheap part chosen over a more capable part. In each case the reasoning is specific to *this* application; none of them generalises to "cheap is fine."

### 7.1 AHT20 over Sensirion SHT40

*(temperature and humidity, Node A)*

| | **AHT20** (chosen) | SHT40 (rejected) |
|---|---|---|
| Maker | Aosong (Guangzhou Aosong Electronics) | Sensirion |
| Humidity accuracy | ±2 %RH | ±1.8 %RH |
| Temperature accuracy | ±0.3 °C | ±0.2 °C |
| Price | **S$0.56** | S$1.98 |
| Price difference | — | **3.5× more expensive** |

**Price source:** LCSC code **C2757850**, **US$0.4335 at 1,000 units**, read 26 December 2026 — <https://www.lcsc.com/product-detail/C2757850.html>

`[INFERRED]` The S$0.56 figure is US$0.4335 × 1.29887 = S$0.563. The SHT40's S$1.98 is quoted in the sources without its own URL — **it is the one price in this comparison that is not separately sourced.** Re-source it before putting it on a slide.

**The judgement — three layers, and the third is the one that wins the argument:**

1. **The thresholds are blunt.** What this sensor is for is detecting a flat above roughly **32–35 °C**, or above roughly **70–80 %RH**. **A 0.1 °C difference in sensor accuracy is irrelevant when the question is "is this flat over 33 degrees."** The precision being paid for is precision nobody will ever read.

2. **There is a far bigger error source than either chip.** The sensor sits **inside a plastic box, on a wall**. Two things then shift the reading by **1–3 °C**: self-heating inside the sealed enclosure, and where on the wall the box happens to be mounted (sun, draught, height, proximity to a kitchen). **That swamps the 0.1 °C difference between the two chips entirely.**

3. **Therefore: paying 3.5× to improve the smallest error in the chain is the wrong purchase.** The money would buy an improvement that is invisible underneath a much larger error that was not addressed. If accuracy ever genuinely matters here, the fix is mounting and enclosure design, not a better chip.

**Honest reservation — say it out loud, do not let somebody else find it:** **Aosong publish less long-term drift data than Sensirion do.** We know how accurate the AHT20 is out of the box. We know considerably less about how it behaves after three years on a wall in a humid flat. That is a real gap in the argument and it should be conceded when raised, not defended.

### 7.2 DRV5032 Hall sensor over a reed switch

*(door sensing, in **both** Node A and Node B)*

| | **DRV5032 Hall** (chosen) | Cheapest reed switch on element14 (rejected) | Bare glass reed, Chinese supply chain |
|---|---|---|---|
| Price | **S$0.26** | S$0.73 | **genuinely cheaper than either** |
| Price difference | — | **about 3× more** | — |
| Idle power draw | about **0.5–1 µA, continuously** | **zero** | zero |
| Citable volume price page? | **Yes** | Yes | **No — this is why it was not used** |

**Price source:** LCSC code **C3716300**, **US$0.1967 at 1,000 units**, read 26 December 2026 — <https://www.lcsc.com/search?q=DRV5032>

Note that this URL is a **search** page, not a product page, unlike the other LCSC links. `[INFERRED]` That is almost certainly because the DRV5032 is a brokered line (§12.6) and brokered items on LCSC may not resolve to a stable product-detail URL. If the link needs to be made more solid, this is the one to re-check first.

**The judgement — this one is counter-intuitive and has two parts:**

**Part one: the electronic part is cheaper than the mechanical one.** That is backwards from intuition — a chip beating two bits of metal in a glass tube on price. It is true at citable prices, by about 3×.

**Part two, and this is the part that is really a judgement about evidence rather than about engineering: a bare glass reed from the Chinese supply chain genuinely is cheaper than either.** It was still not used, because **no public volume price page exists for one.** A number that cannot be opened in a browser cannot be put on a slide and defended under questioning. **The Hall is the defensible figure, so the Hall is what the costing uses.**

This is worth preserving as a method, not just a decision: *the costing is built out of prices that survive being checked, even where a cheaper unverifiable option exists.* The effect is that the headline figure is slightly **pessimistic**, which is the right direction for it to err in.

**The Hall's only real disadvantage, and why it does not matter:** the Hall **never fully stops drawing power** (about 0.5–1 µA, continuously), where a reed draws literally nothing. The battery arithmetic in §10–§11 shows that **0.5–1 µA is lost in the noise next to the 17 mA transmit bursts**. A microamp is a thousandth of a milliamp; the radio pulls 17 milliamps. The standby draw of the door sensor is not the thing that empties the cell.

> **The short answer, if asked in the room:** *"Both do the same job — detect a magnet moving away as the door opens. We costed the Hall sensor because it is about three times cheaper at prices we can actually cite, and its sub-microamp standby draw is irrelevant next to the radio."*

### 7.3 PY32F002 microcontroller over the STM8L051

*(the "brain" chip, in both battery nodes)*

| | **PY32F002BL15S7TU** (chosen) | STM8L051 (rejected) |
|---|---|---|
| Price @ 100 units | **S$0.16** | S$1.10 |
| Price difference | — | **roughly 7× more** |
| Capability for this job | sufficient | sufficient |

**Price source:** LCSC code **C49424671**, **US$0.0920 at 1,000 units**, read 26 December 2026 — <https://www.lcsc.com/product-detail/C49424671.html>

`[INFERRED]` Note the two quantities in play: the comparison table is at **100 units** (S$0.16 vs S$1.10) while the sourced LCSC figure is at **1,000 units** (US$0.0920 ≈ S$0.12). The STM8L051's S$1.10 is not separately sourced with a URL. Re-source it if challenged.

**The judgement — and the point is that there is no capability argument to make:**

The job this chip does is: **wake up, read a sensor, send a short message, go back to sleep.** Twice a day. That is the entire workload. There is no computation, no storage, no interface, no timing precision requirement worth naming.

**The STM8L is the part engineers reach for out of habit.** It is a well-known, well-supported, perfectly good low-power microcontroller, and that familiarity is its whole advantage here. **It is not doing anything the PY32 cannot do for this workload.**

> **Seven times the price for the same job is just the cost of habit.**

`[INFERRED]` The sources record no reservation about the PY32 — no note about documentation quality, toolchain maturity, or second-sourcing. A future reader should treat the absence as *not investigated* rather than as *checked and clean*. Realistically, a very cheap Chinese microcontroller carries more toolchain and documentation friction than an ST part, and that cost lands on development time rather than on the bill of materials. **This is this file's inference, not a recorded finding.**

### 7.4 VG4455 radio over the SYN115

*(433 MHz transmitter, in both battery nodes)*

**Price source:** LCSC code **C20539413**, **US$0.0852 at 1,000 units**, read 26 December 2026 — <https://www.lcsc.com/product-detail/C20539413.html>

**The judgement — this one is pure availability, not a trade-off:**

- **The SYN115 is not stocked by LCSC.** That is the reason, and it is the whole reason. A part the distributor does not carry is not a part, however good it is on paper.
- **The VG4455 is the same architecture** — integrated frequency control (PLL) and integrated amplifier, needing **no external crystal and no external resonator**. That is a second, smaller benefit: it **removes parts from the board**, which removes cost, board area and assembly steps beyond the chip's own price.

**This is a substitution, not an upgrade or a compromise.** If somebody asks "why not the SYN115, that's the standard one" the answer is simply that it could not be bought through the one channel this budget depends on.

**The 17 mA transmit current belongs to this part** and is the single most consequential electrical number in the whole design — see §11.

### 7.5 CR2032 coin cell over two AA lithium cells

*(power, both battery nodes)*

| | **CR2032 coin cell** (chosen) | 2 × AA lithium (rejected) |
|---|---|---|
| Capacity | **220 mAh** | far more |
| Energy needed per node | **about 27 mAh per year** | same |
| Life — **what the arithmetic gives** | **~8 years nominal; 4–6 years once derated** `[ASSUMED — on paper, nothing measured]` | removes all doubt |
| Life — **what we claim publicly** | **3–5 years** (deliberately lower) | — |
| Holder price | **S$0.0566 ≈ S$0.07** | **S$1–2 for the holder alone** |
| Cells | `[ASSUMED]` S$0.30 — **unpriced from any source** | several dollars |
| Verdict | **fits the budget** | **breaks the S$10 budget on its own** |

**Holder price source:** LCSC code **C2902340**, MPN **MY-2032-16**, **US$0.0566 at 1,000 units** — <https://www.lcsc.com/product-detail/C2902340.html>

**The judgement:**

Each node needs about **27 mAh per year**. A CR2032 holds **220 mAh**. 220 ÷ 27 ≈ 8. **The arithmetic is comfortable** — not marginal, comfortable, with room for the derating that follows.

**Two AA cells would remove every doubt about battery life.** That is genuinely attractive; battery anxiety is the most common objection this kind of product meets. But **the holder and the cells together cost more than the entire electronics budget for the node.** The holder alone is S$1–2 against S$0.07, and the cells themselves are several dollars.

> **That is the whole trade: certainty about batteries, or a product that costs under ten dollars. Not both.**

And the budget target is not arbitrary — it is the thing that makes the pitch work at all, because the buyer is a non-profit multi-centre operator deploying across thousands of clients. **2×AA breaks the S$10 budget on its own**, before a single other part is counted.

**The engineering condition attached to the coin cell is mandatory and is recorded in §11. Do not separate the choice from the condition.**

---

## 8. What was deliberately excluded, and why

| Left out | Why |
|---|---|
| **Camera** | **Dignity** — first reason, and the one that would still hold even if the physics worked. And **physics**: a camera is a continuous-power device, so it **cannot run on a coin cell at all**. |
| **Microphone** | **Same two reasons, in the same order.** Dignity first, physics second. |
| **Wearable** | It requires her **to wear it and to charge it** — both of which violate the "nothing to install, charge, wear or learn" constraint. And the signal is poor: **when a wearable reports nothing, you cannot tell whether she is in trouble or whether it is sitting on the dresser.** **Non-wear is ambiguous, and ambiguity is precisely the thing this system exists to remove.** A sensor whose silence has two completely different meanings is close to useless as a safety signal. |
| **Air quality — VOC, gas, particulate** | **This one is physics, not preference.** A **gas sensor works by heating an element**. A **particulate sensor works by pulling air through with a fan**. Both draw **milliamps continuously**. That is **mains-only**, full stop. **This is precisely why "air quality on battery" does not work** — it is not a budget decision and not a design preference, it is a physical one. No firmware, no duty-cycling trick and no better chip gets around a heater or a fan. |
| **Ambient light sensor** | **Dropped from the costed design.** See §9 — a claim was retired with it. |

**Why the distinction between "dignity" and "physics" is worth preserving:** a dignity exclusion is a choice, and choices can be revisited under pressure from a buyer who wants cameras. A physics exclusion cannot be revisited at all. Being able to say which is which, instantly, is what stops the team conceding the wrong one in a meeting. For the camera and microphone **both** reasons apply, which is the strongest position; for air quality the reason is **only** physics, and saying "we chose not to" there would be a weaker and less accurate answer than "it cannot be done on a battery."

---

## 9. The ambient light sensor, and the claim that was retired with it

**The ambient light sensor was dropped from the costed design.**

**And the claim that went with it was removed at the same time: that a dark flat at night indicates a power cut.** It was removed **because it was no longer true** — with no light sensor in the design, nothing in the system can observe darkness, so nothing in the system can infer a power cut.

**Do not put it back.** Not the sensor casually, and especially not the claim. The claim is the dangerous half: it is the kind of line that survives in a deck long after the hardware it described was deleted, and it then sits there as a capability the product does not have.

`[INFERRED]` The sources state that the sensor was dropped and that the claim went with it, but **do not record why the sensor itself was dropped** — whether on cost, on signal value, on enclosure/mounting difficulty (a light sensor needs a window in the box, which an opaque ABS enclosure does not have), or on the weakness of the inference itself (a dark flat at night is also what somebody asleep with the lights off looks like). **That reasoning is not preserved anywhere in the sources.** If it matters, it has to be re-derived.

**The general lesson this is an instance of, and the reason it is recorded at this length:** *when a component leaves the design, every claim that depended on it has to leave with it, in the same edit.* The deletion is not finished when the part is removed from the bill of materials. This is the one documented case in this project of that discipline being applied — treat it as the template.

---

## 10. The battery-life rule, explained for a non-engineer

This is the single idea that explains why some sensors last years and some last months. A non-engineer can hold it in their head, and it answers most hardware objections before they are made.

**A sensor that lasts years is one of exactly two kinds:**

1. **It draws nothing until something happens.** A door contact closes; that closure itself is what wakes the chip. Between events it costs nothing, because nothing is running. *(The door sensors.)*
2. **It can be read at intervals and then put back to sleep.** Check the temperature, go back to sleep for an hour. The sensor is switched off for almost all of its life. *(The temperature/humidity sensor.)*

**A sensor that must sense *continuously* lasts months, not years.** There is no clever firmware that escapes this. A radar, a gas sensor, a camera, a microphone — **all of them have to keep looking, so all of them need mains power.** That one sentence explains Node C's power cable and the entire exclusion list in §8 at the same time.

**And the part people get wrong:**

> **At two messages a day, the radio usually consumes more than the sensor does.**

**The thing that drains the battery is not the measuring. It is the telling.**

Two consequences follow directly, and both are load-bearing elsewhere in this file:

- It is **why the Hall sensor's continuous 0.5–1 µA is irrelevant** (§7.2) — it is lost in the noise next to the 17 mA transmit bursts. A microamp against seventeen thousand microamps.
- It is **why the design sends so little**. Battery life in this product is governed almost entirely by how often it opens its mouth, so the architecture is built around sending summaries, not streams. **The cheapest way to buy battery life is to transmit less**, and that is a software decision, not a hardware one.

---

## 11. Calculated versus claimed — the 8 / 4–6 / 3–5 year distinction

**This is a rule, not a rounding. Do not "correct" a deck upward.**

| | Figure | Status |
|---|---|---|
| Nominal, straight division (220 mAh ÷ 27 mAh/yr) | **~8 years** | **arithmetic only** |
| **Once derated** | **4–6 years** | **estimate, on paper** |
| **What we claim publicly** | **3–5 years** | **the figure for slides and conversations** |

**Why the public number is lower than the calculated one — two reasons, both honest:**

1. **Nothing has been built or measured.** There is **no node on a bench anywhere with a cell in it.** The 4–6 figure is a calculation, not an observation, and the project's own honesty rules require calculated figures to be labelled and discounted.
2. **The 4–6 figure assumes the voltage-droop problem described below is already solved — which it is not yet.** So 4–6 is not merely unmeasured, it is conditional on an engineering task that has not been done.

**So: quote the calculation inside the team; quote 3–5 on a slide.**

> **The principle, which is worth considerably more than this one number: a figure you can raise after testing is worth more than one you have to walk back.** Claiming 4–6 and later measuring 4 means publicly retreating. Claiming 3–5 and later measuring 5 means arriving with good news. **The same move applies anywhere else in this project where a number is calculated rather than observed.**

**If asked how confident we are, the full honest answer is three parts, in this order:**
1. the calculation gives 4–6 years;
2. we claim 3–5 until somebody measures it;
3. and here is the engineering condition that has to hold —

### The engineering condition attached to the coin cell — do not drop it

**The radio pulls 17 mA while transmitting**, and **a coin cell has high internal resistance**, which makes its voltage sag under that kind of sudden pull. Put plainly: a CR2032 is a long-distance runner, not a sprinter. It is excellent at delivering a trickle for years and poor at delivering a surge for a few milliseconds. 17 mA out of a CR2032 is a surge.

Two things follow, and both are requirements, not suggestions:

1. **The design needs a reservoir capacitor** — a small local energy store that charges slowly from the cell and then supplies the transmit burst itself, instead of the cell doing it directly.
2. **It must be bench-tested against an aged cell, not a fresh one.** A fresh cell has lower internal resistance and will sail through a test that a four-year-old cell fails. **A fresh-cell test proves nothing about year four.** Internal resistance rises as a cell depletes, so the hardest moment for the circuit is near the end of life — exactly where the claim is being made.

`[INFERRED]` The sources do not record a chosen capacitor value, a measured internal-resistance figure for the specific cell, or a minimum operating voltage for the VG4455. All three would be needed to actually size the reservoir capacitor. **Nothing in this project has sized it.**

---

## 12. Costs, complete

### 12.1 Per household at both quantities

**All LCSC prices read from live product pages on 26 December 2026. USD, excluding GST and shipping. Converted at 1 USD = 1.29887 SGD (exchangerate-api.com, 26 December 2026 00:02 UTC).**

| | **@100 units** | **@1,000 units** |
|---|---|---|
| Electronics, PCB, machine assembly | S$2.78 | **S$2.21** |
| Two enclosures | S$4.10 | S$4.10 |
| Cells and magnets *(unpriced — assumed figures)* | S$0.80 | S$0.80 |
| **Per household** | **≈ S$7.68** | **≈ S$7.11** |

**What this covers:** the **two battery nodes** (Node A and Node B) for one household. **Node C is not in it.** The gateway is not in it (§12.8).

**Observations a future reader should not have to re-derive:**
- **The enclosure cost does not fall with quantity.** S$4.10 at both 100 and 1,000 units — catalogue enclosures are priced flat at these volumes. All of the S$0.57 saving between the two columns comes from the electronics.
- **The electronics are already most of the way down their cost curve.** S$2.78 → S$2.21 is a 20% reduction for a 10× increase in quantity. Going to 10,000 units would not transform this number; **changing the enclosure would** (§12.3).
- **Two of the three lines are not solid.** Only the first line is built from sourced prices. The enclosure is sourced but is a catalogue retail price, and the third line is entirely assumed.

### 12.2 Every priced part, with MPN, code, price and URL

**At 1,000 units, read 26 December 2026.**

| Part | MPN | Distributor code | Price each | Source URL |
|---|---|---|---|---|
| Microcontroller | **PY32F002BL15S7TU** | LCSC **C49424671** | **US$0.0920** | <https://www.lcsc.com/product-detail/C49424671.html> |
| Radio transmitter, 433 MHz | **VG4455** | LCSC **C20539413** | **US$0.0852** | <https://www.lcsc.com/product-detail/C20539413.html> |
| Temperature + humidity | **AHT20** | LCSC **C2757850** | **US$0.4335** | <https://www.lcsc.com/product-detail/C2757850.html> |
| Door sensing (Hall effect) | **DRV5032** | LCSC **C3716300** | **US$0.1967** | <https://www.lcsc.com/search?q=DRV5032> |
| Coin cell holder | **MY-2032-16** | LCSC **C2902340** | **US$0.0566** | <https://www.lcsc.com/product-detail/C2902340.html> |
| PCB, 30 × 25 mm, 2-layer | — | JLCPCB (quote) | **US$0.0869** | <https://cart.jlcpcb.com/quote> |
| Enclosure, ABS | **Hammond 1551V1BK** | element14 **2985864** | **S$2.05 each** | <https://sg.element14.com/search?st=ABS%20enclosure%20small%20box> |

**Notes on this table:**
- The enclosure is the only line quoted **in SGD**, because it was read from element14's Singapore site. Two per household = S$4.10.
- The DRV5032 link is a **search** URL, not a product-detail URL — see the note in §7.2.
- The element14 link is also a **search** URL rather than the product page for part 2985864 specifically. `[INFERRED]` Both of these would be worth replacing with direct product-page links before this table is shown to anybody who will click them.
- The JLCPCB link is a **quote tool**, not a priced page. The US$0.0869 figure is the output of a quote run on 26 December 2026 and **will not be reproducible by clicking the link** — the reader has to re-run the quote with the stated 30 × 25 mm, 2-layer parameters.
- **In a node, the AHT20 is the single most expensive chip** at US$0.4335 — more than the microcontroller, radio, Hall sensor and cell holder combined (US$0.4305). Node B, which has no AHT20, is therefore materially cheaper than Node A. `[INFERRED]` The per-household figure does not break out the two nodes separately.

### 12.3 The box costs more than the brains

**This is the finding worth remembering, and it is the one that surprises people.**

> **Two catalogue ABS enclosures are 58% of the unit cost.** **S$4.10 of plastic**, against **S$2.21** for all the silicon, the circuit board and the machine assembly combined.

**That is also where the next cost reduction comes from.** A **tooled shell** — a custom-moulded case made from a bespoke mould, instead of an off-the-shelf box — **could take the per-household figure toward S$3.50–4.00.**

**But: there is no public price for tooling.** We cannot show what the mould costs, nor how many units it takes to pay the mould back. **State the direction, not a number.** The honest form of this claim is "the next big saving is in the enclosure, and we have not costed it," and anything more specific than that is invention.

`[INFERRED]` The S$3.50–4.00 figure appears to assume the enclosure line falls to roughly S$0.50–1.00 per household while the electronics line is unchanged. The sources do not show that working.

### 12.4 Everything excluded from the figure

**Every one of these is outside the S$7.11.** The list must travel with the number.

- **Assembly labour**
- **Test**
- **Firmware programming**
- **Packaging**
- **Installation labour** — note that the install is a **twenty-minute visit** by a person, which is a real recurring cost per household and is not in any hardware figure anywhere in this project
- **Shipping** — **JLCPCB quoted US$44 on the 1,000-board order alone.** `[INFERRED]` That is about US$0.044 (S$0.057) per board, or roughly S$0.11 per household for two boards — material at this price point but not fatal. Shipping on the LCSC component orders is additional and is not quoted anywhere.
- **9% Singapore GST on import** — `[INFERRED]` applied to the sourced electronics and enclosures, this alone adds roughly S$0.64 per household
- **No failure allowance** — nothing set aside for dead-on-arrival parts or yield loss
- **No warranty reserve** — nothing set aside for units that fail in the field, in a product claiming 3–5 year life

**The honest summary of all of that: S$7.11 is a bill-of-materials figure, not a landed cost and certainly not a delivered cost per household.** It should always be described as the former.

### 12.5 The biggest hole — the unpriced cells and magnets

**CR2032 cells and door magnets are not priced from any source at all.**

**Four items per household** — two cells and two magnets — **sit on an assumed S$0.30 (cells) and S$0.10 (magnets)**, totalling the S$0.80 line in the table.

**Why there is no price, specifically:**
- **LCSC does not stock the cells.**
- **element14 Singapore stocks no CR2032.**
- **Mouser will not ship them to this region.**

`[INFERRED]` All three of those are consistent with lithium primary cells being restricted as dangerous goods for air freight, which is a well-known distribution problem rather than a quirk of these three distributors. If so, the practical answer is a **local Singapore retail or wholesale source** rather than a component distributor — and the sources record no attempt to find one. **That is the single most obvious unfinished piece of cost work in this project.**

**The size of the risk, stated plainly — and this is the sentence to say if challenged:**

> **If a cell turns out to cost S$0.80 rather than S$0.30, a third of the margin goes — and the answer is still yes.**

**Say that sentence. It is the strongest form of the point, because it concedes the hole and survives it.** The argument does not depend on the assumption being right; it depends on the assumption being wrong by less than about 3×, and even then the conclusion holds.

`[INFERRED]` Working: two cells per household at S$0.30 = S$0.60; at S$0.80 = S$1.60; the household figure moves from ≈S$7.11 to ≈S$8.11, still under the S$10 target.

### 12.6 Brokered supply, and which brokered part sits where

**Two lines are brokered, not stocked.** Brokered means LCSC does not hold them; they are sourced from a third party on demand, through LCSC's **"Other Suppliers"** channel, where **LCSC's own page states: *"price and lead time need to be re-confirmed."*** So the price in the table for these two is an indication, not a quotation.

**The terms attached:** lead times of **9–13 business days**, in **1,000-piece pack quantities**.

**And the detail that stops this being read as a single concentrated risk — the two sit in different places:**

| Brokered part | What it is | Where it sits |
|---|---|---|
| **DRV5032** | the door sensor | **in every home unit** — both Node A and Node B |
| **CC1101** | the receiver chip that listens for the nodes | **in the block gateway only** — **not in the home units at all** |

**One brokered part per node, one per block.** That is the accurate framing. A reader who sees "two brokered parts" and pictures both of them in the same little box has the risk profile wrong: a CC1101 supply problem stalls gateways, a DRV5032 supply problem stalls nodes, and those are different production lines with different quantities (1 gateway per 50–100 households versus 2 nodes per household).

`[INFERRED]` The DRV5032 is the more exposed of the two by volume: a 1,000-home build needs **2,000** of them, against roughly **10–20** CC1101s.

### 12.7 The LCSC dependency and stock depth

**The budget only works through LCSC.** The same functions bought from a **Western catalogue distributor run 4–7× per line** and **blow the target outright**. This is not a price available anywhere else. The S$7.11 figure is not "the cost of this product" — it is "the cost of this product bought through LCSC," and the two are not interchangeable.

`[INFERRED]` At 4–7×, the S$2.21 electronics line becomes roughly **S$8.80–15.50**, which alone exceeds the S$10 per-household target before the enclosures are added. A Western-distributor build of this design does not come in under about S$13–20 per household.

**Stock depth is thin.** A **1,000-home build needs 2,000 microcontrollers and 2,000 radios.** LCSC holds about **5,240** and **2,410** respectively. **Workable — but single-source and second-tier.**

Read that carefully: the **radio stock of 2,410 covers a 1,000-home build with 410 pieces to spare**, which is a margin of about 20% on a part with no identified second source. A second 1,000-home order could not be filled from existing stock. **This is the constraint that would bite first at any real scale.**

### 12.8 The gateway, and why its real cost is recurring

**One mains-powered gateway per block, shared across 50–100 flats.**

**Hardware: roughly S$11–13 per block in parts** — including the **CC1101**, the receiver chip that listens for the nodes. Spread over 50–100 flats that is **S$0.12–0.24 per home** — **noise against the target.**

**But its real cost is not the hardware. It is two things that are per-block and per-month:**

1. **The recurring backhaul subscription** — the internet connection out of the block.
2. **Getting permission to site it in an HDB common area.** `[INFERRED]` This is a permissions and relationship cost rather than a cash cost, and the sources do not record who grants it (town council, HDB itself, or the managing agent) or what it involves. **Unresearched.**

**Neither belongs inside a per-unit figure. Do not quietly fold them in.** The per-household hardware figure is honest only because these are kept out of it, and a reader who folds them in to make the story simpler makes it wrong.

**The gateway is not an extra box the design added for convenience.** It is the direct consequence of a 10 mW ceiling and a 220 mAh battery — see §13.9.

### 12.9 Prototype costs — do not build from components

**Prototype quantities cost roughly double the volume figure**, because single-unit distributor pricing carries heavy markup.

**But the actual advice is stronger than that: for a hackathon prototype, do not build from components at all.**

| Item | Price | Where |
|---|---|---|
| Finished Zigbee or 433 MHz sensor | **S$4–10 each** | Shopee, Lazada, Sim Lim |
| Finished temperature/humidity sensor | **S$8–14** | Shopee, Lazada, Sim Lim |
| Gateway | **S$20–40** | Shopee, Lazada, Sim Lim |
| **Roughly per home** | **S$16–34** | |

**Why this is the right call, in full:**

- Off-the-shelf sensors **work the afternoon they arrive**. They need **no soldering and no firmware**.
- **The custom bill of materials is the *scale* story** — the argument that this can be made for seven dollars at a thousand units. It is a slide, not a build.
- **The prototype only has to work on stage.**
- **Mixing the two up costs a team its weekend and gets a worse demo.** That is the failure mode this advice exists to prevent: a team that spends three days soldering a S$7 node and demos a half-working board, when S$25 of Shopee hardware would have demoed perfectly and left the three days for the software that is actually the product.

**Both figures are true and they answer different questions.** S$16–34 answers "what does the demo cost." S$7.11 answers "what does this cost at scale." Never substitute one for the other, and never present the prototype figure as evidence about scale economics or vice versa.

---

## 13. The regulatory position, in full

**Verified from primary sources.** This is the part where **precise wording matters, because the wrong phrase is a false claim.**

### 13.1 Band, sub-band, power ceiling, duty cycle

| Question | Answer |
|---|---|
| **What band?** | **433.05–434.79 MHz** — an **authorised short-range device band in Singapore** |
| **Which sub-band?** | **Table 1, sub-band 26a** |
| **Which document?** | **IMDA TS SRD, Issue 1 Revision 3, September 2023** |
| **What power ceiling?** | **Maximum 10 mW e.r.p.** — note the unit: **e.r.p.**, effective radiated power, not EIRP and not conducted |
| **What duty cycle limit?** | **10% or less** |

**Source:** <https://www.imda.gov.sg/-/media/imda/files/regulation-licensing-and-consultations/ict-standards/telecommunication-standards/radio-comms/imdatssrd.pdf>

**Our duty cycle is about 0.003%** — **roughly 3,000× inside the 10% ceiling.** The duty-cycle limit is nowhere near binding on this design. Two short messages a day is effectively silence. **The power limit is the binding constraint; the duty cycle is not.**

### 13.2 Licence exemption and its legal instrument

**Operation is licence-exempt. No licence is needed to operate these devices.**

**The legal instrument, in full, because the specificity is the point:**

> Listed at **10 mW ERP** under **item 13 of the First Schedule** to the **Telecommunications (Exemption from sections 53, 54(1)(b) and 55) Notification**, **Cap 323 N 1**, as amended by **S 588/2023**.

**Source:** <https://sso.agc.gov.sg/SL/TA1999-N1>

Note that the exemption notification is the instrument that makes operation lawful without a licence; the TS SRD specification (§13.1) is what sets the technical parameters that must be met to fall inside it. **Both are needed; neither alone is the answer.**

### 13.3 Shared and unprotected — the amateur allocation

**The band is shared and unprotected.** **Singapore also allocates 430–440 MHz to the Amateur Service on a secondary basis** — so licensed radio amateurs may be transmitting across the same frequencies, and a short-range device has no claim to protection from interference.

**The design therefore assumes interference and uses acknowledgement and retry rather than expecting a clean channel.**

> **State this as a design choice, not a caveat. It is one.**

That framing is correct, not spin: a protocol that assumes a clean channel in a shared unprotected band is a badly designed protocol. Acknowledgement-and-retry is what the band requires, and building it in is the engineering answer, not an apology.

`[INFERRED]` Acknowledgement-and-retry also has a battery cost — a node that has to listen for an acknowledgement is drawing current while listening, and a retry is a second transmit burst. The 27 mAh/year budget and the 3–5 year claim are not shown to include retry overhead anywhere in the sources. **This is a real open question between §11 and §13.3 that nothing in the sources resolves.**

### 13.4 Selling: dealer's licence and ESER registration

**To operate: nothing. To *sell*: two things.**

1. **A Telecommunication Dealer's Licence.**
2. **Registration under ESER** (Equipment Supplier Equipment Registration).

**What ESER does and does not involve — this is the part that gets misrepresented:**
- **No fee.**
- **No pre-registration evaluation.**
- **The number is issued on acceptance of an online declaration.**
- **Valid five years.**

**So registration is a declaration you make, not an approval you receive.** IMDA does not test, inspect or endorse the equipment as part of it. That distinction is the basis of the forbidden claims in §13.7.

**Source:** IMDA **GUIDE EQR, Issue 1 Rev 13, March 2026**, **§2.2.1.4 and §2.4.1** — <https://www.imda.gov.sg/assets/22c44a5f-08fc-4d58-bfa0-f83a5cbd2838.pdf>

### 13.5 The fallback band

**917–925 MHz**, **widened from 920–925 MHz on 1 September 2023**, **up to 500 mW e.r.p.**

**Do not describe 920–925 MHz as current.** It is the superseded figure, and quoting it signals that the regulatory work was done from a stale source.

`[INFERRED]` The attraction of this band is obvious from the numbers: **500 mW against 10 mW is fifty times the permitted radiated power**, which would substantially change what the link through HDB concrete can do (§13.9). The sources do not record why 433 MHz was chosen over it — presumably component cost and availability, since the VG4455 is a 433 MHz part. **Unrecorded; do not state a reason you cannot source.**

### 13.6 The 60 GHz position

**60 GHz (57–64 GHz) at 100 mW e.i.r.p. is also licence-exempt**, so **a 60 GHz presence sensor is legal without a licence.**

This is what makes the Node C radar lawful. Note the unit shift: this ceiling is stated in **e.i.r.p.**, where the 433 MHz ceiling is in **e.r.p.** They are different measures and must not be compared directly or quoted interchangeably.

`[INFERRED]` The sources do not state the operating frequency of the HLK-LD2410C specifically. Modules of that family are commonly 24 GHz rather than 60 GHz, so **it does not automatically follow that the costed Node C module falls under the 60 GHz exemption.** The 60 GHz position is recorded in the sources as a general statement about radar legality. **Before deploying any radar node, confirm the actual module's band and find the corresponding IMDA provision for it.** This is this file's inference and a genuine gap, not a recorded finding.

### 13.7 Claims that must never be made

- ❌ **"No approval or registration required."** Selling needs the dealer's licence and ESER. Operating is exempt; selling is not.
- ❌ **"IMDA-approved" or "IMDA-certified."** **ESER is self-declaration. IMDA evaluates nothing.** Saying "approved" **invents an endorsement that does not exist** — it attributes a judgement to a regulator that the regulator never made.
- ❌ **Any power above 10 mW at 433 MHz** — **or the same number framed as EIRP or as conducted power rather than e.r.p.** Those are different measurements, and **swapping them understates the real radiated power.** A compliant-sounding number in the wrong unit is still a false compliance claim.
- ❌ **"Fall detection"** for Node C (§6). Not a regulatory rule, but it belongs on the same list because it is the same category of error: claiming a capability or an endorsement that does not exist.
- ❌ **"920–925 MHz"** as the current fallback band (§13.5).

### 13.8 The one question still open, and who to ask

**There is no published prototype or pilot exemption.**

**The nearest provision covers *personal use not for sale or hire*, and deploying into third parties' flats may not satisfy that.** A senior's flat is not the team's personal use, and the deployment is part of a commercial pilot even if no money changes hands.

**This needs a written answer from IMDA before any unit goes into a flat.**

**Contact: TLSAPPN@imda.gov.sg**

**This is a genuine open item, not a formality. Do not present a flat deployment as cleared.** As of 26 December 2026 the question had not been asked and no answer had been received.

`[INFERRED]` The practical read: a bench demonstration or a demo on a table at a hackathon is a different question from a unit installed in somebody's home for weeks. The urgency attaches to the second. But that is a reading of the provision, not advice, and **the written answer from IMDA is what settles it.**

### 13.9 The engineering consequence of a 10 mW ceiling

**10 mW e.r.p. is a low ceiling.** Two things follow, and **the second one explains the whole architecture.**

**First — the modules must be checked and padded down.** **Many cheap 433 MHz transmitter modules exceed 10 mW once a properly resonant antenna is fitted to them.** **The module's rating on its datasheet is not the number that matters; what leaves the antenna is.** So **each module has to be measured and deliberately attenuated** — padded down — to stay inside the ceiling with the antenna that is actually fitted. A module that is compliant on a bad antenna becomes non-compliant on a good one, which is a counter-intuitive trap.

**Second — this is why there is a gateway at all.**

> It is the **power limit, not any regulation about where things may be installed**, that constrains the radio link through HDB concrete.

**Ten milliwatts does not reliably punch through the concrete of an HDB block to reach somewhere far away.** So instead of asking the battery nodes for long range — **which the ceiling forbids and the coin cell could not afford anyway** — **the gateway sits inside the block**, close to the flats. **Every node only has to shout far enough to reach its own building. The mains-powered gateway does the long haul.**

**The gateway is not an extra box we added. It is the direct consequence of a 10 mW ceiling and a 220 mAh battery.** Both constraints point the same way, which is why the architecture is not a compromise between them.

---

## 14. The verification trap in the IMDA specification

**Record this, because somebody re-checking the work will hit it and may "correct" a correct figure into a wrong one.**

**Re-reading the IMDA TS SRD specification PDF with one common text-extraction setting produces a wrong power figure — one that belongs to a different row of the table.**

The 10 mW e.r.p. figure for sub-band 26a is correct as recorded in §13.1. If a re-check produces a different number, **the extraction is at fault, not the record.**

`[INFERRED — mechanism]` The TS SRD limits live in a multi-column, multi-row table. Plain text extraction that does not preserve the page layout (for example `pdftotext` without `-layout`, or any tool that flattens a table into reading order) collapses the columns, so a power value from an **adjacent row** ends up attached to sub-band 26a. The row boundaries are what carry the meaning, and they are exactly what flat extraction destroys.

**How to re-verify safely:**
1. Open the PDF **visually**, not as extracted text, and read **Table 1, the row labelled sub-band 26a**, across its columns.
2. If using a text tool, use a **layout-preserving** mode and check that the sub-band label and the power figure are on the same line of output.
3. Cross-check against the **exemption notification** (§13.2), which independently states **10 mW ERP** at item 13 of the First Schedule. **Two independent documents give 10 mW.** That agreement is the strongest confirmation available and does not depend on reading a table correctly.

`[INFERRED]` The sources do not record **which** wrong figure the bad extraction produces, nor which tool or setting was used. **That specific detail was not preserved.** If somebody hits a conflicting number, they will have to identify it themselves — but the resolution procedure above holds regardless of what the wrong number turns out to be.

---

## 15. The photograph library — an asset worth recording

**Location:** `C:\Users\Chris Kevin Seelan\Gls\Hackathons\NYPxAlibaba Hackathon\deck-photos\`
**Manifest:** `deck-photos\MANIFEST.md`

**18 photographs, all from Pexels**, under the standard **Pexels Licence** (<https://www.pexels.com/license/>): **free for commercial use, no attribution required, modification permitted.**

**The licence diligence is the valuable part, and it was done properly:**
- **Each photo page was fetched individually** and confirmed to carry `"license": "https://www.pexels.com/license/"`, the **"Free to use"** badge, and **"No attribution required."**
- **None is a sponsored or partner (iStock) listing** — those appear on Pexels search results under different terms and would not be free for commercial use.
- **Every hero asset is served from `images.pexels.com`.**
- Downloaded via `curl -L` using Pexels' own sizing parameters (`?auto=compress&cs=tinysrgb&w=1400`, or `w=1000` where needed to stay under 300 KB).
- **All 18 verified as real JPEGs by magic bytes (`FF D8 FF`).**
- **Total: 3,249,586 bytes ≈ 3.25 MB.**

**Attribution is not required**, but photographer credit is available on each source page if a deck chooses to offer it.

**Why this is recorded in the hardware file:** it is a **cleared, verified, commercially-usable asset set that cost a real amount of verification work.** Re-sourcing 18 licence-checked photographs is hours of work. Anybody rebuilding the deck should use these rather than start again — and anybody tempted to swap in a prettier image from a search result should know that **the licence check is the expensive part, not the download.**

### The editorial rules that govern the set

These are design constraints with an ethical basis, and they are easy to break accidentally:

- **Nothing in the set shows a wheelchair, a hospital bed, a carer helping somebody, or a confused expression.** **The capability rule holds across all 18.** The deck argues dignity; images of frailty would contradict the argument while it is being made.
- **`01` and `12` are black-and-white. `01` is the only dark frame** — it is the deliberate tonal break that opens the story if the deck has a light palette.
- **Verticals (good for split layouts):** `02`, `04`, `05`, `06`, `12`, `14`, `15`, `16`. **Everything else is landscape 3:2.**

### The 18 files

| File | What it shows | Source page | Size | Dimensions |
|---|---|---|---|---|
| `01-woman-alone-lamplight.jpg` | B&W. Older woman sitting alone on the edge of her bed at night, lit by a single bedside lamp; framed photo and glass of water on the nightstand. Quiet, composed, not pitiable. | https://www.pexels.com/photo/elderly-woman-pensive-in-soft-lamplight-31998760/ | 65,799 B | 1400×934 |
| `02-woman-laughing-serving-lunch.jpg` | Asian woman in an apron laughing openly — eyes crinkled shut — while putting lunch on the table. Entirely genuine. | https://www.pexels.com/photo/cheerful-elderly-ethnic-female-laughing-while-serving-lunch-at-home-5692231/ | 223,663 B | 1000×1509 |
| `03-woman-phone-kitchen-table.jpg` | Older woman in a cardigan at her kitchen table, holding a smartphone, thinking about what she's reading. | https://www.pexels.com/photo/elderly-woman-in-cardigan-sitting-at-table-15377745/ | 176,090 B | 1400×933 |
| `04-two-women-bench-talking.jpg` | Two older women on a bench outdoors, coffee in hand, mid-conversation. Neighbourly, relaxed. | https://www.pexels.com/photo/women-sitting-on-the-bench-while-talking-5713623/ | 230,723 B | 1000×1500 |
| `05-man-walking-traditional-street.jpg` | Older man walking alone down a traditional Chinese shophouse street, purposeful stride. | https://www.pexels.com/photo/elderly-man-strolling-in-traditional-street-34039649/ | 206,623 B | 1400×2100 |
| `06-daughter-concerned-phone.jpg` | Asian woman by a window, phone to her ear, eyes closed, hand pressed to her brow — worry, mid-call. | https://www.pexels.com/photo/photo-of-a-woman-talking-on-the-phone-while-her-hand-is-on-her-face-4333575/ | 189,587 B | 1400×2100 |
| `07-care-worker-headset-desk.jpg` | Close side view of a woman in a headset working at a desk — call-centre / care-line operator. | https://www.pexels.com/photo/side-view-of-a-woman-wearing-headset-8681899/ | 84,391 B | 1400×933 |
| `08-seniors-chair-exercise-class.jpg` | Group of older adults in a seated/chair exercise class, arms raised, community-centre setting. | https://www.pexels.com/photo/seniors-exercising-11674389/ | 161,172 B | 1400×933 |
| `09-woman-sunglasses-pout.jpg` | **Funny.** Older woman in white cat-eye sunglasses and opera gloves, lowering the shades to give the camera a deadpan pout. Completely in on the joke. | https://www.pexels.com/photo/elderly-woman-in-white-sunglasses-making-a-pout-30371472/ | 155,836 B | 1000×1250 |
| `10-woman-bold-retro-outfit.jpg` | **Funny.** Full-length: older woman in a full 1980s shell suit, bucket hat, gold chains, arms folded, against a neon-strip wall. | https://www.pexels.com/photo/elderly-woman-in-stylish-attire-7020594/ | 145,839 B | 1400×933 |
| `11-man-playful-pose-suit.jpg` | **Funny.** Older man in a suit and red tie, both hands flapped out beside his ears, grinning. | https://www.pexels.com/photo/man-in-black-suit-jacket-3831617/ | 94,929 B | 1400×933 |
| `12-hands-kneading-dough.jpg` | Close-up of older hands working dough on a floured surface. B&W. | https://www.pexels.com/photo/elderly-woman-hands-preparing-food-19987139/ | 149,287 B | 1000×1500 |
| `13-man-watering-garden.jpg` | Older man in a sun hat watering plants in a green garden. | https://www.pexels.com/photo/photo-of-an-elderly-man-holding-a-watering-can-near-green-plants-4894630/ | 271,065 B | 1400×933 |
| `14-hdb-block-singapore.jpg` | Singapore HDB block façade — white with orange/yellow/grey panels, aircon units, laundry, trees in front. No people. | https://www.pexels.com/photo/colorful-hdb-block-in-urban-singapore-41299894/ | 236,453 B | 1000×1333 |
| `15-man-opening-envelope.jpg` | Older man at a wooden table opening a letter, a second unopened sheet and a pen in front of him. | https://www.pexels.com/photo/a-man-holding-an-envelope-6830891/ | 175,818 B | 1400×2100 |
| `16-woman-smiling-front-door.jpg` | Older woman standing in her open front doorway, smiling out at whoever has arrived. | https://www.pexels.com/photo/senior-woman-smiling-at-front-door-36645884/ | 299,209 B | 1400×1867 |
| `17-two-women-colourful-window.jpg` | Two older Indonesian women leaning out of a bright green-and-yellow window together, arm round shoulder, both beaming. | https://www.pexels.com/photo/elderly-women-smiling-at-colorful-window-in-java-40312508/ | 170,477 B | 1400×933 |
| `18-man-tending-lettuce-hanoi.jpg` | Older Vietnamese farmer working a lettuce field in Hanoi — working hands, working day. | https://www.pexels.com/photo/elderly-asian-farmer-tending-to-lettuce-in-hanoi-36337509/ | 212,625 B | 1400×933 |

### Which image suits which beat

**Act 1 — the quiet decline**
- **Opening / "Meet Mdm Tan"** → `01`. **The anchor image of the whole deck.** Dark, still, single light source, lots of negative space on the left for a title or a single line of copy. Reads as *alone*, never as *helpless* — she is upright, dressed, present in her own home.
- **"She lives here, and so do 4,000 others"** → `14`. Establishing shot. Full-bleed with a stat over it; the repeating window grid makes an obvious canvas for a "1 in N of these flats" overlay.
- **"The signals nobody reads"** → `15` for unopened mail / missed bills, `03` for the unanswered message. Both neutral and un-dramatic, which is the point.
- **"By the time anyone notices…" / the worried family member** → `06`. Strong vertical; works beside a "she called four times" line.

**Act 2 — who she actually is (capability, never frailty)**
- **"This is the person we're talking about"** → the funny trio as a **three-up row**, so the personality lands as a set rather than a gag: `09`, `10`, `11`. If only one: **`09`** — strongest single-glance read, crops to a tight square.
- **"Still doing, still making"** → `12` (close-up texture, good as a half-bleed), `13`, `18`.
- **"Still laughing"** → `02`. The warmest frame in the set; the emotional high point or the closing slide.

**Act 3 — the system notices, and people respond**
- **The signal reaches a human** → `07`. Deliberately plain and operational; **pairs well with a dashboard or architecture diagram on the opposite half of the slide.**
- **A neighbour checks in** → `04` or `17`. `17` if the slide needs colour and energy; `04` if it needs to look like a real, quiet check-in.
- **The door opens** → `16`. The natural "and she was fine / and someone came" payoff frame.
- **She's back out in the world** → `05` (independence, outdoors) and `08` (reconnected, in a group).

**Closing** → `02` or `17`. **Both end on delight rather than relief, which is the right note for a deck arguing dignity.**

---

## 16. Quick answers to the questions this will be challenged with

A crib sheet. Every answer here is sourced above.

| Question | Answer |
|---|---|
| *Why not a better temperature sensor?* | Because the thresholds are 33 °C and 75 %RH, and enclosure self-heating shifts the reading by 1–3 °C. Paying 3.5× to fix a 0.1 °C error underneath a 2 °C error is the wrong purchase. §7.1 |
| *Why a chip instead of a simple reed switch?* | The chip is about 3× cheaper at prices we can cite, and its sub-microamp standby draw is irrelevant next to a 17 mA radio burst. §7.2 |
| *Why such a cheap microcontroller?* | The job is wake, read, send, sleep. The familiar part costs seven times as much to do exactly that. §7.3 |
| *Will the battery really last?* | The calculation gives 4–6 years derated. We claim 3–5 until somebody measures it. Nothing has been built. And there is a voltage-droop condition that has to be solved first. §11 |
| *Can it detect falls?* | **No.** The optional radar node reports presence and stopped-movement. Real fall detection is a S$25–35 module — three to four times the whole household budget — and is less reliable than its marketing implies. §6 |
| *Why no camera?* | Dignity first. And it physically cannot run on a coin cell. §8 |
| *Why no air quality sensing?* | Physics, not preference. Gas sensors need a heater, particulate sensors need a fan, both draw milliamps continuously. Mains only. §8 |
| *Is seven dollars real?* | It is a real bill of materials at 1,000 units through LCSC, with live product URLs. It excludes labour, test, packaging, shipping, GST and any failure allowance, and two line items — cells and magnets — are assumed, not priced. §12.4, §12.5 |
| *What if the battery price is wrong?* | If a cell costs S$0.80 instead of S$0.30, a third of the margin goes and the answer is still yes. §12.5 |
| *Do you need regulatory approval?* | To **operate**, no — licence-exempt. To **sell**, yes — a Telecommunication Dealer's Licence and ESER registration, which is a free self-declaration, not an evaluation. And we must never say "IMDA-approved." §13.4, §13.7 |
| *Is it cleared to go in a flat?* | **No.** There is no published prototype or pilot exemption, and this needs a written answer from IMDA first. TLSAPPN@imda.gov.sg. §13.8 |
| *Why is there a box in the block?* | Because 10 mW e.r.p. will not reliably cross HDB concrete to anywhere far, and a coin cell could not afford the range anyway. The gateway is the consequence of the ceiling, not an addition. §13.9 |

---

## 17. What this file does not contain

Stated explicitly so a future reader does not assume silence means "checked and clean."

**Not recorded anywhere in the sources, and therefore not here:**
- **Why the ambient light sensor itself was dropped** — only that it was, and that the power-cut claim went with it. §9
- **The operating frequency of the HLK-LD2410C** and whether it falls under the 60 GHz exemption. §13.6
- **Why 433 MHz was chosen over the 917–925 MHz fallback**, which permits fifty times the radiated power. §13.5
- **Any price for enclosure tooling**, or the unit volume at which a mould pays back. §12.3
- **Any source for CR2032 cells or door magnets.** §12.5
- **Second sources for the microcontroller or radio.** §12.7
- **Whether the 27 mAh/year energy budget includes acknowledgement-and-retry overhead.** §13.3
- **The specific wrong power figure** produced by the bad PDF extraction. §14
- **Separate per-node costs** for Node A and Node B, which differ by the AHT20. §12.2
- **Who grants permission to site a gateway in an HDB common area**, and what that process is. §12.8
- **Any measured anything.** No node has been built. No cell has been tested. No link has been range-tested through concrete. Every performance figure in this file is a calculation.
- **Prices for the SHT40, the STM8L051, the element14 reed switch and the MR60FDA2** — these appear as comparison figures without their own URLs, unlike the chosen parts. Re-source before quoting.

**The single most useful thing a future reader could do with this file:** re-open the seven source URLs in §12.2, confirm the prices still hold, and send the email in §13.8.

---

*End of file. Companion files: `report\FACTS.md` (the project's declared single source of truth), `report\05-sensors-and-cost.md` (the long-form written section), `deck-photos\MANIFEST.md` (the photograph library).*
