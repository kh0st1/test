# 5. The sensors and what they cost

This section is the one a teammate will be grilled on. Somebody will ask *"why that sensor and not a better one?"* — so every choice below comes with the price difference, the capability difference, and the judgement about why the difference does or does not matter in a flat.

Read the short glossary first. Every term is explained once, here, and then used plainly.

| Term | Plain meaning |
|---|---|
| **Reed switch** | Two thin metal strips sealed in a glass tube. A magnet nearby pulls them together and closes the circuit. A magnet on the door, the switch on the frame: door shut = closed, door open = open. Purely mechanical, uses no power at all when nothing moves. |
| **Hall sensor** | A tiny chip that does the same job electronically — it senses a magnet instead of being pulled by one. No moving parts, so nothing to wear out, but it needs a trickle of power to stay awake. |
| **mmWave** | Short for millimetre-wave radar. The device sends out a very high-frequency radio signal and listens for the echo. Tiny movements — a chest rising and falling — change the echo. It sees movement without seeing a picture. |
| **Duty cycle** | The share of time a radio is actually transmitting. A sensor that sends two short messages a day has a very low duty cycle; it is silent almost always. |
| **e.r.p.** | "Effective radiated power" — how strong the signal is once it actually leaves the antenna, not how much power the chip burns internally. Regulators cap the number that reaches the air. The same hardware can pass or fail depending on the antenna fitted to it. |
| **Microcontroller** | The cheap, small "brain" chip. It wakes up, reads the sensor, tells the radio to send, and goes back to sleep. |
| **MPN / LCSC code** | The manufacturer's part number, and the stock code at LCSC, the component supplier the costing is built on. |

---

## 5.1 What actually goes in the flat

Two battery-powered sensor nodes inside the flat. One mains-powered gateway in the block, shared across 50–100 flats. Nothing the senior wears, charges or learns. One twenty-minute fitting visit, once.

| Node | Where it goes | Power | What is in it | What it tells you |
|---|---|---|---|---|
| **Node A** | The front door | Battery | Magnetic door sensor + magnet (**DRV5032 Hall-effect sensor**) + AHT20 temperature and humidity sensor | Did she go out today. Is the flat dangerously hot, or persistently damp. |
| **Node B** | The toilet door | Battery | Magnetic door sensor + magnet, **the same part as Node A** | Is she up and moving about. |
| **Node C** | A room where a concern already exists | Mains | mmWave presence module, HLK-LD2410C class | Somebody is in the room and has stopped moving. |

Both doors are sensed the same way: **the magnet goes on the door, the sensor on the frame.** Opening the door moves the magnet away, and that is the event. The costed part for this is a **DRV5032 Hall-effect sensor**, not a mechanical reed switch — 5.2 explains why.

Node C is optional and is offered only where a concern has already been established. It is not part of the standard install and is not in the per-household cost.

### Why the toilet door replaced the fridge

An earlier design watched the fridge door. The toilet door is the better signal for one reason: **people use the toilet several times a day, with far more regularity than they open a fridge.** Regularity is what makes a signal useful — a pattern you can see breaking. Fridge use is erratic by nature, so a quiet fridge means much less than a quiet toilet.

---

## 5.2 Why each part, and not the better one

This is the heart of the section. Four real decisions, each one a cheap part chosen over a more capable part.

### AHT20 temperature/humidity sensor, over the Sensirion SHT40

| | AHT20 | SHT40 |
|---|---|---|
| Humidity accuracy | ±2 %RH | ±1.8 %RH |
| Temperature accuracy | ±0.3 °C | ±0.2 °C |
| Price | **S$0.56** | S$1.98 |
| Price difference | — | **3.5× more** |

Source for the AHT20 price: <https://www.lcsc.com/product-detail/C2757850.html> (LCSC code C2757850, US$0.4335 at 1,000 units, read 26 December 2026).

**The judgement.** What this sensor is for is detecting a flat above roughly 32–35 °C, or above roughly 70–80 %RH. Those are blunt thresholds. **A 0.1 °C difference in sensor accuracy is irrelevant when the question is "is this flat over 33 degrees".** And there is a much bigger error source than either chip: the sensor sits inside a plastic box on a wall, and self-heating inside the box plus where on the wall it is mounted shift the reading by **1–3 °C**. That swamps the difference between the two chips entirely. Paying 3.5× to improve the smallest error in the chain is the wrong purchase.

**Honest reservation, say it out loud:** Aosong, who make the AHT20, publish less long-term drift data than Sensirion do. We know how accurate it is out of the box. We know less about how it behaves after three years on a wall.

