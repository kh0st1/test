# Gotong — Purpose and Architecture: durable reference

**What this file is.** A permanent archive of *why this project exists* and *how it is built*. It assumes you have never heard of the project and cannot see the conversation that produced it. It is deliberately longer and more detailed than the team report, because its job is to survive the loss of everyone's memory.

**Sources this file was written from.**
- `report/FACTS.md` — the declared single source of truth, dated 26 December 2026. Anything in this file that conflicts with a later FACTS.md loses.
- `report/01-purpose.md` and `report/02-architecture.md` — the written-up sections.
- `deck-content-brief.md` — **superseded.** It predates the pivot, the sensor change, the costing and the regulatory work. Where it contradicts FACTS it is recorded here as an *earlier position*, clearly marked, because knowing what was abandoned and why is part of the record.

**How to read the markings.**
- Plain text = read directly from the sources.
- *[INFERRED]* = my reasoning, not in any source. Treat as a hypothesis, not a decision.
- *[SUPERSEDED]* = the old position, kept for the record. Do not present it.
- *[GAP]* = something genuinely undecided or unverified. These are the most important parts of this file.

**Working name:** **Gotong**, from *gotong-royong*, the Malay/Indonesian idea of communal mutual aid. It is a placeholder; the team may rename.

**Project context:** an NYP student team entry for the NYP × Alibaba hackathon. Use `[TEAM NAME]` and `[ROLE]` placeholders; no credentials are to be assigned to anyone.

---

## Contents

