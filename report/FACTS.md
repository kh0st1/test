# Gotong — current facts, as of 26 December 2026

**This is the single source of truth.** Every section writer works from this file. If something is not in here, do not assert it. If you need a fact that is missing, say so in your section rather than inventing it.

`deck-content-brief.md` in the parent folder is **out of date** — it predates the pivot, the sensor change, the costing and the regulatory work. Do not use it.

---

## 0. Binding honesty rules

- **No traction exists.** No users, no pilot, no revenue, no customers, no waitlist, no signed partner. Never imply otherwise.
- **No team credentials.** Use `[TEAM NAME]` / `[ROLE]`. It is an NYP student team.
- **Label every estimate as an estimate** at the point it appears.
- **Cite only sourced figures.** Anything else is an estimate and must say so.
- **The load-bearing assumption is unverified:** that centres currently visit on a cycle rather than by need. No AAC visit frequency or caseload ratio is published anywhere. Say so.

---

## 0b. The problem statement and rubric — recorded 28 December 2026

**This was never written down and should have been.** Source: the hackathon site, technical track, "AI for elderly people living alone", 4 March 2027 at NYP.

### The six things the system must do
1. **Reconcile sources.** Take reports from different channels — *"a neighbour's message, volunteer visit notes, missed check-ins, a family member's call"* — and **recognise when they are about the same person.**
2. **Weigh urgency and uncertainty.** Separate "probably nothing" from "someone needs to knock today", and **show how confident the system is and why.**
3. **Recommend an outreach pathway.** Who responds and how: **a call, a home visit, or an emergency response.**
4. **Respect eligibility and capability.** Only route to organisations that serve this person and can do what is needed.
5. **Coordinate across organisations.** When a case needs several things at once — a home visit, utilities restored, a deep clean — **split the work and keep everyone in step.**
6. **Track to resolution.** Follow every request **sent → acknowledged → resolved**, and **escalate when it stalls.**

### Deliverables
Working prototype, web or mobile, **demoed live** · real use of AI, Qwen via Model Studio supported · **deployed with a live URL** plus a simple architecture diagram you can explain · a **10-minute presentation**, every member ready for Q&A. **Mock or synthetic data only — never real personal information.**

### Rubric, out of 100
| | |
|---|---|
| Working prototype — runs live end to end, no hand-waving | **25** |
| AI capability & agentic workflow — reasons, uses tools, retrieves, **takes actions** | **20** |
| System & cloud architecture — and you can explain why each component is there | **20** |
| Impact & problem fit — a real, specific user | **20** |
| Pitch & demo — clear story in 10 minutes, team answers technical questions | **15** |
| **Bonus** — a Qwen model doing a real part of the user journey | **+5** |

*Judges reward appropriate use of AI, not complexity for its own sake. Weights are marked draft and confirmed before the workshops.*

### Four questions the brief tells us we will be asked
Dignity and consent — *what would you be comfortable with if it were your grandparent?* · **false alarms versus missed cases, and which is worse** · where a human must confirm before anything happens · **what happens when the AI misreads a report or merges two different people.** We answer the last one unusually well: merges are membership rows, never rewrites, so un-merging is structural.

### The named gap — intake from neighbours and family
**Requirement 1 explicitly lists "a neighbour's message" and "a family member's call" as sources to reconcile.** The project rejected a neighbour-facing app and sets the neighbour-report weight to zero on the grounds that such reports rarely arrive. **That reasoning is sound but it does not satisfy requirement 1**, and multilingual voice intake through Qwen is one of the brief's own suggested ideas.

The schema is already there — `unresolved_subject` exists for *"the auntie on the seventh floor"*, and person-matching resolves it. What would be missing is an intake channel.

**Decided 28 December 2026: we are not building it.** The team's reasoning, and it is sound:

- **A neighbour will not take time out of their day to report on a neighbour.** The project already concluded the same thing when it set the weight to zero — a report that will not arrive is worth nothing however well it would be handled.
- **A friend might, and that is the harder problem.** We would have no way to establish who is reporting or what standing they have. **An unverifiable report is worse than no report, because it enters the system looking like evidence** and then has to be weighed, matched to a person, and possibly acted on.

**What to say when a judge asks.** Do not claim we meet requirement 1 in full. Say: we reconcile four source families — in-flat sensing, the operator's own service and attendance records, human observation written by staff and befrienders, and her own words. **Volunteer visit notes and missed check-ins are both in scope and both arrive through the operator**, which is requirement 1's substance. What we deliberately excluded is unsolicited public reporting, because we could not verify the reporter and an unverifiable report degrades the thing the whole system sells, which is a score a coordinator can trust. That is a design judgement, not an oversight, and it is a better answer than a channel nobody uses.