### DRV5032 Hall sensor, over a reed switch

| | DRV5032 Hall | Cheapest reed on element14 |
|---|---|---|
| Price | **S$0.26** | S$0.73 |
| Price difference | — | **about 3× more** |
| Idle power draw | about 0.5–1 µA, continuously | zero |

Source: <https://www.lcsc.com/search?q=DRV5032> (LCSC code C3716300, US$0.1967 at 1,000 units, read 26 December 2026).

**The judgement.** This one is counter-intuitive: the electronic part is cheaper than the mechanical one. A bare glass reed from the Chinese supply chain genuinely is cheaper than either — but **no public volume price page exists for one**, so we cannot put a number on a slide and defend it. The Hall is the defensible figure, so the Hall is what the costing uses.

The Hall's only real disadvantage is that it never fully stops drawing power, where a reed draws literally nothing. The battery arithmetic in 5.4 shows that 0.5–1 µA does not matter here.

> **The short answer, if asked.** *"Both do the same job — detect a magnet moving away as the door opens. We costed the Hall sensor because it is about three times cheaper at prices we can actually cite, and its sub-microamp standby draw is irrelevant next to the radio."*

### PY32F002 microcontroller, over the STM8L051

| | PY32F002BL15S7TU | STM8L051 |
|---|---|---|
| Price @100 units | **S$0.16** | S$1.10 |
| Price difference | — | **roughly 7× more** |

Source: <https://www.lcsc.com/product-detail/C49424671.html> (LCSC code C49424671, US$0.0920 at 1,000 units, read 26 December 2026).

**The judgement.** There is no capability argument to make here, which is the point. The job is: wake up, read a sensor, send a short message, sleep. The STM8L is the part engineers reach for out of habit. It is not doing anything the PY32 cannot do for this workload. **Seven times the price for the same job is just the cost of habit.**

### CR2032 coin cell, over two AA lithium cells

| | CR2032 coin cell | 2 × AA lithium |
|---|---|---|
| Capacity | 220 mAh | far more |
| Life — **what the arithmetic gives** | ~8 years nominal, **4–6 years once derated** (estimate, on paper) | removes all doubt |
| Life — **what we claim publicly** | **3–5 years** (deliberately lower) | — |
| Holder price | S$0.0566 ≈ S$0.07 | S$1–2 for the holder alone |
| Cells | assumed S$0.30, **unpriced** | several dollars |
| Verdict | fits the budget | **breaks the S$10 budget on its own** |

Holder source: <https://www.lcsc.com/product-detail/C2902340.html> (LCSC code C2902340, MY-2032-16, US$0.0566 at 1,000 units).

**The judgement.** Each node needs about **27 mAh per year**. A CR2032 holds 220 mAh. The maths is comfortable. Two AA cells would remove every doubt about battery life — but the holder and the cells together cost more than the entire electronics budget for the node. That is the whole trade: certainty about batteries, or a product that costs under ten dollars. Not both.

#### Why the slides say 3–5 years when the arithmetic says 4–6

**Do not "correct" a deck upward. The lower number is on purpose.**

| | Figure | Status |
|---|---|---|
| Nominal, straight division | ~8 years | arithmetic only |
| **Once derated** | **4–6 years** | **estimate, on paper** |
| **What we claim publicly** | **3–5 years** | **the figure for slides and conversations** |

Two reasons for the gap. **Nothing has been built or measured** — there is no node on a bench anywhere with a cell in it. And the 4–6 figure **assumes the voltage-droop problem described below is already solved**, which it is not yet.

So: **quote the calculation inside the team; quote 3–5 on a slide.**

> **The principle, which is worth more than this one number: a figure you can raise after testing is worth more than one you have to walk back.** Claiming 4–6 and later measuring 4 means publicly retreating. Claiming 3–5 and later measuring 5 means arriving with good news. The same move applies anywhere else in this project where a number is calculated rather than observed.

**If asked how confident we are, the full honest answer is three parts:** the calculation gives 4–6 years; we claim 3–5 until somebody measures it; and the engineering condition that has to hold is the one immediately below.

**The engineering condition attached to this choice — do not drop it.** The radio pulls **17 mA while transmitting**, and a coin cell has high internal resistance, which makes its voltage sag under that kind of pull. So the design **needs a reservoir capacitor** (a small local energy store that supplies the transmit burst instead of the cell doing it directly), and it **must be bench-tested against an aged cell, not a fresh one.** A fresh-cell test proves nothing about year four.