1. [The binding honesty rules](#1-the-binding-honesty-rules)
2. [Purpose](#2-purpose)
   - 2.1 [The one line](#21-the-one-line)
   - 2.2 [The person this happens to](#22-the-person-this-happens-to)
   - 2.3 [The shame spiral](#23-the-shame-spiral)
   - 2.4 [Why deterioration is invisible day to day](#24-why-deterioration-is-invisible-day-to-day)
   - 2.5 [Services existing is not the same as services reaching her](#25-services-existing-is-not-the-same-as-services-reaching-her)
   - 2.6 [Two people: who suffers vs. who operates the software](#26-two-people-who-suffers-vs-who-operates-the-software)
   - 2.7 [The thesis, stated precisely](#27-the-thesis-stated-precisely)
   - 2.8 [What is claimed and what is not](#28-what-is-claimed-and-what-is-not)
   - 2.9 [What the narrowing cost and what it bought](#29-what-the-narrowing-cost-and-what-it-bought)
3. [The ground the system sits on: what AIC already runs](#3-the-ground-the-system-sits-on-what-aic-already-runs)
4. [Architecture](#4-architecture)
   - 4.1 [The three surfaces and who installs what](#41-the-three-surfaces-and-who-installs-what)
   - 4.2 [What is in the flat and in the block](#42-what-is-in-the-flat-and-in-the-block)
   - 4.3 [The five verbs](#43-the-five-verbs)
   - 4.4 [The escalation ladder, tier by tier](#44-the-escalation-ladder-tier-by-tier)
   - 4.5 [Climbing past a "no": the three-condition gate](#45-climbing-past-a-no-the-three-condition-gate)
   - 4.6 [The consent model](#46-the-consent-model)
   - 4.7 [Reading a reply: five outcomes, not two](#47-reading-a-reply-five-outcomes-not-two)
   - 4.8 [The contact budget](#48-the-contact-budget)
   - 4.9 [Why a refusal usually contains the need](#49-why-a-refusal-usually-contains-the-need)
   - 4.10 [The risk model: two axes, never one number](#410-the-risk-model-two-axes-never-one-number)
   - 4.11 [Signal value, and which signals rank where](#411-signal-value-and-which-signals-rank-where)
   - 4.12 [The referral lifecycle](#412-the-referral-lifecycle)
   - 4.13 [The append-only log](#413-the-append-only-log)
   - 4.14 [When a case actually closes](#414-when-a-case-actually-closes)
5. [Two escalations that must never be confused](#5-two-escalations-that-must-never-be-confused)
6. [Open questions, unverified assumptions and named gaps](#6-open-questions-unverified-assumptions-and-named-gaps)
7. [Superseded positions from the old deck brief](#7-superseded-positions-from-the-old-deck-brief)
8. [Lines that carry the argument](#8-lines-that-carry-the-argument)
9. [What is covered elsewhere](#9-what-is-covered-elsewhere)

---

## 1. The binding honesty rules

These are not presentation advice. They are constraints on what the project is allowed to say, and they shaped the architecture as much as any technical decision did. Anyone writing a slide, a report or a line of pitch copy is bound by them.

1. **No traction exists.** No users. No pilot. No revenue. No customers. No waitlist. No signed partner. Nothing may imply otherwise. Where a pitch framework demands a traction slide, the real position is stated: a working prototype built for a hackathon, plus the validation work actually done.
2. **No team credentials.** `[TEAM NAME]` / `[ROLE]`. It is an NYP student team and no expertise is to be claimed for anyone.
3. **Label every estimate as an estimate, at the point it appears** — not in a footnote, not once at the start.
4. **Cite only sourced figures.** Anything unsourced is an estimate and must say so.
5. **The load-bearing assumption is unverified** — that centres currently visit on a cycle rather than by need. No Active Ageing Centre visit frequency and no caseload ratio is published anywhere the team could find. This must be said out loud, not discovered by an audience.
6. **Never say "they cannot" or "they will not"** about AIC. The permitted phrasing is **"not described in anything published."** The team does not know what AIC is building.
7. **Never claim nobody detects.** Enhanced home care (HPC+) already includes round-the-clock technology-enabled fall monitoring for enrolled clients. That claim is simply false and a care-sector judge will know it.
8. **No conversation with AIC has taken place.** Nothing in the design has been shown to, discussed with, or agreed by them.

*[INFERRED]* Rules 5–8 are the ones most likely to be quietly dropped under pitch pressure, because each one weakens a slide. They are also the ones whose loss would be hardest to recover from in front of a sector audience. Treat them as load-bearing.

---

## 2. Purpose

### 2.1 The one line

> **AIC knows who she is. Nobody knows how she is today.**

AIC is the **Agency for Integrated Care** — Singapore's national body that assesses seniors, refers them to services and holds their care plans. She is already in the system. She has been assessed. She is on someone's list. What does not exist anywhere is a picture of how she is *this week*.

That single sentence is the whole project. Everything else explains why it is true, why it is hard, and exactly how little is being claimed.

### 2.2 The person this happens to

The project comes from one observed situation, not from a market study.

A volunteer at a home-cleaning event found a flat where something had stained the floor so badly that **cardboard laid over it had melted in**. No running water. No electricity.

The detail that matters most is not the condition of that one flat. It is the comparison across the block:

> **The seniors who had occasional help were fine. The ones living alone were not.**

The difference was not income. It was not illness. It was **whether anyone came.**

That is the entire finding the project rests on, and it is worth stating precisely because it is easy to soften into a generic "seniors in Singapore are struggling," which is both less true and less useful. The variable that separated the fine flats from the collapsed one was *contact frequency*, not need, not eligibility, not resources.

*[SUPERSEDED detail]* The older deck brief added that other flats had faeces on the floor, and said conditions like that "take months." FACTS.md keeps the melted cardboard, the water and the electricity but drops the rest. *[INFERRED]* the drop is editorial restraint rather than a correction — nothing contradicts it — but the FACTS version is what to present.

### 2.3 The shame spiral

This is the first of two things that make the problem *hard* rather than merely sad, and the one most often missed.

**The state of the flat is itself the reason she will not let anyone in.**

Run the loop:

- The flat deteriorates.
- The worse it gets, the more ashamed she is of it.
- The more ashamed she is, the less likely she is to open the door to anyone.
- Nobody comes in.
- The flat deteriorates further.

**The condition and the barrier to fixing the condition are the same thing.** It is self-feeding. There is no point in the loop where it naturally breaks.

The conclusion that follows, and the single most important sentence for anyone judging the project:

> **She is not waiting for help. She is hiding.**

She is doing the *opposite* of reaching out, and she is doing it deliberately and rationally — from inside her situation, hiding is the sensible choice. Any system built on the assumption that people reach out when they need something will never reach her. Not because the system is badly built, but because its central premise does not apply to her.

### 2.4 Why deterioration is invisible day to day

The second thing that makes it hard.

**No single morning looks different from the one before.** There is never a day on which someone could say "today it got bad." A three-week decline has no visible edge. A months-long decline has no visible edge either — it is simply a sequence of mornings, each indistinguishable from its predecessor. By the time the situation is obvious to anyone, it has been happening for months.

This is not about anyone failing to pay attention. It is a property of gradual change observed at intervals: the change is real, the observations are honest, and the change is still invisible in any one of them.

**Put the two together** and the shape of the problem is complete: a person who is sliding, who will not ask for help, and whose slide does not look like anything on any given day.

*[INFERRED]* This is also the precise argument for continuous observation over better assessment. You cannot fix an invisible-edge problem by making each snapshot sharper; you fix it by having more snapshots, or by watching between them. That is the logical bridge from the purpose to the architecture.

### 2.5 Services existing is not the same as services reaching her

This is the point most often misunderstood, so it is stated carefully and should always be stated carefully.

**The gap is not missing services.** Singapore has Active Ageing Centres, Family Service Centres, cleaning charities, financial assistance schemes, befriending programmes. **She qualified for most of them the entire time she was deteriorating.** The help was real. The eligibility was real.

Two things stopped her getting any of it:

1. **Almost all of it is application-based.** Someone has to apply — ask, apply, prove eligibility, show up. And **the people in the worst condition are the least able to apply.** This is exactly backwards: the worse off you are, the higher the bar to getting help. It is not a bug in any one scheme; it is the shared shape of nearly all of them.
2. **The information already existed, but never in one place.** Fragments of her situation sat in different organisations' records. A neighbour noticed something. A utility account was cut off. A check-in call went unanswered. A volunteer wrote a note. **Each fragment sat with someone who had no channel to pass it on and no obligation to.** No single party ever held enough of it at once to see the shape of the problem.

So the honest framing is **not** "nobody helps seniors in Singapore." It is:

> The help is real. The eligibility is real. **The *reaching* is what fails.**

*[SUPERSEDED]* The old deck brief concluded this section with "**It is a coordination failure, not an information failure.**" That line does not survive the pivot, because the project explicitly stopped claiming to fix coordination (see §2.8 — AIC does coordination and does it well). *[INFERRED]* The surviving version of the same thought is narrower: it is a *reaching* failure, where the reaching depends on noticing in time.

### 2.6 Two people: who suffers vs. who operates the software

**This is the single most important distinction in the project, and conflating the two is named as *the* design error.**

- **The senior suffers.** She is who the project is *for*.
- **The Active Ageing Centre coordinator is who would use the software.** A coordinator is the staff member at a local centre who keeps track of the seniors on their books and decides who gets visited.

The rule: **build for the coordinator, in service of the senior.**

Consequences, stated flatly: **she installs nothing, learns nothing, and logs into nothing.**

**Why conflating them is fatal.** A team that mixes the two builds a senior-facing app. That fails for the reason already established in §2.3 — *she is hiding*. Asking a hiding person to download an app, open it, and use it every day is asking her to do the one thing she is least likely to do. The failure is not in the app's design. It is in having built an app for her at all.

*[INFERRED]* Note the asymmetry this creates and keep it in mind: the person who benefits never touches the product, and the person who touches the product is not the one in trouble. Every usability question therefore has two answers — "does the coordinator find this usable" and "does this respect her" — and they are different questions.

### 2.7 The thesis, stated precisely

Every system AIC runs is **event-based**.

An event-based system records a person's state **at a single moment when a professional is present and looking** — an assessment, a referral, a care plan review. Each one is a snapshot. Each is accurate at the instant it is taken.

**Nothing observes the weeks in between.**

> **A quarterly assessment cannot see a three-week decline.**

Therefore:

> **We claim only the gap between visits.**

### 2.8 What is claimed and what is not

**What is claimed.** That there is a blind spot between scheduled contacts, and that it can be **partly** filled by noticing changes continuously rather than at review time. Note the word *partly*; it is deliberate.

**What is explicitly not claimed.** Three things, and each was once claimed and then dropped:

| Not claimed | Why not |
|---|---|
| **Not discovery.** | The project does not find people nobody knows about. Every senior in scope is **already on someone's list.** There is no way to see someone who is in no system at all, and pretending otherwise collapses under one question from anyone who works in the sector. |
| **Not coordination.** | AIC already does coordination, and does it **well**. Claiming to fix coordination means claiming AIC's live systems do not work. They do. |
| **Not detection of emergencies nobody currently detects.** | Enhanced home care already includes round-the-clock technology-assisted fall monitoring for enrolled clients. Saying "nobody detects falls" is false, and a care-sector judge will know it immediately. |

**The claim that *is* defensible about what is absent:** **automated detection and triage — deciding who needs attention *before* a human has opened a case — is not described in anything published.** BRIGHT's own published referral workflow *begins* with "identify seniors with care issues," carried out by people. Note the careful wording: *not described in anything published*. Never "they cannot." Never "they will not."

### 2.9 What the narrowing cost and what it bought

An earlier version of the project tried to claim more: find the hidden seniors, *and* coordinate the response. Both were cut. The record of what each cut cost and bought:

**Given up: discovery.** Finding people nobody knows about is a genuinely bigger and more impressive claim. It was cut because there is no mechanism to see someone who is in no system, and the pretence does not survive questioning.

**Given up: coordination as a selling point.** AIC runs live systems for referrals, assessment and shared care plans. Claiming to fix coordination means claiming those do not work.

**Given up: calling the cheap radar sensor "fall detection."** It detects presence and stillness, not falls. Those are different things, and the gap between them is exactly the kind of overclaim that ends a pitch.

**What the narrowing bought:**

1. **One claim that can actually be defended.** "Between the visits" is small enough to be true and specific enough to be testable.
2. **A clean relationship with what already exists.** The system sits *alongside* AIC's systems rather than competing with them — both more accurate and an easier conversation to have.
3. **A real story about what is genuinely absent** — the automated detection-and-triage gap above.

> **A narrow claim that survives questioning is worth more than a broad one that collapses.** That is the whole reason for the cut.

---

## 3. The ground the system sits on: what AIC already runs

The architecture only makes sense against what already exists. All of the following is verified.

| System | What it does | Status |
|---|---|---|
| **BRIGHT** | Referrals and case assignment — submit a referral, assign it to a provider, track it to admission, match by sub-region, distance and vacancy | **Live since January 2025** |
| **interRAI** | The common assessment instrument | In use |
| **CCPS** | One shared care plan, carrying goals, services and progress notes | **Rolling out from October 2026** |

Each of Singapore's **85 sub-regions** has an **Integrated Community Care Provider** — Active Ageing Centre, senior care, home care and home therapy working as one entity. From **28 September 2026**, 25 sub-regions soft-launched with *provider staff* rather than AIC handling referrals.

**What is not described in anything published:** automated detection and triage — deciding who needs attention before a human has opened a case.

**The named competitive/regulatory risk:** from **early 2027** the **Health Information Act** lets healthcare clusters pass AIC a vulnerable senior's contact details and broad risk flags, so AIC can prioritise outreach. **That is adjacent to this project's core claim.** Nothing published says whether it extends into continuous monitoring. *[INFERRED]* This is the single most likely thing to make the project redundant, and it has a date on it.

**Also true and never to be contradicted:** enhanced home care (HPC+) already includes round-the-clock technology-enabled fall monitoring for enrolled clients.

---

## 4. Architecture

Before anything else, hold §2.6 in your head: two different people, the senior who suffers and the coordinator who uses software, and mixing them up is the main error to avoid.

### 4.1 The three surfaces and who installs what

The system shows a **different face to each group**. **Nobody sees all three.**

| Who | What they get | What they install |
|---|---|---|
| **The senior** | WhatsApp messages from **her own centre's account**, **openly automated**, **in her language** | **Nothing** |
| **Her family** | A phone app — **this is the real download** | The app |
| **The coordinator, and partner organisations** | A web dashboard. Partner organisations acknowledge a referral through a link, with **no account** | Nothing |

**Why each surface is built that way:**

- **The senior gets WhatsApp** because *she already has it.* Nothing new to learn, nothing new to open. The messages come **from her centre's account** — an organisation she already knows — **not from a brand she has never heard of.** And they say plainly that they are automated: **the system does not pretend a person is typing.**
- **The family gets the app** because the family is the group with both a *reason* to install something and the *ability* to do it. They are also, usually, **the ones who persuade her to enrol in the first place.**
- **Partner organisations get a link with no account, on purpose.** A referral that requires somebody to register, remember a password and log in **is a referral that sits unread.** They click, they see the case, they acknowledge. **That is the whole interaction.**

**The honest phrasing of the install burden** — use this wording:

> **Nothing for her to install, charge, wear or learn. One twenty-minute visit, once, by whoever enrols her. Her daughter installs the app. We fit the sensors. She installs nothing.**

### 4.2 What is in the flat and in the block

Part numbers, prices and radio rules belong to the sensors-and-cost record, not here. What follows is only **what each piece is for**.

#### In the flat — two battery sensor nodes

**Node A sits on the front door.** It answers **two** questions.

1. **Did she go out today?** A contact on the door frame reports when the door opens and closes. **That is the single clearest sign of someone still engaging with the world outside the flat.** (The costed implementation is a Hall-effect sensor rather than a mechanical reed switch, but both do the same job: detect a magnet moving away as the door opens. The choice is a cost argument, recorded in the sensors file.)
2. **Is the flat dangerously hot, or persistently damp?** A temperature and humidity reading, taken **at intervals**. The thresholds being looked for: a flat **above roughly 32–35°C**, or **sitting above roughly 70–80% relative humidity**. These are conditions that are a health risk in themselves, and are often a sign that something else has failed.

**Node B sits on the toilet door.** It answers **one** question: **is she up and moving about inside the flat?** The same kind of door contact, nothing more.

**Node B used to be on the fridge.** It was moved because **people use the toilet several times a day with far more regularity than they open a fridge**, which makes it a stronger signal of ordinary daily living.

#### In the block — one gateway

**One mains-powered gateway is shared across 50–100 flats.**

The sensor nodes are tiny battery devices that send **very short, very weak** radio messages. **They cannot reach the internet on their own, and that is deliberate — we do not want them to.** The gateway listens for those messages and passes them on.

**Why the gateway sits inside the block** rather than relying on long range from each flat: it is **forced by how little power the nodes are allowed to transmit at** (10 mW e.r.p. at 433 MHz in Singapore — the limit itself belongs to the regulatory record). **HDB concrete does the rest of the arguing.**

**The gateway's hardware cost is small** — roughly S$11–13 per block in parts, which at 50–100 flats is **S$0.12–0.24 per home**, noise against the budget. **Its real costs are elsewhere:** the **monthly data connection (backhaul subscription)** and **getting permission to site it in an HDB common area.** **Neither is solved.**

> **[GAP] The gateway is not designed.** Beyond "listen for the nodes and pass the messages on," nothing about it has been specified. Open: **what exactly it does with each message**, **how it reaches our servers**, **whether it stores anything locally**, and **what happens to readings while it is offline**. There are no answers to those questions. **Do not present any.**

#### Node C — optional, mains powered, only sometimes

A third node, fitted **only where a concern is already established** — **not by default, not for everyone.**

It is an **mmWave presence module** (HLK-LD2410C class). "mmWave" means millimetre-wave radar: it bounces a radio signal off the room and detects whether a body is **present** and whether it is **moving**. It needs **mains power**, which is why it is not part of the standard install.

> **It is NOT fall detection and must never be called that.**

Cheap radar of this class gives you **presence and movement, nothing more.** Real fall detection needs a dedicated and more expensive module (Seeed MR60FDA2 class, S$25–35) and **in practice is less reliable than the marketing suggests.**

**What Node C genuinely closes** is a real blind spot: **a plain motion sensor that sees *no* motion cannot tell you whether someone is asleep or unconscious.** Radar can at least tell you somebody is in the room and has stopped moving.

#### What was deliberately left out, and why

| Left out | Why |
|---|---|
| **Camera and microphone** | **Dignity, first.** And **physics second** — both are continuous-power devices, so neither can run on a battery for years. |
| **Wearable** | It only works if she **wears it and charges it.** And if she stops wearing it, **non-wear is ambiguous** — you cannot tell it apart from anything else. |
| **Air quality: gas, VOC and particulate sensors** | Gas sensors need a **heated element**; particulate sensors need a **fan**. Both draw milliamps **constantly**, which means mains power. **This is the real reason "air quality on battery" does not work.** |
| **Ambient light sensor** | **Dropped** from the costed design. The old claim that **a dark flat at night indicates a power cut** was removed along with it, **because without the sensor it was no longer true.** |

#### The design rule that governs battery life

A battery sensor must **either**:

- **draw nothing at all until something happens** — a contact closes and wakes the chip — **or**
- **be readable at intervals and then put back to sleep.**

**Those designs last years. Anything that has to sense *continuously* lasts months.** And at two messages a day, **the radio usually burns more power than the sensor does.**

*[INFERRED]* This one rule explains, by itself, every exclusion in the table above. It is worth stating before the exclusions rather than after, because it turns a list of refusals into a single principle.

### 4.3 The five verbs

Every case goes through these five steps, in this sequence.

1. **Notice.** Pull the scattered signals into **one view of who is sliding.** The sensors are part of this, **but only part.**
2. **Ask.** Check with **her** first, in **her own language**, **before anybody else is told anything.**
3. **Rank.** Work out **who needs someone today and who needs someone this month** — and show the coordinator **why, not just a score.**
4. **Match.** Route the case **only to organisations that actually serve her block and can actually do the job needed.**
5. **Finish.** **Split** the work between whoever is doing what, **chase** it, and **confirm that someone turned up.**

**Note the ordering exception.** Step 4 happens **before** step 2 in practice. This is deliberate and has its own rule: **match before you ask.** **Never offer her something you cannot deliver.**

*[SUPERSEDED]* The old brief's summary of the five verbs was: *"Most systems stop at notify. Ours doesn't stop until someone has confirmed it's done."* The substance survives in verb 5 and in §4.14. Its positioning line, *"We don't monitor her. We represent her"* — the agent as her advocate, not her watcher — is not in FACTS.md. *[INFERRED]* It is compatible with everything in the current design, but it is no longer sourced, so do not treat it as approved copy.

### 4.4 The escalation ladder, tier by tier

**This is the spine of the system.** It runs in **one direction** and **each rung has a condition** that must be true before it is reached.

| Stage | What happens | What has to be true |
|---|---|---|
| **Enrol** | **Family persuades her.** She **consents**. She is told **exactly** what would cause us to contact her, and when we would go past her. | Her consent, **with the thresholds explained up front** |
| **Learn** | **Two weeks of watching, no action.** We find out what **normal looks like for her.** | Nothing — this is the baseline period. Nothing is scored yet. |
| **Tier 1 — ask her** | A WhatsApp message from her centre, in her language. | **A signal that something has changed** |
| **Tier 2 — family and nearest neighbour** | **A small, named circle** is told. | **Only if she declines *and* the trend is getting worse.** Both, not either. |
| **Tier 3 — organisations** | A case is **routed to services that can help** (cleaning, befriending, financial aid, utilities). | **The deterioration has continued past Tier 2** |
| **Record** | What happened is **written down against the case.** | — |
| **Ongoing support** | **She stays enrolled**; the baseline carries on. Walking group, support group, financial schemes — matched from what the system now knows. | — |

**Points worth holding onto:**

- **The "Learn" period is two weeks and produces no action at all.** Its output is *her* normal, not a population normal. A senior who leaves the flat twice a week is not compared against one who leaves daily.
- **Tier 2's gate needs both conditions.** A refusal alone does not reach Tier 2. A worsening trend alone does not reach Tier 2. *[INFERRED]* This is what stops Tier 2 from becoming the default rung the moment anyone says no.
- **Tier 3 contacts organisations, and Tier 2 contacts people who know her.** The order is deliberate: people before institutions.
- **Record and Ongoing support are stages of the ladder, not afterthoughts.** The ladder does not end at "someone was told."

### 4.5 Climbing past a "no": the three-condition gate

This is the part the team must be able to defend under questioning.

> **Ask her first, but do not require her yes to act.**

Going past a refusal needs **all three** of the following. **Not any one of them. All three.**

1. **Deterioration that has continued over a set number of days.** *(The number is not specified in any source — see §6.)*
2. **A second, *independent* type of signal** — **not more of the same signal.** Two weeks of the same door sensor saying the same thing is one signal, not two.
3. **A coordinator's sign-off — a named human agrees.**

**And she was told those exact thresholds when she enrolled.**

> **Nothing happens that she was not warned about.**

*[INFERRED]* The force of this gate comes from condition 2 plus condition 3 together: condition 2 makes it hard for a single faulty sensor to drive an escalation, and condition 3 makes it impossible for the software to escalate on its own at all. Either one alone would be much weaker.

### 4.6 The consent model

#### One yes unlocks one thing

Consent here is **not a single checkbox that turns everything on.** **Each yes unlocks one specific thing.**

> **One word in, one word out.**

If she agrees to a cleaning referral, **that is what happens** — it does **not** also open the door to a befriending visit, a financial assessment, or telling her son.

Her entire burden is **one word**. No form, no agency to find, no eligibility to prove. The shape of the ask:

> *"A cleaner from [org] can come Tuesday morning. Shall I arrange it?"* — **Yes.**

#### Match before you ask

**Check eligibility and real availability *before* offering**, so that **you never put a question to her you cannot honour.** A promise that evaporates **costs more trust than silence would have.**

*[INFERRED]* This is also why match (verb 4) sits before ask (verb 2) in execution order — the two rules are the same rule seen from different ends.

#### Precisely what happens on a refusal

**Three things, and the order matters.**

1. **The channel closes genuinely.** **Not** "closes until we try again next week." Not a softer reminder in three weeks. **It closes.**
2. **The case does not vanish.** **Third-party signals were never hers to consent to in the first place** — her attendance at the centre, an unanswered call from staff. **Those keep flowing**, so **the case stays with the coordinator at a lower tier**, fed only by those.
3. **The bar goes up.** **After a no, it takes *more* to contact her than it did before, not less.**

The test the project holds itself to:

> **A "no" puts her exactly back where she was before we existed.**

It **never leaves her worse off for having engaged with us.** The centre still knows what the centre knew. We add nothing and take nothing away.

*[INFERRED]* Point 2 is the one that invites challenge, and it is worth having the answer ready: the claim is not that consent is irrelevant, it is that you cannot consent on behalf of a centre to its own attendance records. Those records existed before enrolment and continue after refusal regardless of this system. What refusal closes is *the channel to her*.

### 4.7 Reading a reply: five outcomes, not two

**A naive system reads a reply as "yes help me" or "no I'm fine" and throws away everything else.** Real replies from real people do not sort into two bins. **There are five.**

| What came back | What the system does |
|---|---|
| **Asks for help** | **Proceed.** This is the easy case. |
| **Says she's fine** | **Logged** — but see the rule in §4.11: **this cannot close a case by itself.** |
| **The reply doesn't parse** | **Goes to a human.** **Low coherence is a signal, not an error.** A reply that has stopped making sense is **itself information about her state.** |
| **No reply at all** | **Never escalates on its own.** **A flat battery and a crisis look identical from here.** It must be combined with something else. |
| **Discloses something serious** | **Straight to a named human**, **skipping every tier and every timer.** No queue, no waiting period. |

**Why the third and fifth outcomes are the ones that justify building this properly:**

- A two-outcome system treats **an incoherent reply as a parsing failure to retry** — and retrying is precisely the wrong response to a person whose language is deteriorating.
- A two-outcome system treats **a disclosure of something serious as just another "asks for help"**, to be queued behind the others.

*[INFERRED]* The fourth outcome deserves emphasis of its own, because it is the one a monitoring product gets wrong by default: silence is the single most tempting thing to alarm on, and it is the least trustworthy signal in the system.

### 4.8 The contact budget

There is a **hard ceiling** on how often the system may reach out.

| Rule | Value |
|---|---|
| **Minimum gap between contacts** | **48 hours** |
| **Maximum contacts** | **3 per 10 days** |
| **After a refusal** | The interval **doubles** |
| **After three unanswered messages** | **Stop asking** |

#### The reasoning behind all four numbers

**One principle:**

> **Setting a boundary must *reduce* contact.**

If pushing back makes the system message her **more**, then **a nuisance has been built** — and **a nuisance gets blocked or ignored**, at which point **the channel is lost entirely and she is worse off than before.** The system's own interest and her interest point the same way here.

**The second reason:** the budget is what **keeps an automated system from behaving in a way no human coordinator would.** A coordinator who got no answer three times **would stop and try something else.** So does this.

*[INFERRED]* Note how the four numbers interlock. The 48-hour floor plus the 3-per-10-days ceiling means the system cannot use its full allowance in a burst. The doubling rule makes each refusal cost the system more than the last. The three-strikes rule caps the whole thing. They are not four independent settings; changing one without the others breaks the principle.

### 4.9 Why a refusal usually contains the need

**This is described as the most useful observation in the whole design, and it is easy to miss.**

People **decline help and explain their specific problem in the same breath**:

> *"I've just been lazy, my knee hurts, I won't take the stairs."*

**That is a no.** It is **also**:

- a **knee problem**,
- a **stairs problem**, and
- **a reason she has stopped coming to the centre.**

**A system that reads only the "no" and files it throws away the actionable half of the message** — the half that tells you exactly what to offer next.

**So refusals are not dead ends to be counted. They are read, and what they disclose is kept — even as the refusal itself is honoured.**

*[SUPERSEDED, but worth keeping]* The older brief carried the consequence further: that example **"turns a welfare visit into a physiotherapy referral and possibly a lift-access case for the whole block."** That is not in FACTS.md. *[INFERRED]* It is a strong illustration of why the half you keep matters, and it is not contradicted by anything current — but it is unsourced, so present it as an illustration, not a capability.

### 4.10 The risk model: two axes, never one number

**Every case carries two scores, not one.**

- **Urgency** — **how bad is this, and how fast is it getting worse?**
- **Confidence** — **how much does the system trust its own reading of the situation?**

#### Why collapsing them into one number is wrong

Collapse the two and **you lose the cell that matters most**:

> **High urgency with low confidence buys verification, not dispatch.**

Go and check. **Do not send the cavalry.**

**A single number cannot express "this looks very bad but we might be reading it wrong."** And acting on a bad reading as if it were a certain one is **how you burn out both the staff and the senior's trust.** Sending an emergency team on a weak signal **burns the trust you need for the next ten cases.**

*[INFERRED]* The symmetric point is worth noticing too: a **confident "probably nothing"** and a **shaky "might be dying"** can produce the same single score, and they call for completely opposite responses. That framing comes from the older brief and is consistent with FACTS.

#### Every case carries its reasoning

**Every case also carries the ranked list of contributing signals.** The coordinator **sees what the system is reacting to, in order of weight, and can disagree with it.**

The intended experience: a coordinator reads something like *"six days no door openings, befriender note last week, fridge unopened since Tuesday"* and **checks the reasoning themselves.** (That example predates the fridge→toilet change; the *form* of the explanation is the point, not the specific signals.)

*[INFERRED]* "Show why, not just a score" (verb 3) and "carries the ranked list of contributing signals" are the same requirement stated twice. It is effectively a hard constraint on the ranking model: whatever computes the scores must be able to produce an ordered, human-readable list of what drove them. That rules out an approach whose output is only a number.

### 4.11 Signal value, and which signals rank where

#### The principle

> **Signal value = how reliable it is × how likely it is to ever be generated at all.**

**The second half is the part people forget.** **A perfectly reliable signal that never arrives is worth nothing.**

**The highest-value signals turn out to be boring and free:**

- **A drop in attendance at the centre.**
- **An unanswered check-in call.**

**The lowest-value signal is a neighbour report** — **not because neighbours are unreliable**, but because **nobody installs an app to report a neighbour.**

#### The ranking, as far as the sources go

FACTS.md gives only the top and the bottom: attendance drop and unanswered check-in call at the top, neighbour report at the bottom.

*[SUPERSEDED source, substance consistent]* The older deck brief contains the only full ranking table that exists in any source. FACTS.md does not contradict any row of it. Recorded here because a future reader will want it and it exists nowhere else:

| Signal | Why it ranks where it does |
|---|---|
| **Attendance at the centre drops** | Already recorded, **free**, **non-verbal**, **early**. Described as **the best signal available.** |
| **No answer at the door, or yesterday's meal untouched** | **Somebody is at her door most days already.** Called **the most underused signal in the sector.** |
| **Befriender or staff visit note** | **The best human observation**, where she is enrolled. |
| **What she says contradicts what she does** | **The most valuable thing the system computes.** **Goes to a human, never back to her.** |
| **Neighbour report** | **Near zero.** **Nobody installs an app to report a neighbour.** |

*[INFERRED]* The fourth row — the say/do contradiction — is not a sensor reading but a *derived* signal, and the instruction that it goes to a human and **never back to her** is a design constraint in its own right: the system must never confront her with the discrepancy. Nothing in FACTS.md repeats this, which makes it the most important thing in this table to re-decide deliberately rather than inherit silently.

#### The two rules that fall out of the principle

1. **A reassuring self-report can never close a case.** **"I'm fine" is data, not a conclusion.** *(The older brief adds the sharper version: "I called and she said she's fine" is **the lowest-trust input in the system and the one that closes tickets today.**)*
2. **You need at least one non-verbal channel.** **She can say anything she likes over WhatsApp. She cannot make herself appear at the Tuesday group.** **That asymmetry is why the sensors and the attendance record exist at all.**

*[INFERRED]* Rule 2 is the justification for the entire hardware programme. If you ever find yourself defending the sensors on grounds of what they detect, you have the argument the wrong way round: they exist because they cannot be talked to.

### 4.12 The referral lifecycle

**Noticing is the easy part. The system earns its place in the last two verbs.**

#### How a case is routed, step by step

1. **Match before you ask.** Before anything is offered to her, the system checks **which organisations serve her block** and **which of those can actually do the job the case needs.** **Never offer what cannot be delivered.**
2. **Route only to who qualifies.** The case goes to organisations that **serve her block** and **can do that specific job** — **not to a broadcast list.**
3. **Recipients acknowledge through a link.** **No account, no login.** They click, they see the case, they acknowledge. **Recipients are not customers** — they get a message and they click acknowledge. **That is the whole relationship**, and the reason for it is that **we have no right to ask them to set anything up.**
4. **Split the work.** **One case often needs more than one organisation.** The system **splits it** rather than handing the whole thing to one party and hoping.
5. **Chase it.** The case **stays open and is followed up on timers.** **This is what distinguishes the system from an alert: an alert fires and is done; a case is not done until somebody has been.**
6. **Confirm someone turned up.** The case closes **on confirmation that a person actually arrived** — **not on the referral being sent, and not on her saying she is fine.**
7. **Record what happened.** Written against the case, which then **feeds back into her baseline and into ongoing support.**

#### The five states a referral moves through

A **case** is made of **one or more referrals**, and each referral moves through the same five states:

> **drafted → sent → acknowledged → in progress → resolved**

| State | What it means |
|---|---|
| **Drafted** | The system has prepared the referral. **Nobody outside has seen it.** |
| **Sent** | **A human coordinator has released it** and it has gone to the receiving organisation. |
| **Acknowledged** | The receiving organisation **has clicked the link and confirmed they have it.** |
| **In progress** | **They are doing the work.** |
| **Resolved** | **The work is done.** |

#### The human gate

> **A human coordinator releases the referral between *drafted* and *sent*.**

**That is the human-in-the-loop gate, and it is deliberately the only one. It costs one click.**

**This is the answer to "is this thing sending messages about seniors on its own?"** **No. The system drafts; a named person at the centre releases it.**

**But** — and this is the reason it is one click and not a form — **a gate that takes a form to fill in is a gate that becomes a backlog.** So it is **one click and no more.**

*[INFERRED]* Note what this does and does not gate. It gates outbound referrals to organisations. It does *not* gate Tier 1 contact with the senior herself, which runs within the contact budget automatically. The coordinator's sign-off appears twice in the design — here, and as condition 3 of the climb-past-a-no gate (§4.5) — and those are two different sign-offs on two different things.

#### The three timers

**If a referral stops moving, the system chases it. It does not wait for the coordinator to notice.**

| Timer | Condition | What happens |
|---|---|---|
| **4 hours** | No acknowledgement | **Re-ping the same contact.** **Assume the message was missed, not refused.** |
| **12 hours** | **Still** no acknowledgement | **Escalate to a supervisor** at the receiving organisation. |
| **7 days** | **Stalled *in progress*** | **Reassign to an alternate eligible organisation.** **The need has not gone away because the first party went quiet.** |

**Read the three together:** the first two chase *acknowledgement* (the referral has not been picked up at all), on an hours scale. The third chases *delivery* (it was picked up and then stopped), on a days scale. They are not three steps of one ladder — the 7-day timer applies to a state the other two have already been passed.

### 4.13 The append-only log

> **Every state transition is written to an append-only log** — **entries are added, never edited or deleted.**

**Two things depend on this:**

1. **It is what makes the coordinator's view of a case possible in the first place.** The view is a projection of the log, not a separate record.
2. **It is what lets anyone come back afterwards and reconstruct *why* something happened** — **which referral went where, who released it, when it was chased, who went quiet.**

*[INFERRED]* A third dependency follows from §4.5 and is worth naming: the climb-past-a-no gate requires proving, after the fact, that a named human signed off and that two independent signal types were present. Without an immutable log that claim cannot be substantiated. The log is therefore part of the consent model, not just an engineering nicety.

### 4.14 When a case actually closes

> **A case closes only when every referral attached to it closes.**

**One case often needs several things at the same time** — **a visit, the utilities restored, a deep clean.**

If the case could close when the **first** or the **loudest** referral resolved, then:

> **A cleaned flat with the water still off would read as resolved.**

**It is not.** **Partial completion is not completion**, and **the data model has to enforce that rather than leaving it to a coordinator's memory.**

*[INFERRED]* This is the one place where the design explicitly chooses a data-model constraint over a process convention, and the reasoning generalises: anything that depends on a busy person remembering will eventually not happen.

---

## 5. Two escalations that must never be confused

The design contains **two separate escalation mechanisms**. FACTS.md and the architecture section both warn against confusing them in a presentation.

| | **The escalation ladder (§4.4)** | **The referral timers (§4.12)** |
|---|---|---|
| **What escalates** | Who is contacted **about the senior** | Who is chased **at a receiving organisation** |
| **Direction** | Her → her people → organisations | Contact → supervisor → a different organisation |
| **Timescale** | Days and weeks | 4 hours, 12 hours, 7 days |
| **Gated by** | Her consent, the three-condition gate, a coordinator's sign-off | Nothing — it runs automatically |
| **What it protects** | Her dignity and her boundary | The case not quietly dying in someone's inbox |

**Do not describe one using the other's language.**

---

## 6. Open questions, unverified assumptions and named gaps

**This section matters more than the settled parts.** A future reader who skips it will assume these were decided. They were not.

### 6.1 The load-bearing unverified assumption

> **The whole case for this system rests on the idea that centres currently visit seniors on a cycle rather than by need.**

- **No Active Ageing Centre visit frequency is published anywhere the team could find.**
- **No caseload ratio is published anywhere the team could find.**
- **It has not been verified.**

**If it turns out centres already visit by need, the gap being aimed at is smaller than the project thinks.** In the older brief's blunter phrasing: *if centres already triage well, "turns a rota into a ranked queue" stops being a value proposition.*

**The instruction:** **say this out loud whenever presenting, rather than letting someone find it.** It **needs a conversation with a real centre.**

### 6.2 No conversation with AIC has taken place

**Nothing in this architecture has been shown to, discussed with, or agreed by the Agency for Integrated Care.** No agreement of any kind is claimed or exists.

### 6.3 The gateway is undesigned

Repeated here because it is the largest single hole in the architecture. Beyond "listen for the nodes and pass the messages on," **nothing is specified.** Open:

- **What exactly it does with each message.**
- **How it reaches our servers.**
- **Whether it stores anything locally.**
- **What happens to readings while it is offline.**

Also unsolved, and distinct from the design question:

- **The recurring backhaul subscription** — a monthly cost per block, which deliberately does not belong in a per-unit figure.
- **Permission to site it in an HDB common area.**

### 6.4 Numbers and parameters never specified

- **The "set number of days" of continued deterioration** in condition 1 of the climb-past-a-no gate (§4.5). Every source says "a set number of days." **No source gives the number.**
- **How the two risk axes are actually computed.** Urgency and confidence are defined in words. **No source describes how either is calculated, what scale either uses, or how the contributing-signal ranking is produced.**
- **What counts as an "independent signal type"** for condition 2 of the gate. The principle is clear (not more of the same signal); **the taxonomy of signal types is not written down anywhere.**
- **How much of the escalation past Tier 2 to Tier 3 is automatic.** The ladder says Tier 3 requires "the deterioration has continued past Tier 2," but the sources do not say whether that transition has its own sign-off beyond the one-click referral release.

### 6.5 Things true of the sector that constrain the design

- **Enhanced home care (HPC+) already includes round-the-clock technology-enabled fall monitoring** for enrolled clients. Never claim nobody detects.
- **The Health Information Act risk, from early 2027:** healthcare clusters may pass AIC a vulnerable senior's contact details and broad risk flags so AIC can prioritise outreach. **Adjacent to the core claim.** **Nothing published says whether it extends into continuous monitoring.**
- **There is no published prototype or pilot exemption** for radio devices. The nearest provision covers *personal use not for sale or hire*, which **deploying into third parties' flats may not satisfy.** **This needs a written answer from IMDA before any unit goes into a flat.** Contact: **TLSAPPN@imda.gov.sg**. *(Full regulatory position lives in the sensors/regulatory record; it is flagged here because it blocks deployment of the architecture described above.)*

### 6.6 What I believe is missing from the sources entirely

*[INFERRED — none of these are gaps the sources name; they are gaps I noticed by their absence.]*

- **No software architecture.** There is no statement of what runs where — what is on the gateway, what is on a server, what model does the reply classification, what stores the log, what the dashboard is built on. The "architecture" in all sources is a *behavioural* architecture, not a technical one.
- **No data model.** Cases and referrals are described in prose. There is no schema, no statement of what a case record contains, and no account of how a senior's identity is keyed across the operator's existing records and the sensor stream.
- **No baseline algorithm.** "Two weeks learning her normal" has no stated method. What is measured, what statistic represents "normal," and what counts as a departure from it are all unspecified.
- **No account of what happens at enrolment in practice.** Who does the twenty-minute visit, what is said, what she signs or agrees to, and how the thresholds are explained to her are not written down — despite "she was told those exact thresholds at enrolment" being load-bearing for the whole consent model.
- **No failure handling for the sensors themselves.** A door sensor whose magnet falls off, or whose cell dies, produces exactly the pattern the system is looking for. The sources say "a flat battery and a crisis look identical" about *silence from her*, but never address silence from *a node*.
- **Nothing on data retention or deletion.** An append-only log of a person's door-opening patterns is sensitive. Nothing says how long it is kept, who may read it, or what happens to it if she withdraws.
- **No definition of "nearest neighbour responder"** (Tier 2). Who this is, how they are recruited, what they consent to, and what they are told about her is unspecified — and it is the one rung of the ladder that involves someone outside both her family and the professional system.

---

## 7. Superseded positions from the old deck brief

`deck-content-brief.md` is out of date and must not be used as a source. It is recorded here because the *differences* are informative: each one marks a decision that was made.

| Area | Old position | Current position | Why it changed |
|---|---|---|---|
| **One-line pitch** | *"We find the seniors who are sliding, ask them first, and then speak for them until someone actually turns up."* — note **"we find"** | **"AIC knows who she is. Nobody knows how she is today."** | **Discovery was dropped.** "We find" claims exactly what the project no longer claims. |
| **Framing of the gap** | *"It is a coordination failure, not an information failure."* | A **reaching** failure. **Coordination is solved by AIC and the project does not claim it.** | Coordination was dropped as a selling point. |
| **Node B location** | **Fridge door** reed switch, as a **proxy for eating** | **Toilet door** | **People use the toilet several times a day with far more regularity than they open a fridge** — a stronger daily-living signal. |
| **Ambient light sensor** | **Included**, giving *"a utility-disconnection proxy for about a dollar"* — a flat never showing artificial light at night being consistent with cut power | **Dropped from the costed design**, and **the power-cut claim dropped with it** | Without the sensor the claim was no longer true. |
| **Second unit alternative** | A **hall PIR** was offered as an alternative to the fridge contact, *"2–4 years only with a low-power part and an AA lithium pack"* | Not in the current design. Node B is a door contact; **Node C is mmWave, mains-powered, optional** | *[INFERRED]* PIR cannot distinguish sleeping from unconscious, which is exactly the blind spot Node C exists to close. |
| **Connectivity** | **LoRaWAN** with one mains gateway per block, **or NB-IoT** with no infrastructure at all. **Never WiFi.** | **433 MHz**, one mains gateway shared across **50–100 flats** | The costing and the IMDA work settled on 433 MHz. The "never WiFi" reasoning still holds: **it depends on a router she may not have, and transmit current kills the battery.** |
| **Battery claim** | **3–5 years on a lithium cell** | **3–5 years is still what is claimed publicly**, deliberately lower than the 4–6 year derated calculation | Same headline number, now with a calculation behind it and a deliberate margin. **Nothing has been built or measured.** |
| **Unit cost** | **S$25–45 at low volume**, labelled an estimate | **≈S$7.68 at 100 units, ≈S$7.11 at 1,000 units** per household, from LCSC prices read 26 Dec 2026 | The costing work happened. |
| **Senior-facing persona** | A **named, warm character** — *"think a void deck cat, not a mascot with a streak counter"* — on the grounds that **telling a friendly nobody "I'm not coping" is far easier than telling an institution**, described as a functional answer to the shame spiral | **Not in FACTS.md.** Current position: messages come **from her own centre's account**, **openly automated** | *[INFERRED]* These are in tension. The current design's answer to the shame spiral is institutional familiarity; the old one's was a non-institutional friend. **This looks like an unresolved design question rather than a settled reversal.** |
| **Operator counts** | *"around 16–17 centres"* across NTUC Health, THK, Lions Befrienders, St Luke's and Fei Yue; *"per-operator totals are not public"* | **Verified per-operator counts exist** (NTUC Health 25+, THK 18, Fei Yue 13, St Luke's 12, Lions Befrienders 10, Montfort 10+, Care Corner 9, MWS 7) | The research was done. The old claim that totals are not public was wrong. |
| **Centre count** | **119 in 2023 → 223 by April 2025** | **Over 230 nationally**, MOH, 5 March 2026 (up from 154 two years earlier). The earlier series is consistent; **cite the March 2026 figure** | Newer primary source. |
| **The real incumbent** | *"a WhatsApp group and a spreadsheet"* | **Do not claim this. No public source supports it.** | An attractive line with nothing behind it. |
| **Precedent claims** | **SHINESeniors** (iCity Lab) used PIR plus reed door contacts in HDB rental flats for seniors living alone; **HDB piloted SEMAS in 12 rental flats in 2014**; all Singapore precedents are pilots or research, none a national rollout | **Not carried into FACTS.md** | *[INFERRED]* Not contradicted, just not re-verified. **Treat as unverified** until checked. |
| **Cold start / block-level targeting map** | A substantial answer to the cold-start problem: **detection capability is proportional to existing contact, need is inversely proportional to it**; the fix being a **block-level targeting map** built from age demographics, rental and 1–2 room flat density, distance to the nearest centre, and the **enrolment gap** (seniors living there minus seniors anyone is in contact with) — built from **structural proxies, not observed conditions, because the conditions are what you don't know** — with the enrolled population *calibrating* the map for the unenrolled | **Not in FACTS.md at all** | *[INFERRED]* This was discovery-adjacent, and discovery was cut. But **the cold-start problem it answered has not gone away**, and no current source addresses it. **This is a real hole in the current position, not just a deleted feature.** |
| **Tiered data access** | What the operator already owns (attendance, call logs, visit notes) needs **nobody's permission**; partnerships get **meal rounds and town council complaints**; **utilities, healthcare and HDB arrears need policy** (OneCV, the Health Information Act). Design every source as **an adapter with the same output shape, so an unobtainable source is a missing adapter rather than a redesign** | **Not in FACTS.md** | *[INFERRED]* The adapter principle is sound engineering guidance that nothing replaced. **Worth re-adopting deliberately.** |
| **Retrospective note normalisation** | **Qwen normalises existing visit notes retrospectively** — feed two years of a centre's messy logbook prose into a **seven-dimension environment scale** and a trend curve falls out, from data the centre already owns. *"Your own notes have been telling you this for eighteen months and nobody could see it."* | **Not in FACTS.md.** **The seven-dimension environment scale is not defined in any source read.** | *[INFERRED]* A strong demo idea with no current specification behind it. The scale itself appears nowhere. |
| **Why now: multilingual AI** | *"A voice note in Mandarin, Malay or Tamil can now be understood, structured and scored without a human transcriber — which is what makes intake possible for a population that will not fill in a form."* | **Not in FACTS.md** | *[INFERRED]* The "in her language" requirement survives throughout the current design; the *justification* for why it is now feasible does not appear. Voice notes specifically are not mentioned in any current source. |

---

## 8. Lines that carry the argument

Preserved because precise wording was chosen deliberately in each case. Marked by whether they are current.

**Current (from FACTS.md / the report sections):**

- **AIC knows who she is. Nobody knows how she is today.**
- **A quarterly assessment cannot see a three-week decline.**
- **We claim only the gap between visits.**
- **She is not waiting for help. She is hiding.**
- **The help is real, the eligibility is real, and the *reaching* is what fails.**
- **One word in, one word out.**
- **Match before you ask.**
- **Ask her first, but do not require her yes to act.**
- **A "no" puts her exactly back where she was before we existed.**
- **High urgency with low confidence buys verification, not dispatch.**
- **A perfectly reliable signal that never arrives is worth nothing.**
- **"I'm fine" is data, not a conclusion.**
- **She can say anything, but she cannot make herself appear at the Tuesday group.**
- **An alert fires and is done; a case is not done until somebody has been.**
- **A cleaned flat with the water still off must never read as resolved.**
- **Her daughter installs the app. We fit the sensors. She installs nothing.**
- **Nothing happens that she was not warned about.**
- **A narrow claim that survives questioning is worth more than a broad one that collapses.**
- *(Pitch framing for the primary buyer)* **You have two thousand clients and capacity to visit forty a week. We tell you which forty changed since you last looked.**

*[SUPERSEDED — from the old brief, not approved copy:]*

- *We don't monitor her. We represent her.*
- *We ask her for one word. Nothing else.*
- *The help already exists. Nobody connects the dots in time.*
- *Most systems stop at notify. Ours doesn't stop until someone has knocked on the door.*
- *The organisations are real. The people are synthetic.* *(This one appears to describe the hackathon demo's data, not the product.)*

---

## 9. What is covered elsewhere

This file is purpose and architecture only. The following live in their own records and are referenced above only where the architecture depends on them:

- **Sensors, part numbers, part-choice rationale, costs at prototype and at volume, sources** — `report/05-sensors-and-cost.md` and §4–5 of `report/FACTS.md`. Headline: **≈S$7.68/household at 100 units, ≈S$7.11 at 1,000**, all LCSC prices read 26 December 2026, **the box costs more than the brains** (two catalogue ABS enclosures are **58%** of unit cost). **Prototype guidance: do not build from components — buy finished Zigbee/433MHz sensors, roughly S$16–34 per home.**
- **Regulatory position (IMDA)** — §6 of `report/FACTS.md`. **433.05–434.79 MHz is licence-exempt at 10 mW e.r.p. with ≤10% duty cycle**; the design's duty cycle is **~0.003%**. **Never say "IMDA-approved" or "no registration required."** **No published prototype or pilot exemption exists.**
- **Buyers and business model** — `report/03-buyers.md` and §8 of FACTS. Three roles never to be conflated: **the user** is the coordinator, **the buyer** is a multi-centre operator, **the recipients** are not customers. **The incentive problem:** the operator pays, the senior benefits, and the savings land on the healthcare system and the state — so **sell staff efficiency to an operator and outcomes to AIC or MOH.** **The ask is a pilot, not money:** one multi-centre operator, one district, six months, using their own existing records as the starting data.
- **Market and competition** — `report/04-market.md` and §§7, 9 of FACTS.