## 1. The thesis

> **AIC knows who she is. Nobody knows how she is today.**

Every system Singapore's Agency for Integrated Care runs is **event-based** — an assessment, a referral, a care plan review. Each captures a senior's state at a discrete moment when a professional is present and looking. Nothing observes the weeks in between. A quarterly assessment cannot see a three-week decline.

**We claim only the gap between visits.** Not discovery — we do not find people nobody knows about. Not coordination — AIC already does that, well.

### Scope, decided 27 December 2026 — not an emergency system

**This is a long-term decline detector. It is not a fall detector, not a panic button, and not an immediate-response system. Never market it as one.**

The team decided this after establishing that **no threshold can make the costed hardware do emergency response**, and the arithmetic is worth keeping because somebody will ask:

- In geriatric care the marker is the **long lie** — on the floor more than an hour, after which outcomes worsen sharply. So a fall is worth catching *as an emergency* only inside roughly an hour.
- An elderly woman living alone is completely still for an hour **many times a day** — television, dozing, reading, sitting out the afternoon heat.
- **The window that matters is therefore shorter than the window of normal stillness.** Any threshold short enough to catch a long lie fires constantly on a healthy woman; any threshold quiet enough to live with is past the point where catching it helped. **There is no value that works.** This is not a tuning problem and cannot be fixed by choosing a better number.

**Others already do this and do it properly.** Enhanced home care (HPC+) includes round-the-clock technology-enabled fall monitoring. Competing there means competing against an incumbent who is strong, using hardware that cannot win.

**What we say instead:** we help her live a safer and healthier life by finding decline over days and weeks, and by getting the right organisation to act on it. Both decks already score "—" on *catches an emergency* and "Yes" on *sees change between visits*. That is the correct scoring and it must not drift.

**The one near-immediate thing the hardware does support**, which is a consequence of the sensors rather than a claim about emergencies: the toilet door opens and then **no door opens anywhere in the flat for 45 minutes**. It is free, it covers the room where falls actually happen, and the timer must run **in the node**, because a node reporting twice a day would not otherwise notice for hours. Describe it as what it is — a node-local rule — never as fall detection.

### The problem it comes from

A volunteer at a home-cleaning event found a flat where something had stained the floor so badly that cardboard laid over it had melted in. No running water. No electricity. The seniors who had occasional help were fine; the ones living alone were not.

The mechanism is a spiral: the state of the flat is itself the reason she will not let anyone in. The worse it gets, the more ashamed she is, the less likely she is to open the door. She is not waiting for help — she is hiding.

And it is invisible day to day. No single morning looks different from the one before, so there is never an obvious moment to act.

**The gap is not missing services.** Singapore has Active Ageing Centres, Family Service Centres, cleaning charities, financial assistance. She qualified for most of them the whole time. Two things stopped her getting them: almost all of it is application-based, and the people in the worst condition are least able to apply; and the information already existed but never in one place.

### Two people, and conflating them is the design error

The senior suffers. The **Active Ageing Centre coordinator** is who would use software. Build for the coordinator, in service of her.

---

## 2. What AIC already runs — verified

| System | What it does | Status |
|---|---|---|
| **BRIGHT** | Referrals and case assignment — submit, assign to a provider, track to admission, match by sub-region, distance and vacancy | Live since January 2025 |
| **interRAI** | The common assessment | In use |
| **CCPS** | One shared care plan, with goals, services and progress notes | Rolling out from October 2026 |

Each of 85 sub-regions has an Integrated Community Care Provider — AAC, senior care, home care and home therapy working as one. From 28 September 2026, 25 sub-regions soft-launched with provider staff rather than AIC handling referrals.

**Sources for everything in this section** — AIC's own training material:
- https://file.go.gov.sg/iccpccodeck.pdf (AIC ICCP/CCO training deck, 29 July 2026) — BRIGHT, interRAI, CCPS, the 85 sub-regions, the 28 September 2026 soft launch, and the workflow that begins with "identify seniors with care issues"
- https://file.go.gov.sg/ccotrainingdeck.pdf (AIC CCO training deck, August 2026)

**The early-2027 risk-flag provision:** https://www.moh.gov.sg/newsroom/health-information-bill-to-support-coordinated-care-across-singapore-s-healthcare-ecosystem/ (MOH, 12 January 2026) — clusters may pass AIC a vulnerable senior's contact details and broad risk flags so AIC can prioritise outreach; effect intended from early 2027.