### VG4455 radio, over the SYN115

Source: <https://www.lcsc.com/product-detail/C20539413.html> (LCSC code C20539413, US$0.0852 at 1,000 units).

**The judgement.** Simple availability. **The SYN115 is not stocked by LCSC.** The VG4455 is the same architecture — integrated frequency control and amplifier, needing no external crystal or resonator, which also removes parts from the board.

---

## 5.3 What we deliberately left out

| Left out | Why |
|---|---|
| **Camera** | Dignity. And physics — a camera is a continuous-power device, so it cannot run on a coin cell at all. |
| **Microphone** | Same two reasons, in the same order. |
| **Wearable** | It requires her to wear it and charge it. And when a wearable reports nothing, you cannot tell whether she is in trouble or whether it is sitting on the dresser. Non-wear is ambiguous, and ambiguity is the thing we are trying to remove. |
| **Air quality — VOC, gas, particulate** | **This one is physics, not preference.** A gas sensor works by heating an element. A particulate sensor works by pulling air through with a fan. Both draw milliamps *continuously*. That is mains-only. **This is precisely why "air quality on battery" does not work** — not a budget decision, a physical one. |
| **Ambient light sensor** | Dropped from the costed design. The claim that went with it — that a dark flat at night indicates a power cut — was **removed along with it, because it was no longer true.** Do not put it back. |

---

## 5.4 The rule that governs battery life

This is the single idea that explains why some sensors last years and some last months, and a non-engineer can hold it in their head.

**A sensor that lasts years is one of two kinds:**

1. **It draws nothing until something happens.** A door contact closes; that closure wakes the chip. Between events it costs nothing, because nothing is running.
2. **It can be read at intervals and then put back to sleep.** Check the temperature, go back to sleep for an hour. The sensor is off almost all of the time.

**A sensor that must sense *continuously* lasts months, not years.** There is no clever firmware that escapes this. A radar, a gas sensor, a camera, a microphone — all of them have to keep looking, so all of them need mains power.

And the part people get wrong:

> **At two messages a day, the radio usually consumes more than the sensor does.**

The thing that drains the battery is not the measuring. It is the telling. That is also why the Hall sensor's continuous 0.5–1 µA is irrelevant — it is lost in the noise next to the 17 mA transmit bursts.

**And the number this rule produces, stated the way it must always be stated:** the calculation gives **4–6 years** derated; **we claim 3–5 years** publicly, because nothing has been built or measured yet. See 5.2 for why the lower figure is the deliberate one.

---

## 5.5 The optional radar node, and the limit we must never blur

Node C is a **mmWave presence module, HLK-LD2410C class**, mains powered.

**What it actually does:** it tells you that somebody is in the room and **has stopped moving.** That is all.

**What it is not:** it is **not fall detection, and must never be called that.** Cheap radar gives presence and movement. Nothing more.

**Why the distinction matters enough to be a rule.** If we say "fall detection", a coordinator hears *the system will tell me when she falls*, and will trust it to do something it cannot do. The failure is silent and it lands on a senior. Overclaiming a safety feature is worse than not having it. So the phrasing in every deck, demo and conversation is **"presence and stopped-movement"**, never "fall detection".

**What real fall detection would cost:** a dedicated module, Seeed MR60FDA2 class, at **S$25–35**. That is three to four times our entire per-household budget, for one node. And the honest note: **actual fall-detection modules are less reliable in practice than their marketing implies.**

**So why include Node C at all?** Because it closes a real blind spot that the door sensors cannot. A door sensor, or a plain motion sensor, seeing *no* motion cannot tell the difference between **sleeping and unconscious**. Radar can see breathing-scale movement where a motion sensor sees nothing at all. That is a narrow but genuine gain, which is why it is offered only where a concern has already been established — not as standard.

---

## 5.6 The cost, two ways

### A. At scale — the per-household figure

**All LCSC prices were read from live product pages on 26 December 2026. They are USD, excluding GST and shipping. Converted at 1 USD = 1.29887 SGD, from exchangerate-api.com, timestamped 26 December 2026 00:02 UTC.**

| | @100 units | @1,000 units |
|---|---|---|
| Electronics, PCB, machine assembly | S$2.78 | **S$2.21** |
| Two enclosures | S$4.10 | S$4.10 |
| Cells and magnets *(unpriced — assumed figures)* | S$0.80 | S$0.80 |
| **Per household** | **≈ S$7.68** | **≈ S$7.11** |

That covers the two battery nodes. Node C is not in it.

### Key parts, at 1,000 units

| Part | MPN | LCSC code | USD each | Source |
|---|---|---|---|---|
| Microcontroller | PY32F002BL15S7TU | C49424671 | 0.0920 | <https://www.lcsc.com/product-detail/C49424671.html> |
| Radio transmitter (433 MHz) | VG4455 | C20539413 | 0.0852 | <https://www.lcsc.com/product-detail/C20539413.html> |
| Temperature + humidity | AHT20 | C2757850 | 0.4335 | <https://www.lcsc.com/product-detail/C2757850.html> |
| Door sensing | DRV5032 Hall | C3716300 | 0.1967 | <https://www.lcsc.com/search?q=DRV5032> |
| Coin cell holder | MY-2032-16 | C2902340 | 0.0566 | <https://www.lcsc.com/product-detail/C2902340.html> |
| PCB, 30 × 25 mm, 2-layer | JLCPCB | — | 0.0869 | <https://cart.jlcpcb.com/quote> |
| Enclosure | Hammond 1551V1BK | element14 2985864 | **S$2.05 each** | <https://sg.element14.com/search?st=ABS%20enclosure%20small%20box> |

### B. For the prototype — build nothing

**Prototype quantities cost roughly double the volume figure**, because single-unit distributor pricing carries heavy markup.

**The honest advice: for a hackathon prototype, do not build from components at all.**

| Item | Price | Where |
|---|---|---|
| Finished Zigbee or 433 MHz sensor | S$4–10 each | Shopee, Lazada, Sim Lim |
| Finished temperature/humidity sensor | S$8–14 | Shopee, Lazada, Sim Lim |
| Gateway | S$20–40 | Shopee, Lazada, Sim Lim |
| **Roughly per home** | **S$16–34** | |

Off-the-shelf sensors **work the afternoon they arrive, and need no soldering and no firmware.** The custom bill of materials is the *scale* story — the argument that this can be made for seven dollars at a thousand units. The prototype only has to work on stage. Mixing the two up costs a team its weekend and gets a worse demo.

### The gateway

Roughly **S$11–13 per block** in parts — including the **CC1101**, the receiver chip that listens for the nodes. Spread over 50–100 flats that is **S$0.12–0.24 per home** — noise against the target.

Its real cost is not the hardware. It is the **recurring monthly backhaul subscription** (the internet connection out of the block), and **getting permission to site it in an HDB common area.** Both are per block, per month, and neither belongs inside a per-unit figure. Do not quietly fold them in.

---

## 5.7 The finding worth remembering: the box costs more than the brains

**Two catalogue ABS enclosures are 58% of the unit cost.** S$4.10 of plastic, against **S$2.21** for all the silicon, the circuit board and the machine assembly combined.

That is also where the next cost reduction comes from. **A tooled shell — a custom-moulded case instead of an off-the-shelf box — could take the per-household figure toward S$3.50–4.00.** But: **there is no public price for tooling.** We cannot show what the mould costs or how many units it takes to pay back. State the direction, not a number.

---

## 5.8 What the figure excludes, and what is shakiest

**Which numbers are solid:** the LCSC and element14 component prices. Those are read from live product pages, with URLs, on a dated FX rate. **Which are not:** everything below.

### Excluded from every figure above

Assembly labour · test · firmware programming · packaging · installation labour · shipping (**JLCPCB quoted US$44 on the 1,000-board order alone**) · **9% Singapore GST on import** · no failure allowance · no warranty reserve.

### The biggest hole

**CR2032 cells and door magnets are not priced from any source at all.** Four items per household sit on an **assumed** S$0.30 and S$0.10.

Why there is no price: LCSC does not stock the cells, element14 SG stocks no CR2032, and Mouser will not ship them to this region.

The size of the risk, stated plainly: **if a cell turns out to cost S$0.80 rather than S$0.30, a third of the margin goes — and the answer is still yes.** Say that sentence if challenged. It is the strongest form of the point, because it concedes the hole and survives it.

### Caveats that must travel with the number

| Caveat | What it means |
|---|---|
| **Two lines are brokered, not stocked** | Two parts come from LCSC's "Other Suppliers" channel, where LCSC's own page says *"price and lead time need to be re-confirmed."* Lead times of 9–13 business days, in 1,000-piece pack quantities. **The two sit in different places, so this is not two risks in the same box:** the **DRV5032** is the door sensor and is in **every home unit**; the **CC1101** is the receiver chip in the **block gateway** and is not in the home units at all. One brokered part per node, one per block. |
| **The budget only works through LCSC** | The same functions bought from a Western catalogue distributor run **4–7× per line** and blow the target outright. This is not a price we can get anywhere. |
| **Stock depth is thin** | A 1,000-home build needs 2,000 microcontrollers and 2,000 radios. LCSC holds about 5,240 and 2,410 respectively. Workable — but **single-source and second-tier**. |