**HPC+ round-the-clock fall monitoring** is stated in the same MOH Committee of Supply speech of 5 March 2026 cited in section 7.

**What is *not* described in anything published:** automated detection and triage — deciding who needs attention before a human has opened a case. BRIGHT's own published workflow *begins* with "identify seniors with care issues," done by people.

**State this as "not described in anything published," never as "they cannot" or "they will not."**

**The named risk:** from early 2027 the Health Information Act lets healthcare clusters pass AIC a vulnerable senior's contact details and broad risk flags so AIC can prioritise outreach. That is adjacent to our core claim. Nothing published says whether it extends into continuous monitoring. **No conversation with AIC has taken place.**

**Also true, and must not be contradicted:** enhanced home care (HPC+) already includes round-the-clock technology-enabled fall monitoring, for enrolled clients. Never claim nobody detects.

---

## 3. The architecture

### Three surfaces

| Who | What they get | What they install |
|---|---|---|
| The senior | WhatsApp messages from her own centre's account, openly automated, in her language | **Nothing** |
| Her family | A phone app — the real download | The app |
| The coordinator, and partner organisations | A web dashboard; recipients acknowledge a referral through a link with **no account** | Nothing |

**The honest phrasing of the install question:** nothing for her to install, charge, wear or learn. One twenty-minute visit, once, by whoever enrols her. Her daughter installs the app; we fit the sensors; she installs nothing.

### In the flat
Two battery sensor nodes. **In the block:** one mains gateway shared across 50–100 flats.

### What the system does

1. **Notice** — pull the scattered signals into one view of who is sliding.
2. **Ask** — check with *her* first, in her language.
3. **Rank** — who needs someone today, who this month, and show why.
4. **Match** — route only to organisations that serve her block and can do the job.
5. **Finish** — split the work, chase it, confirm someone turned up.

### The escalation ladder

Enrol (family persuades, she consents, told exactly what would trigger contact) → learn her baseline over two weeks → **Tier 1: ask her** → **Tier 2: family and nearest neighbour**, only if she declines *and* the trend worsens → **Tier 3: organisations** → record what happened → ongoing support.

**One yes unlocks one thing.** Not blanket consent. One word in, one word out.
**Match before you ask** — never offer what you cannot deliver.
**Ask her first, but do not require her yes to act.** Climbing past a "no" needs all three of: deterioration over a set number of days, a second *independent* signal type, and a coordinator's sign-off — and she was told those thresholds at enrolment.

**If she says no:** the channel closes genuinely. But third-party signals were never hers to consent to, so the case stays with the coordinator at a lower tier. After a no, the bar for contact goes **up**. *A "no" puts her exactly back where she was before we existed.*

### Reading her replies — five outcomes, not two
Asks for help / says she's fine / **the reply doesn't parse** (low coherence is a signal, not an error — goes to a human) / **no reply** (never escalates alone; a flat battery and a crisis look identical) / **discloses something serious** (straight to a named human, skipping every tier and timer).

**Contact budget:** 48h minimum gap, max three per ten days, interval doubles after a refusal, stop asking after three unanswered. Setting a boundary must *reduce* contact.

**The refusal usually contains the need.** People decline help and explain their specific problem in the same breath — *"I've just been lazy, my knee hurts, I won't take the stairs."* A system hearing only the "no" throws away the actionable half.

### The asking check — what silence is worth (added 27 December 2026)

**A reply is proof of life. No reply is proof of nothing.** This is the rule that makes the whole contact loop sound, and getting it backwards is the most tempting mistake available.

**Why it matters most for the travelling case.** The obvious use of asking her is to clear a false alarm: no doors have opened for four days, so send a message. But **someone overseas is the person *most* likely not to reply** — no roaming data, different time zone, phone off. So the exact scenario the check exists to rule out produces precisely the silence that a naive design would read as an emergency.

**So the check clears cases. It never confirms them.**

| She replies anything at all | **Case closes.** Cheap, instant, and it resolves most travel and nap cases outright |
| She says she is away | Case closes **and** the absence is registered, so the baseline is not polluted |
| **No reply** | Case stays **open and unresolved** — it goes to a staff phone call, **never to an alarm** |
| **No answer to the phone call either** | **Somebody goes.** Three failed attempts at contact is enough; this is proportionate |

**Who goes matters.** A staff doorstep visit, **never the neighbour responder** — an elderly neighbour at the door of a possible collapse makes two casualties instead of one. **The system never calls 995 itself;** that decision stays with a named human.

**Where silence becomes evidence is when it stacks.** One silence is nothing. A signal, plus no reply, plus no answer to a call, is three independent failures and earns a visit. That is consistent with the standing rule that silence from her never escalates *alone*.

**Two things that help the travelling case more than any message does:** an **"I'm away" control in the family app**, and asking at enrolment **whether she travels** — a woman who visits her son in Johor every month has a different normal, and the system should be told before it starts guessing.

### How a referral is chased

A referral moves through states: **drafted → sent → acknowledged → in progress → resolved.**

A human coordinator releases it between *drafted* and *sent*. That is the human-in-the-loop gate, and it costs one click.

The receiving organisation acknowledges through a link with no account and nothing to install, because they are not the customer.

The timers:
- **No acknowledgement after 4 hours** — the system re-pings the same contact.
- **No acknowledgement after 12 hours** — escalate to a supervisor.
- **Stalled in progress for 7 days** — reassign to an alternate eligible organisation.

Every transition is written to an append-only log, which is what makes the coordinator view possible and what lets anyone reconstruct why something happened.

**A case closes only when every referral attached to it closes.** One case often needs several things at once — a visit, the utilities restored, a deep clean — and a cleaned flat with the water still off must never read as resolved.

### Risk model
**Two axes, never one number.** Urgency = how bad, how fast. Confidence = how much the system trusts its own reading. The decisive cell: **high urgency with low confidence buys verification, not dispatch.** Every case carries the ranked list of contributing signals.

**Signal value = reliability × likelihood of ever being generated.** The highest-value signals are boring and free: a drop in attendance at the centre, an unanswered check-in call. The lowest is a neighbour report — nobody installs an app to report a neighbour.

**Two rules:** a reassuring self-report can never close a case; and you need at least one non-verbal channel, because she can say anything but cannot make herself appear at the Tuesday group.

---

## 4. The sensors — final specification

### Node A — front door
- **Magnetic door sensor + magnet.** Did she go out today. *The costed part is a **DRV5032 Hall-effect sensor**, not a mechanical reed switch — see the choice rationale below. Both do the same job: detect a magnet moving away as the door opens.*
- **AHT20 temperature and humidity.** Is the flat dangerously hot, or persistently damp.

### Node B — toilet door
- **Magnetic door sensor + magnet**, same part as Node A. Is she up and moving about.

**Why the toilet replaced the fridge:** people use the toilet several times a day with far more regularity than they open a fridge, so it is a stronger daily-living signal.

### Node C — optional, mains powered
- **mmWave presence module (HLK-LD2410C class).** Somebody is in the room and has stopped moving.
- **It is NOT fall detection and must never be called that.** Cheap radar gives presence and movement. Actual fall detection needs a dedicated module (Seeed MR60FDA2 class, S$25–35) and is less reliable in practice than marketing implies. What this closes is a real blind spot: a motion sensor seeing *no* motion cannot tell sleeping from unconscious.
- Offered only where a concern is already established.

### Deliberately excluded, and why
- **No camera, no microphone.** Dignity — and physics: both are continuous-power devices.
- **Ambient light sensor: dropped** from the costed design. The old claim that a dark flat at night indicates a power cut was removed with it, because it was no longer true.
- **No wearable.** Requires her to wear and charge it; non-wear is ambiguous.
- **VOC, gas and particulate sensors.** Gas sensors need a heated element and particulate sensors need a fan — both milliamps continuous, mains only. This is why "air quality on battery" does not work.

### The design rule that governs battery life
A sensor either **draws nothing until something happens** (a contact closes, waking the chip) or **can be read at intervals and slept**. Those last years. Anything that must sense *continuously* lasts months.

### Where the energy actually goes — re-derived 27 December 2026

**An earlier line here said "at two messages a day the radio usually consumes more than the sensor does." That does not survive re-derivation and is withdrawn.** So is the figure of ~95 mAh/year for per-event transmission that appeared in the design work: reaching it would need roughly **8 seconds of airtime per event**, which is absurd for a packet of a few tens of bytes.

**The quiescent current dominates, not the radio.**

| What | Draw | Per year |
|---|---|---|
| Hall sensor, always sampling | ~1.3 µA | ~11 mAh |
| MCU in deep sleep | ~1–2 µA | ~9–17 mAh |
| Temp/humidity sensor asleep | ~0.25 µA | ~2 mAh |
| **Sleeping, total** | | **~25–30 mAh** |
| One transmission (≈180 ms airtime, 3 blind repeats, 17 mA) | | **~0.001 mAh** |