---

## 5.9 The regulatory position

Verified from primary sources. This is the part where precise wording matters, because the wrong phrase is a false claim.

| Question | Answer | Source |
|---|---|---|
| What band? | **433.05–434.79 MHz**, an authorised short-range device band in Singapore — IMDA TS SRD, Issue 1 Revision 3, September 2023, Table 1 sub-band 26a | <https://www.imda.gov.sg/-/media/imda/files/regulation-licensing-and-consultations/ict-standards/telecommunication-standards/radio-comms/imdatssrd.pdf> |
| What power ceiling? | **Maximum 10 mW e.r.p.**, with a duty cycle of 10% or less | same |
| Do we need a licence to operate? | **No — operation is licence-exempt.** Listed at 10 mW ERP under item 13 of the First Schedule to the Telecommunications (Exemption from sections 53, 54(1)(b) and 55) Notification, Cap 323 N 1, as amended by S 588/2023 | <https://sso.agc.gov.sg/SL/TA1999-N1> |
| Do we need anything to **sell**? | **Yes — a Telecommunication Dealer's Licence, plus registration under ESER.** ESER has **no fee and no pre-registration evaluation**; the number is issued on acceptance of an online declaration and is valid five years. IMDA GUIDE EQR Issue 1 Rev 13, March 2026, §2.2.1.4 and §2.4.1 | <https://www.imda.gov.sg/assets/22c44a5f-08fc-4d58-bfa0-f83a5cbd2838.pdf> |
| Is radar legal without a licence? | **Yes. 60 GHz (57–64 GHz) at 100 mW e.i.r.p. is licence-exempt**, so a 60 GHz presence sensor is legal without one | same regulatory set |
| Fallback band? | **917–925 MHz**, widened from 920–925 MHz on **1 September 2023**, up to 500 mW e.r.p. **Do not describe 920–925 as current** | same |

**Our duty cycle is about 0.003%** — roughly **3,000× inside** the 10% ceiling. The limit is not close to binding on us.

**The band is shared and unprotected**, and Singapore also allocates 430–440 MHz to the Amateur Service on a secondary basis. So the design **assumes interference** and uses acknowledgement and retry rather than expecting a clean channel. **Present that as a design choice, not a caveat** — it is one.

### Never claim

- ❌ "No approval or registration required" — selling needs the dealer's licence and ESER.
- ❌ "IMDA-approved" or "IMDA-certified" — **ESER is self-declaration. IMDA evaluates nothing.** Saying "approved" invents an endorsement that does not exist.
- ❌ Any power above 10 mW at 433 MHz — or the same number framed as **EIRP** or **conducted** power rather than **e.r.p.** Those are different measurements, and swapping them understates the real radiated power.

### Still open — the one unresolved question

**There is no published prototype or pilot exemption.** The nearest provision covers *personal use not for sale or hire*, and **deploying into third parties' flats may not satisfy that.**

**This needs a written answer from IMDA before any unit goes into a flat.** Contact: **TLSAPPN@imda.gov.sg**

This is a genuine open item, not a formality. Do not present a flat deployment as cleared.

---

## 5.10 The engineering consequence of the power ceiling

**10 mW e.r.p. is a low ceiling.** Two things follow, and the second one explains the whole architecture.

**First — the modules must be checked and padded down.** Many cheap 433 MHz transmitter modules **exceed 10 mW once a properly resonant antenna is fitted to them.** The module's rating on its datasheet is not the number that matters; what leaves the antenna is. So each module has to be measured and deliberately attenuated.

**Second — this is why there is a gateway at all.**

> It is the **power limit, not any regulation about where things may be installed**, that constrains the radio link through HDB concrete.

Ten milliwatts does not reliably punch through the concrete of an HDB block to reach somewhere far away. So instead of asking the battery nodes for long range — which the ceiling forbids and the coin cell could not afford anyway — **the gateway sits inside the block**, close to the flats. Every node only has to shout far enough to reach its own building. The mains-powered gateway does the long haul.

The gateway is not an extra box we added. It is the direct consequence of a 10 mW ceiling and a 220 mAh battery.