**So transmission is a rounding error at any plausible cadence:**

| Cadence | Transmissions/yr | Radio cost | Total | Nominal life on 220 mAh |
|---|---|---|---|---|
| Twice a day | 730 | ~0.7 mAh | ~27 mAh | ~8 years |
| **Once an hour** | 8,760 | ~9 mAh | ~35 mAh | **~6 years** |

**Decision: hourly batching is affordable and is the cadence to design for.** It costs roughly a quarter of nominal battery life — about eight years down to six — and **the claimed 3–5 years still holds comfortably.** Twenty-four times the freshness for a quarter of the headroom is a good trade.

**All of these are calculated, not measured.** Airtime depends on packet size and data rate, neither finalised, and quiescent figures are datasheet-typical. **Bench measurement against an aged cell is required before any of it is quoted as fact.** The structural conclusion — sleep dominates, transmission is cheap — is robust to the exact numbers; the specific years are not.

### Frequent events batch, rare events go instantly

A rule that falls out of the above and governs where logic lives.

**Frequent events must be batched.** A toilet door opens perhaps 7–14 times a day. Those ride in the hourly packet.

**Rare events can transmit the moment they happen**, because something that fires roughly never costs nothing to send immediately.

**Therefore some timers must run in the node, not the cloud.** The worked case: the toilet door opens, then **no door opens anywhere in the flat for 45 minutes**. If the cloud had to notice this, it would not learn of the door event for up to an hour — so the node counts the 45 minutes itself and transmits at once when the rule trips. This is a **node-local rule**; see §1 on scope, and never describe it as fall detection.

### What an hourly packet carries
Usually 0–2 door events (front door 2–6/day, toilet 7–14/day), one temperature and humidity reading, loaded battery voltage, current door state, and a sequence number. **Roughly 15–30 bytes.** The node's MCU (PY32F002, ~S$0.20) counts and builds it; the **node never touches the internet** — only the block gateway does.

---

## 5. Costs — sourced

**All LCSC prices read from live product pages on 26 December 2026, USD ex-GST ex-shipping. FX: 1 USD = 1.29887 SGD, from exchangerate-api.com timestamped 26 Dec 2026 00:02 UTC.**

### Per household at volume

| | @100 units | @1,000 units |
|---|---|---|
| Electronics, PCB, machine assembly | S$2.78 | **S$2.21** |
| Two enclosures | S$4.10 | S$4.10 |
| Cells and magnets *(unpriced — assumed)* | S$0.80 | S$0.80 |
| **Per household** | **≈S$7.68** | **≈S$7.11** |

**The headline finding: the box costs more than the brains.** Two catalogue ABS enclosures are 58% of the unit cost, against S$2.21 for all the silicon, board and machine assembly combined. That is where the next cost reduction comes from — a tooled shell instead of a catalogue box could take it toward S$3.50–4.00, but there is no public price for tooling.

### Key parts, at 1,000 units

| Part | MPN | LCSC code | USD | URL |
|---|---|---|---|---|
| Microcontroller | PY32F002BL15S7TU | C49424671 | 0.0920 | https://www.lcsc.com/product-detail/C49424671.html |
| Radio transmitter | VG4455 (433MHz) | C20539413 | 0.0852 | https://www.lcsc.com/product-detail/C20539413.html |
| Temp + humidity | AHT20 | C2757850 | 0.4335 | https://www.lcsc.com/product-detail/C2757850.html |
| Door sensing | DRV5032 Hall | C3716300 | 0.1967 | https://www.lcsc.com/search?q=DRV5032 |
| Coin cell holder | MY-2032-16 | C2902340 | 0.0566 | https://www.lcsc.com/product-detail/C2902340.html |
| PCB | JLCPCB 30×25mm 2-layer | — | 0.0869 | https://cart.jlcpcb.com/quote |
| Enclosure | Hammond 1551V1BK | element14 2985864 | S$2.05 ea | https://sg.element14.com/search?st=ABS%20enclosure%20small%20box |

### Why each part, against its alternatives

- **AHT20 over SHT40.** AHT20 is ±2%RH and ±0.3°C at S$0.56; genuine Sensirion SHT40 is ±1.8%RH and ±0.2°C at S$1.98 — 3.5× the price. You are detecting a flat above ~32–35°C or above ~70–80%RH. A 0.1°C difference is irrelevant at those thresholds. What actually shifts the reading by 1–3°C is self-heating inside the box and where it is mounted on the wall, which swamps the sensor spec entirely. *Honest reservation: Aosong publishes less long-term drift data than Sensirion.*
- **DRV5032 Hall over a reed switch.** At citable prices the Hall wins by about 3× — S$0.26 against S$0.73 for the cheapest reed on element14. A bare glass reed from the Chinese supply chain is genuinely cheaper, but no public volume price page exists for one, so the Hall is the defensible figure. The Hall draws about 0.5–1 µA continuously where a reed draws zero; the battery maths below shows this does not matter.
- **PY32F002 over STM8L051.** S$0.16 against S$1.10 at 100 units — roughly 7× cheaper for the same job.
- **VG4455 over SYN115.** SYN115 is not stocked by LCSC. VG4455 is the same architecture — integrated PLL and amplifier, no crystal and no resonator needed.
- **CR2032 over 2×AA lithium.** Energy budget per node is about 27 mAh/year; a CR2032 holds 220 mAh, giving roughly 8 years nominal and **4–6 years once derated** on paper.
  **What we claim publicly is 3–5 years, deliberately lower than the calculation.** Nothing has been built or measured, and the 4–6 figure assumes the voltage-droop problem below is already solved. Quote the calculation inside the team; quote 3–5 on a slide. A number that can be raised after testing is worth more than one that has to be walked back. 2×AA removes all doubt but the holder alone is S$1–2 and the cells several dollars — **2×AA breaks the S$10 budget on its own.** *The engineering condition: the radio pulls 17 mA while transmitting and a coin cell's internal resistance causes voltage droop, so the design needs a reservoir capacitor and must be bench-tested against an **aged** cell, not a fresh one.*

### What is excluded from every figure above
Assembly labour, test, firmware programming, packaging, installation labour, shipping (JLCPCB quoted US$44 on the 1,000-board order alone), and 9% Singapore GST on import. No failure allowance, no warranty reserve.

### The biggest hole
**CR2032 cells and door magnets are not priced from any source.** Four items per household sit on an assumed S$0.30 and S$0.10. LCSC does not stock the cells, element14 SG stocks no CR2032, and Mouser will not ship them to this region. If a cell turns out to cost S$0.80 rather than S$0.30, a third of the margin goes and the answer is still yes.

### Other caveats that must travel with the number
- **Two lines are brokered, not stocked** — the **DRV5032** (the door sensor, in every node) and the **CC1101** (the receiver chip in the block gateway, not in the home units) both come from LCSC's "Other Suppliers" channel, where LCSC's own page says *"price and lead time need to be re-confirmed."* 9–13 business-day leads, 1,000-piece pack quantities.
- **The budget only works through LCSC.** The same functions from a Western catalogue distributor run 4–7× per line and blow the target outright.
- **Stock depth is thin.** A 1,000-home build needs 2,000 microcontrollers and 2,000 radios. LCSC holds about 5,240 and 2,410 respectively. Workable, but single-source and second-tier.

### Prototype cost
**Prototype quantities cost roughly double the volume figure.** Distributor single-unit pricing carries heavy markup. **For a hackathon prototype, do not build from components at all** — finished Zigbee or 433MHz sensors cost S$4–10 each, a temp/humidity sensor S$8–14, and a gateway S$20–40, available from Shopee, Lazada or Sim Lim. That is roughly S$16–34 per home, works the afternoon it arrives, and needs no soldering or firmware. The custom bill of materials is the *scale* story; the prototype only has to work on stage.

### The gateway
Roughly S$11–13 per block in parts, so **S$0.12–0.24 per home** at 50–100 flats — noise against the target. But its real cost is the **recurring backhaul subscription** and getting permission to site it in an HDB common area. That is a monthly cost per block and does not belong in a per-unit figure.

---

## 6. Regulatory position — verified from primary sources

- **433.05–434.79 MHz is an authorised short-range device band in Singapore** under IMDA TS SRD, Issue 1 Revision 3, September 2023, Table 1 sub-band 26a, at a maximum of **10 mW e.r.p.** with a duty cycle of 10% or less. https://www.imda.gov.sg/-/media/imda/files/regulation-licensing-and-consultations/ict-standards/telecommunication-standards/radio-comms/imdatssrd.pdf
- **Operation is licence-exempt** — listed at 10 mW ERP under item 13 of the First Schedule to the Telecommunications (Exemption from sections 53, 54(1)(b) and 55) Notification, Cap 323 N 1, as amended by S 588/2023. https://sso.agc.gov.sg/SL/TA1999-N1
- **Our duty cycle is about 0.003%** — roughly 3,000× inside the ceiling.
- **The band is shared and unprotected.** Singapore also allocates 430–440 MHz to the Amateur Service on a secondary basis. The design therefore assumes interference and uses acknowledgement and retry rather than a clean channel. *State this as a design choice, not a caveat.*
- **To sell**, a Telecommunication Dealer's Licence is required, plus registration under **ESER** — no fee, no pre-registration evaluation, number issued on acceptance of an online declaration, valid five years. IMDA GUIDE EQR Issue 1 Rev 13, March 2026, §2.2.1.4 and §2.4.1. https://www.imda.gov.sg/assets/22c44a5f-08fc-4d58-bfa0-f83a5cbd2838.pdf
- **Fallback band: 917–925 MHz**, widened from 920–925 MHz on 1 September 2023, up to 500 mW e.r.p. Do not describe 920–925 as current.
- **60 GHz (57–64 GHz) at 100 mW e.i.r.p. is also licence-exempt**, so a 60 GHz presence sensor is legal without a licence.

### Never claim
"No approval or registration required" · "IMDA-approved" or "IMDA-certified" (ESER is self-declaration; IMDA evaluates nothing) · any power above 10 mW at 433 MHz, or framed as EIRP or conducted rather than e.r.p.

### Still open
**There is no published prototype or pilot exemption.** The nearest provision covers personal use not for sale or hire, which deploying into third parties' flats may not satisfy. **Needs a written answer from IMDA before any unit goes into a flat.** Contact: TLSAPPN@imda.gov.sg

### Three corrections from the architecture design (27 Dec 2026)

Found while designing the system architecture. Each contradicts something previously written.

**1. The radio cannot acknowledge. The claim must change, or the part must.**
The VG4455 is **transmit-only** — a transmitter, not a transceiver. So the statement that the design "uses acknowledgement and retry rather than a clean channel" is **not supported by the bill of materials**. What a transmit-only node can do is send each message several times with random spacing, which addresses interference just as honestly. **Say "each message is sent more than once" and never "acknowledgement and retry"**, unless the radio is changed to a transceiver, which costs more and more power.

**2. The gateway is a microcontroller, not a small computer.**
S$11–13 buys an ESP32-class part. That rules out Linux, containers, Python or a local database on the gateway, and it means the **backhaul is WiFi or Ethernet at the block, not cellular** — a 4G module alone breaks the budget. Consequence nobody has addressed: **somebody must provide an internet connection and mains power in an HDB common area, and grant permission to site the box there.** That is a deployment blocker, not a detail.

**3. A node heartbeat is mandatory — and it is free. (Corrected 27 Dec 2026.)**
Without a regular "I am alive" message, a dead cell and a quiet flat are indistinguishable, which is the entire product.

**An earlier version of this note said a heartbeat costs about 50% more radio energy and that the battery claim needed re-checking. That was wrong and is withdrawn.** It assumed each event is transmitted as it happens, plus a separate heartbeat on top. The energy budget rules that out before the heartbeat is even considered: at roughly 7 events a day, transmitting a toilet door per-event costs about **95 mAh/year against a 27 mAh/year budget**. So nodes **must** count locally and send a small summary packet on a fixed schedule — about twice a day — whatever happens in the flat.

**That schedule is the heartbeat.** A node that reports in saying "nothing happened" is alive and seeing genuine stillness; a node that stops reporting is broken. The two are indistinguishable without a heartbeat and trivially separable with one, and **no extra transmission is needed, so no extra energy is spent.** The packet also carries the sequence number, loaded battery voltage, **current door state** — which is what catches a magnet that has fallen off — and the event and retry counts, all free once the radio is already open.

**The battery figures stand as they were** (8 nominal / 4–6 derated / 3–5 claimed) and need no heartbeat recalculation.

### The engineering consequence
**10 mW e.r.p. is a low ceiling**, and many cheap 433 MHz transmitter modules exceed it once a resonant antenna is fitted, so each module's rating must be checked and padded down. That power limit — not any regulation — is what constrains the link through HDB concrete, and it is why the gateway sits inside the block rather than relying on long range.

---

## 7. The market

- **Over 230 Active Ageing Centres nationally**, up from 154 two years earlier. MOH, 5 March 2026. https://www.moh.gov.sg/newsroom/speech-by-mr-tan-kiat-how--senior-minister-of-state--ministry-of-digital-development-and-information---ministry-of-health--at-the-ministry-of-health-committee-of-supply-debate-2026--on-5-march-2026/
  *(An earlier series gives 119 in 2023 and 223 by April 2025 — consistent, but cite the March 2026 figure as current.)*
- **The Health Information Act 2026**, enacted 3 February 2026, creates a framework for sharing identifiable health information for healthcare *and community health services*, explicitly permitting prescribed non-NEHR information to be shared "to facilitate community-based care and outreach." https://sso.agc.gov.sg/Acts-Supp/1-2026/Published/20260212
- **AIC already shares data with community care providers** so they can engage and provide befriending or care to vulnerable seniors.
- **MOH stated in March 2026** that seniors undergo multiple assessments by different providers, duplicating work and risking uncoordinated care plans — and announced the fix in the same speech. Describe this as the problem *being addressed*, not an untouched gap.
- **There is always a 10–20% gap** in the Silver Generation Office's records of seniors living in an estate. MOH, 7 May 2026. *That is about records, not about seniors falling ill unnoticed.*
- **Academic view, December 2025:** a risk of fragmented care with overlaps or gaps, mixed referral pathways, limited visibility of services and unclear coordination roles. Annals of the Academy of Medicine Singapore. https://annals.edu.sg/singapore-active-ageing-centres-2-0-model/

### Multi-centre operators — verified counts

| Operator | Centres | Source |
|---|---|---|
| NTUC Health | **25+** *(their FY2025 report says 25 in one place, 26 in another)* | https://assets.ntuchealth.sg/nh/Documents/Annual-Report-for-the-Financial-Year-ended-31-December-2025-v2.pdf |
| Thye Hua Kwan | 18 | https://www.thkmc.org.sg/centre-directory/ |
| Fei Yue | 13 | https://fycs.org/ |
| St Luke's ElderCare | 12 | https://chopeaseat.slec.org.sg/ |
| Lions Befrienders | 10 | https://www.lionsbefrienders.org.sg/who-we-are/ |
| Montfort Care | 10+ | https://montfortcare.org.sg/ |
| Care Corner | 9 *(7 AAC + 2 AAC Care)* | https://www.carecorner.org.sg/service-points-directory |
| Methodist Welfare Services | 7 *(plus one mobile service)* | https://www.mws.sg/active-ageing-centres/ |

*These eight were the only operators checked — this is not a proven national ranking. TOUCH, AWWA, Allkin and others were not checked.*

**Not published for any operator: how they share client records between their own centres.** Do not claim they cannot. The right move is the question: *"When a senior visits your other centre, what can staff there see?"*

---

## 8. Buyers

**Three roles, which must not be conflated.** The **user** is the coordinator at a centre. The **buyer** is a multi-centre operator. The **recipients** — the organisations a case is routed to — are *not* customers; they get a message and click acknowledge.

**Primary buyer: a multi-centre operator.** The pitch is not coordination and not discovery:

> *You have two thousand clients and capacity to visit forty a week. We tell you which forty changed since you last looked.*

Staff efficiency, measurable, and a decision one operator makes alone without touching national governance.

**AIC** is both the route to national scale and the likeliest competitor. Position as the layer that feeds their referral system, state the risk, claim no agreement.

**Town councils and grassroots** are a secondary *signal source* — they hold pest complaints, arrears and hoarding reports — not a buyer. *(Their budgets and whether senior welfare sits with them or with the RC/PA side has not been researched.)*

**The incentive problem:** the operator pays, the senior benefits, and the savings — avoided crises, avoided admissions — land on the healthcare system and the state. So sell **staff efficiency** to an operator and **outcomes** to AIC or MOH. Pitching outcomes to an operator describes a benefit that never reaches their budget.

**Business model:** per-senior-per-month to the operator, plus hardware at cost or leased. Pricing is not set — label it an estimate.

**The ask:** a pilot, not money. One multi-centre operator, one district, six months, using their own existing records as the starting data.

---

## 9. Competition

- **AIC's systems** — see section 2. Coordination is solved. Do not claim otherwise.
- **Alarm and monitoring products** (e.g. Birdhouse, advertised from around S$25/month) — these tell you something happened. They do not reconcile sources, weigh confidence, respect eligibility, split work or chase anyone.
- **Generic case management software** — a filing cabinet. No detection, no triage, no agent.
- **Enhanced home care fall monitoring** — already exists, for enrolled clients.

**Do not claim** that operators use WhatsApp and spreadsheets to share client information. No public source supports it.
