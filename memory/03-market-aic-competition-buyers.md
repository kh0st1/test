# Gotong — Market, AIC, Competition and Buyers

**Durable reference file. Written 26 December 2026.**

This file assumes you know nothing about the project and have no access to the conversation that produced it. It is an archive, not a summary — detail is deliberate.

It covers four things: **what AIC already runs**, **the sector and its regulation**, **the competition**, and **who buys**. For the thesis, architecture, sensors, costs and radio regulation, see the sibling memory files and `report/FACTS.md`.

Everything here was verified against primary sources on or before 26 December 2026 unless explicitly marked as an estimate, an inference, or unresearched. **Source URLs and dates travel with every figure.** Where a figure has no source URL, it says so.

---

## Contents

1. [How to read this file — the three-way distinction that everything rests on](#1-how-to-read-this-file--the-three-way-distinction-that-everything-rests-on)
2. [One-minute version](#2-one-minute-version)
3. [AIC, in full](#3-aic-in-full)
   - 3.1 [What AIC is](#31-what-aic-is)
   - 3.2 [BRIGHT](#32-bright)
   - 3.3 [interRAI](#33-interrai)
   - 3.4 [CCPS](#34-ccps)
   - 3.5 [The sub-regional provider structure](#35-the-sub-regional-provider-structure)
   - 3.6 [What is coordinated, and that it works](#36-what-is-coordinated-and-that-it-works)
   - 3.7 [What is absent from published material](#37-what-is-absent-from-published-material)
   - 3.8 [Why the distinction matters so much, and must be preserved](#38-why-the-distinction-matters-so-much-and-must-be-preserved)
4. [The dated risk — early 2027](#4-the-dated-risk--early-2027)
5. [The sector](#5-the-sector)
   - 5.1 [Centre counts and growth](#51-centre-counts-and-growth)
   - 5.2 [The Health Information Act 2026](#52-the-health-information-act-2026)
   - 5.3 [Published evidence of fragmentation, and the nuance](#53-published-evidence-of-fragmentation-and-the-nuance)
   - 5.4 [The 10–20% records gap](#54-the-1020-records-gap)
   - 5.5 [What nobody publishes about centre operations](#55-what-nobody-publishes-about-centre-operations)
6. [Competition](#6-competition)
7. [Buyers](#7-buyers)
   - 7.1 [The three roles](#71-the-three-roles)
   - 7.2 [Why routed organisations are not customers](#72-why-routed-organisations-are-not-customers)
   - 7.3 [The primary buyer and the exact pitch](#73-the-primary-buyer-and-the-exact-pitch)
   - 7.4 [Why one operator can say yes alone](#74-why-one-operator-can-say-yes-alone)
   - 7.5 [The named operators, with verified counts](#75-the-named-operators-with-verified-counts)
   - 7.6 [The question to ask instead of the assumption to make](#76-the-question-to-ask-instead-of-the-assumption-to-make)
   - 7.7 [The incentive problem](#77-the-incentive-problem)
   - 7.8 [Town councils and grassroots](#78-town-councils-and-grassroots)
   - 7.9 [Business model and the ask](#79-business-model-and-the-ask)
8. [Every "do not claim" line, preserved exactly](#8-every-do-not-claim-line-preserved-exactly)
9. [Every gap — what we do not know](#9-every-gap--what-we-do-not-know)
10. [Source index](#10-source-index)
11. [Notes for a future reader](#11-notes-for-a-future-reader)

---

## 1. How to read this file — the three-way distinction that everything rests on

Three categories. The credibility of the entire competitive position depends on never sliding between them.

| Category | Meaning | How we may speak about it |
|---|---|---|
| **Published** | Somebody wrote it down in a government document, an Act, a speech or a peer-reviewed journal. We hold the URL. | Assert it, with the citation. |
| **Not described in anything published** | We searched and found no description of it. This is a statement **about the documents**, not about what any organisation can do, intends to do, or is already doing privately. | Say exactly the words *"not described in anything published."* Nothing stronger. |
| **What somebody might do next** | Guesswork about roadmaps and intentions. | Flag as a risk, explicitly labelled guesswork. Never as fact. |

**We never slide from the first into the third.** A future reader who collapses category two into "AIC cannot do this" or "nobody is working on this" has destroyed the position, because it is the one claim in the whole pitch that a sector expert can falsify in a single sentence.

Separately, this file marks **inference** where present: anything the sources do not say but which follows from them is tagged *(inferred)*.

---

## 2. One-minute version

Singapore is **not** short of eldercare services, and **not** short of software to coordinate them. The Agency for Integrated Care (AIC) runs referral routing (**BRIGHT**, live since January 2025), a common assessment (**interRAI**, in use), and a shared care plan (**CCPS**, rolling out from October 2026), across **85 sub-regions** each with an integrated provider. The **Health Information Act 2026** (enacted 3 February 2026) has already opened the legal path for sharing identifiable health information into community care.

Published sources *do* describe fragmentation — duplicated assessments, mixed referral pathways — but **the government cited those problems in the same statement that announced the fixes.**

The one thing we could not find described in anything published is **automated detection and triage before a human opens a case**. BRIGHT's own published workflow *begins* with "identify seniors with care issues," and that step is done by people. **That is the only gap we claim.**

We claim it carefully, because:
- We have had **no conversation with AIC**. None. Not a call, not an email.
- **Enhanced home care (HPC+) already does round-the-clock technology-enabled fall monitoring** for enrolled clients. Somebody already detects.
- From **early 2027**, the Health Information Act lets healthcare clusters pass AIC contact details and broad risk flags so AIC can prioritise outreach — which is adjacent to our claim and may or may not grow into it.

Who pays: **a multi-centre operator** — a charity or non-profit running many Active Ageing Centres. We sell **staff efficiency**, not coordination and not discovery.

**No traction exists.** No users, no pilot, no revenue, no customers, no waitlist, no signed partner. Nothing in this file describes a deal.

---

## 3. AIC, in full

**This is the most important section in the file**, because the entire competitive position rests on getting it right. A judge or buyer who works in Singapore eldercare will know this material better than we do. Walking in and claiming nobody has thought about coordinating care for seniors loses the room on the spot — a great deal has been thought about it, and most of it has been built.

### 3.1 What AIC is

**AIC — the Agency for Integrated Care** — is Singapore's national body for connecting seniors to community care services. It is the organising layer: it operates referral infrastructure, sets the common assessment standard, and runs the shared care-planning system. Anything that intends to reach every centre in Singapore reaches it through AIC.

It runs three systems that matter to us. **All three are real and in use. None of this is a gap.**

**Source for the whole of §3 — BRIGHT, interRAI, CCPS, the 85 sub-regions, the 28 September 2026 soft launch, and the workflow that begins with "identify seniors with care issues" — is AIC's own training material:**

- **https://file.go.gov.sg/iccpccodeck.pdf** — AIC ICCP/CCO training deck, **29 July 2026** *(S12)*
- **https://file.go.gov.sg/ccotrainingdeck.pdf** — AIC CCO training deck, **August 2026** *(S13)*

### 3.2 BRIGHT

**BRIGHT** is AIC's **referral and case-assignment system**.

In plain words: a centre submits a case; the case is assigned to a provider; the case is tracked through to the senior actually being taken on (admission). It **matches by sub-region, by distance, and by whether the provider has a free slot (vacancy)**.

- **Status: live since January 2025.** Source: AIC ICCP/CCO training deck, 29 July 2026 — https://file.go.gov.sg/iccpccodeck.pdf
- In terms of our own vocabulary, BRIGHT covers submit → assign → track-to-admission.

**The single most load-bearing fact about BRIGHT:** its own **published workflow begins with "identify seniors with care issues," and that step is done by people.** Everything downstream of that first human judgement is built and working. The judgement itself is not described as automated anywhere we could find. That sentence is the entire evidential basis for our narrow claim, and a future reader should treat it as the thing to re-verify first if BRIGHT's documentation changes.

> **The address of that workflow: https://file.go.gov.sg/iccpccodeck.pdf (AIC ICCP/CCO training deck, 29 July 2026).** This is **the document to re-read when checking whether the claim still holds.** If a later edition of that deck no longer begins the workflow with a human identifying seniors with care issues, **the "not described in anything published" claim goes** and the competitive position has to be re-argued. See §11 note 3.

### 3.3 interRAI

**interRAI** is **the common assessment**.

In plain words: one standard set of questions, so that different professionals describe the same senior in the same way. It removes the problem of four providers each writing an incompatible description of one person.

- **Status: in use.** (No start date is published in our sources — we hold "in use" and nothing more precise.) Source: AIC training decks — https://file.go.gov.sg/iccpccodeck.pdf (29 July 2026), https://file.go.gov.sg/ccotrainingdeck.pdf (August 2026)

### 3.4 CCPS

**CCPS** is **one shared care plan per senior** — goals, which services are involved, and progress notes that everyone involved can see.

- **Status: rolling out from October 2026.** Source: AIC CCO training deck, August 2026 — https://file.go.gov.sg/ccotrainingdeck.pdf (and the ICCP/CCO deck, https://file.go.gov.sg/iccpccodeck.pdf)

Note the timing. As of the writing of this file (December 2026), CCPS is *mid-rollout*, not hypothetical and not finished. Anyone updating this file later should check how far the rollout has got, because "a shared care plan is being rolled out right now" ages into "a shared care plan exists."

### 3.5 The sub-regional provider structure

Each of **85 sub-regions** has an **Integrated Community Care Provider**: the Active Ageing Centre, senior care, home care and home therapy in that patch operating as **one organisation rather than four**.

From **28 September 2026**, **25 of those sub-regions soft-launched with provider staff handling referrals themselves**, instead of AIC handling referrals centrally.

Source for both the 85 sub-regions and the 28 September 2026 soft launch: **AIC ICCP/CCO training deck, 29 July 2026 — https://file.go.gov.sg/iccpccodeck.pdf**, and the **AIC CCO training deck, August 2026 — https://file.go.gov.sg/ccotrainingdeck.pdf**.

Why this matters commercially *(inferred)*: it means decision-making about day-to-day referral handling is moving *outward*, toward providers. A product sold to a provider therefore sits closer to where the work is being devolved, not further from it. The sources state the devolution; the commercial reading of it is ours.

### 3.6 What is coordinated, and that it works

Stated plainly, early, and without hedging, because it is true:

> **Coordination is solved. Referral routing is solved. A shared care plan is being rolled out right now.**

Also published and not to be contradicted: **AIC already shares data with community care providers** so they can engage vulnerable seniors and provide befriending or care.

Say this first, in your own words, before anyone else says it to you. Claiming otherwise is the fastest way to lose the room. There is no version of this pitch where AIC's coordination layer is the weakness being attacked.

### 3.7 What is absent from published material

Here is the narrow claim, **worded exactly as it must be worded**:

> **Automated detection and triage — deciding who needs attention before a human has opened a case — is not described in anything published.**

The evidence for that wording, and it is the only evidence: **BRIGHT's published workflow begins with "identify seniors with care issues," done by people** — **AIC ICCP/CCO training deck, 29 July 2026, https://file.go.gov.sg/iccpccodeck.pdf** (see also the CCO training deck, August 2026, https://file.go.gov.sg/ccotrainingdeck.pdf). Everything after that first human judgement is built. The judgement itself is not described as automated anywhere we could find.

**That deck is the address of the claim.** It is both the evidence for it and the document to re-read to see whether it still holds.

**State this as "not described in anything published," never as "they cannot" or "they will not."**

Three things this must never be turned into:

1. Never **"AIC cannot do this."**
2. Never **"AIC will not do this."**
3. Never **"nobody is working on this."**

**We have had no conversation with AIC.** We do not know what is on their roadmap. All we can honestly say is what the published documents describe, and what they do not.

### 3.8 Why the distinction matters so much, and must be preserved

Four reasons, and a future reader must keep all four:

1. **It is the only defensible form of the claim.** "Nobody does automated triage" is a claim about the world, and a single counter-example from someone who works at AIC destroys it along with the speaker's credibility. "It is not described in anything published" is a claim about documents we have read, and it stays true even if AIC is building exactly this in private.

2. **The asymmetry of knowledge is total.** We are an NYP student team with no contact at AIC. The person across the table may well have seen the roadmap. The only honest ground is the public record, and we must stand on it visibly.

3. **It is simultaneously a strength.** Volunteering the limits of what we know reads as competence. Being caught by them reads as the opposite. Stating "not described in anything published, and we have never spoken to AIC" *before* being asked converts the weakest part of the research into evidence of rigour.

4. **The phrasing is load-bearing under pressure.** In a Q&A, the temptation to upgrade "not published" into "not possible" is enormous, because the stronger claim sounds better for about four seconds. **A future reader will re-introduce the stronger claim unless warned.** This paragraph is the warning. Preserve the wording verbatim.

The same discipline applies downward to operators (see §7.6) — not just to AIC.

---

## 4. The dated risk — early 2027

**This is the one slide we cannot be caught without.**

**Published:** from **early 2027**, under the Health Information Act, **healthcare clusters will be able to pass AIC a vulnerable senior's contact details and broad risk flags, so that AIC can prioritise outreach.**

**Source: MOH, 12 January 2026 — "Health Information Bill to support coordinated care across Singapore's healthcare ecosystem."** https://www.moh.gov.sg/newsroom/health-information-bill-to-support-coordinated-care-across-singapore-s-healthcare-ecosystem/ — clusters may pass AIC a vulnerable senior's contact details and broad risk flags so AIC can prioritise outreach; **effect intended from early 2027.**

Read it carefully. **It is adjacent to our core claim.** Prioritising outreach on the basis of risk flags is, in outline, a version of the triage we say is not described as automated anywhere.

The three categories applied to it:

| Category | Content |
|---|---|
| **Published** | The power to share contact details and broad risk flags for prioritised outreach, from early 2027. |
| **Not published** | **Whether this extends into continuous, between-visit monitoring** — which is the specific thing we do. |
| **Guesswork, labelled as such** | Whether it eventually will. |

**And: no conversation with AIC has taken place.** This cannot be stressed enough and appears in this file four times deliberately.

**Why it matters, in two ways:**

1. **Honesty.** A judge in this sector may well know this is coming. If we have not mentioned it, we look either uninformed or evasive — both fatal.
2. **Timing.** If the gap we are aiming at narrows in early 2027, then **the window for a pilot is now**, and the thing worth having is a pilot *result*, not a pitch deck. We should say that ourselves rather than have it said to us.

*(Inferred, and marked as such: the timing argument is our reading, not something any source states. The sources give the date and the scope; the conclusion that this compresses our window is ours.)*

**Source note:** two documents, and quote both. The **Act's own text** is at https://sso.agc.gov.sg/Acts-Supp/1-2026/Published/20260212 (enacted 3 February 2026). The **commencement date and the specific scope** — contact details and broad risk flags, passed from clusters to AIC, for prioritised outreach, intended from early 2027 — come from **MOH's announcement of 12 January 2026**: https://www.moh.gov.sg/newsroom/health-information-bill-to-support-coordinated-care-across-singapore-s-healthcare-ecosystem/

---

## 5. The sector

### 5.1 Centre counts and growth

An **Active Ageing Centre (AAC)** is the government-funded neighbourhood centre a senior drops into — activities, meals, a friendly face, and staff who keep an eye on the frail ones nearby. A **coordinator** is the staff member there who keeps track of clients.

| Figure | Date | Source |
|---|---|---|
| **Over 230 AACs nationally**, up from **154 two years earlier** | MOH, **5 March 2026** | https://www.moh.gov.sg/newsroom/speech-by-mr-tan-kiat-how--senior-minister-of-state--ministry-of-digital-development-and-information---ministry-of-health--at-the-ministry-of-health-committee-of-supply-debate-2026--on-5-march-2026/ |
| **119 centres in 2023**, **223 by April 2025** | earlier series | *No separate source URL recorded* — see §9 |

The two series are **consistent**. **When we quote a number on stage we quote the March 2026 one**: over 230, up from 154 two years earlier.

**The honest reading of that growth:** this is a sector in the middle of a **fast, funded, national build-out**. Not a neglected corner. **If we imply neglect, we are wrong and we will be corrected.**

The sector is also **partly concentrated** — several operators run many centres each (see §7.5).

### 5.2 The Health Information Act 2026

The **Health Information Act 2026** was **enacted 3 February 2026**. Text: https://sso.agc.gov.sg/Acts-Supp/1-2026/Published/20260212 (published 12 February 2026).

What it does, in plain words: it creates a **legal framework for sharing identifiable health information** — not only for hospital care, but explicitly for **community health services** too. It permits certain **prescribed information outside the national electronic health record (NEHR)** to be shared, in the Act's own framing, **to facilitate community-based care and outreach**.

Why it matters to us, both ways:

- **It helps.** The legal plumbing for the kind of information flow our system depends on now exists. **We are not proposing something that needs a law changed.** That removes an entire category of objection.
- **It is also the risk.** It is the instrument behind the early-2027 provision in §4.

### 5.3 Published evidence of fragmentation, and the nuance

There is real, citable evidence of fragmentation. **There is also a trap in how we use it.**

**Academic view, December 2025.** A paper in the **Annals of the Academy of Medicine Singapore** on the Active Ageing Centres 2.0 model describes: a risk of **fragmented care with overlaps or gaps**, **mixed referral pathways**, **limited visibility of services**, and **unclear coordination roles**. https://annals.edu.sg/singapore-active-ageing-centres-2-0-model/

**MOH, March 2026.** The Ministry stated that **seniors undergo multiple assessments by different providers, which duplicates work and risks uncoordinated care plans.**

**Here is the nuance, and it is not optional:**

> **MOH announced the fix in the same speech.**

The duplicated-assessment problem is cited **by the people already fixing it** — that is precisely what interRAI and CCPS are for. The correct framing is therefore: **this is a problem being actively addressed**, not an untouched gap sitting there waiting for a student team.

**If we present the MOH quote as an open wound, a judge who read the rest of the speech will know we only read half of it.** Describe it as the problem *being addressed*.

### 5.4 The 10–20% records gap

**There is always a 10–20% gap in the Silver Generation Office's records of seniors living in an estate** — **MOH, 7 May 2026**: Speech by Mr Ong Ye Kung, Minister for Health and Coordinating Minister for Social Policies, at the Community Care Workplan Seminar. https://www.moh.gov.sg/newsroom/speech-by-mr-ong-ye-kung--minister-for-health-and-coordinating-minister-for-social-policies--at-the-community-care-workplan-seminar--7-may-2026/

**What the figure is:** a gap in **records**. Some seniors in a block are not accurately captured in the register.

**What the figure is not:** evidence that 10–20% of seniors are falling ill unnoticed. **It says nothing about health outcomes.** Presenting it as a casualty figure is misreading a records statistic, and that is exactly the kind of error a sector judge spots instantly.

**We also do not claim this gap is ours to close.** Our thesis is explicitly **not discovery** — we do not find people nobody knows about. We claim **the gap between visits for people who are already known.**

### 5.5 What nobody publishes about centre operations

**We do not know, and nobody publishes:**

- **How often a centre actually visits a senior.**
- **How many seniors one coordinator looks after** (the caseload ratio).

**This matters more than any other gap in the file**, because **our entire case assumes centres visit on a cycle rather than when something changes.** That is **the load-bearing assumption, and it is unverified. No AAC visit frequency or caseload ratio is published anywhere.**

**Say so before a judge says it for us.** The first thing a pilot tests is whether the assumption is true.

---

## 6. Competition

| What exists | What it does | What it does **not** do |
|---|---|---|
| **AIC's own systems** — BRIGHT, interRAI, CCPS (see §3) | Referral routing, common assessment, shared care plan — all live or rolling out. **Coordination is solved; do not claim otherwise.** *(Source: AIC training decks — https://file.go.gov.sg/iccpccodeck.pdf, 29 July 2026; https://file.go.gov.sg/ccotrainingdeck.pdf, August 2026)* | **Automated detection and triage is not described in their published workflow.** Stated as absence from publications only — never as inability or intent. |
| **Alarm and monitoring products** — e.g. **Birdhouse**, advertised **from around S$25/month** *(no source URL recorded — see §9)* | **Tell you that something happened.** | Do not reconcile several sources against each other; do not weigh how confident they are; do not check what a senior is eligible for; do not split work between organisations; do not chase anyone to confirm they turned up. |
| **Generic case management software** | **A filing cabinet** — holds the records. | No detection; no ranking of who needs attention; nothing that acts. No agent. |
| **Enhanced home care fall monitoring (HPC+)** | **Round-the-clock, technology-enabled fall monitoring — already in service**, for enrolled clients. *(Source: MOH Committee of Supply speech, 5 March 2026 — the same speech that carries the centre counts, S1 in §10)* | Covers **enrolled clients**. |

**The HPC+ row must be said out loud.** **Somebody already does continuous fall monitoring in Singapore homes today. We must never claim nobody detects.** It comes from the same MOH Committee of Supply speech of 5 March 2026 as the centre counts — https://www.moh.gov.sg/newsroom/speech-by-mr-tan-kiat-how--senior-minister-of-state--ministry-of-digital-development-and-information---ministry-of-health--at-the-ministry-of-health-committee-of-supply-debate-2026--on-5-march-2026/ — so a reader who cites the growth figure is already holding the citation for this too. Our own radar node is a **presence** sensor and **is not fall detection either** — that distinction is covered in the sensors memory file and must not be blurred in a competitive slide.

**AIC is both the likeliest competitor and the route to national scale.** See §7.7-adjacent discussion in §7 and the positioning rule: we are the layer that *feeds* their referral system, not a replacement for it. **Claim no agreement.**

---

## 7. Buyers

If someone asks one question about this project, it will be: ***who pays?***

The answer is short: **a multi-centre operator pays — a charity or non-profit that runs many Active Ageing Centres.** Everything below is why, and how to survive the follow-up.

**One warning before anything else: we have no traction.** No users, no pilot, no revenue, no customer, no waitlist, no signed partner. Nothing in this section describes a deal. It describes who we believe the deal is with, and what we would ask them.

### 7.1 The three roles

Three different people touch this system, and **they are not the same person. Mixing them up is the classic error in this kind of product, and it kills pitches.**

| Role | Who | What they do |
|---|---|---|
| **User** | The **coordinator** at an Active Ageing Centre | Uses the software every day |
| **Buyer** | A **multi-centre operator** | Signs the cheque |
| **Recipient** | The organisations we route a case **to** | Get a message and click "acknowledge" |

**The senior suffers. The coordinator is the one who would actually sit in front of our software. We build for the coordinator, in service of the senior.** If you build for the senior as the *user*, you build the wrong product — she installs nothing, learns nothing, and **is not our interface**.

**And neither of them is the buyer.** The coordinator does not control a budget. Her employer does.

**If you remember one line:** *the person who suffers, the person who clicks, and the person who pays are three different people.*

### 7.2 Why routed organisations are not customers

When the system decides a senior needs help, it routes the case out — to a cleaning charity, a Family Service Centre, whoever can actually do the job.

Those organisations are **recipients, not customers**. They receive a message and acknowledge it through a link. **No account. No login. No onboarding. No contract.** That is a **deliberate design decision, and it is the one that makes the whole thing deployable.**

The reason, worth saying out loud in a pitch:

> **Any product that needs twelve organisations to all sign up before it works for anyone will never start.**

Every organisation you require to adopt something is a separate negotiation, a separate IT review, a separate reason to say no. **By requiring nothing of the recipients, we need exactly one organisation to say yes before the system does real work.**

So: **we are not building a network. We are building a tool for one operator that happens to reach outward.**

**Architectural consequence, and it must never be undone:** recipients **must never need an account**. The moment a routed organisation needs to be onboarded, the adoption cost multiplies by the number of organisations and the product stops being deployable by a student team. A future reader who "improves" this by adding recipient logins has removed the main reason the thing can start at all.

### 7.3 The primary buyer and the exact pitch

**The buyer is a multi-centre operator** — one charity or non-profit running many AACs under one management.

The pitch is one sentence. **Learn it:**

> ***You have two thousand clients and capacity to visit forty a week. We tell you which forty changed since you last looked.***

Notice what that sentence is **not**:

- It is **not coordination.** AIC already does coordination, and does it well. **Claiming otherwise gets you corrected in the room.**
- It is **not discovery.** We do not find seniors nobody knows about. **The operator already knows these clients by name.**

What we sell is **staff efficiency**: the same staff, pointed at the right doors. **It is measurable**, which matters — an operator can check whether it worked.

### 7.4 Why one operator can say yes alone

This is the part that makes the deal possible, so do not skip it.

Buying this is **a decision one operator makes by itself.** It changes how their own staff prioritise their own visits to their own clients. **It does not require a change to national policy, a new data-sharing agreement across agencies, or anyone's permission at the system level.**

That matters because the alternative — a product that only works once national governance moves — has a **sales cycle measured in years**, and a student team cannot wait that long for a first pilot.

### 7.5 The named operators, with verified counts

National context: **over 230 AACs**, up from 154 two years earlier (MOH, 5 March 2026 — https://www.moh.gov.sg/newsroom/speech-by-mr-tan-kiat-how--senior-minister-of-state--ministry-of-digital-development-and-information---ministry-of-health--at-the-ministry-of-health-committee-of-supply-debate-2026--on-5-march-2026/).

Centre counts **verified from each operator's own published material**, read 26 December 2026:

| Operator | Centres | Source |
|---|---|---|
| **NTUC Health** | **25+** — their FY2025 report says **25 in one place and 26 in another** | https://assets.ntuchealth.sg/nh/Documents/Annual-Report-for-the-Financial-Year-ended-31-December-2025-v2.pdf |
| **Thye Hua Kwan** | 18 | https://www.thkmc.org.sg/centre-directory/ |
| **Fei Yue** | 13 | https://fycs.org/ |
| **St Luke's ElderCare** | 12 | https://chopeaseat.slec.org.sg/ |
| **Lions Befrienders** | 10 | https://www.lionsbefrienders.org.sg/who-we-are/ |
| **Montfort Care** | 10+ | https://montfortcare.org.sg/ |
| **Care Corner** | 9 *(7 AAC + 2 AAC Care)* | https://www.carecorner.org.sg/service-points-directory |
| **Methodist Welfare Services** | 7 *(plus one mobile service)* | https://www.mws.sg/active-ageing-centres/ |

**Be careful how you present this table.** **These eight were the only operators checked. It is not a proven national ranking** — we cannot claim these are the largest. **Say "the operators we verified," not "the biggest operators."**

**Not checked: TOUCH, AWWA, Allkin, and others.** A future reader who wants a defensible ranking has to check those, and should expect the order to change.

*Note on the two report versions:* the 03-buyers section of the existing report lists six operators; `FACTS.md` lists eight, adding Care Corner and Methodist Welfare Services. **Eight is the correct count of operators checked.** Use the eight-row table above.

### 7.6 The question to ask instead of the assumption to make

There is an obvious temptation: to claim these operators **cannot** see a client's record across their own centres, and that we fix it.

**Do not claim that.** **How any of them share client records between their own centres is not published for any operator.** We do not know. **Asserting it is the fastest way to be wrong in front of someone who works there.**

The honest move is to turn the assumption into a question, and ask it in the first meeting:

> ***"When a senior visits your other centre, what can staff there see?"***

- If the answer is **"everything, instantly"** — we have learned something important and we adjust.
- If the answer is **anything else** — they have just told us the problem **in their own words**, which is far stronger than us telling them.

The same discipline applies to the load-bearing assumption underneath the whole product (§5.5): **that centres visit on a fixed cycle rather than by need. Unverified. Nothing published.** Say it plainly.

### 7.7 The incentive problem

**This is the sharpest thing in the buyer analysis, and the thing a good judge will probe.**

> **Whoever pays is not whoever benefits, and neither of them captures the savings.**

- The **operator** pays.
- The **senior** benefits.
- The **savings** — crises that did not happen, hospital admissions avoided — land on **the healthcare system and the state**.

Three different parties. **The money does not flow back to the person spending it.** This is a **genuine structural problem, not a presentation problem**, and pretending otherwise just moves the failure later.

What it means in practice: **the pitch changes depending on who is in the room.**

| Audience | What you sell | Why |
|---|---|---|
| **A multi-centre operator** | **Staff efficiency** — the same staff, better targeted | It lands in **their** budget |
| **AIC or MOH** | **Outcomes** — avoided crises, avoided admissions | Those land in **theirs** |

**The trap, stated plainly: pitching outcomes to an operator describes a benefit that never reaches their budget.** You will sound impressive and get nowhere. **An operations director cannot spend a saving that accrues to a hospital.**

**On AIC as a buyer or partner.** AIC is **both the route to national scale and the likeliest competitor**, and you have to hold both honestly in the same breath.

- **Route to scale:** AIC operates the national referral and care-planning layer. Anything that reaches every centre in Singapore reaches it through AIC. Our position: **we are the layer that feeds their referral system, not a replacement for it.**
- **Likeliest competitor:** they have the relationships, the mandate and the data. **If they decide to build what we are describing, they are better placed than we are.**

How to say this without overclaiming or looking naive:

1. **State the risk out loud, first, before anyone asks.** Volunteering it reads as competence. Being caught by it reads as the opposite.
2. **Claim no agreement. No conversation with AIC has taken place.** Not a call, not an email, nothing.
3. Note the specific thing that is not published — automated detection and triage — and phrase it as **"not described in anything published,"** never as "they can't" or "they won't."

Commercially, all that matters is **that we feed them rather than compete head-on, and that this is our chosen position, not a deal.**

### 7.8 Town councils and grassroots

Town councils and grassroots organisations hold useful signals — **pest complaints, arrears, hoarding reports**. These are exactly the **boring, reliable inputs** the system wants. (The project's own signal-value rule: *signal value = reliability × likelihood of ever being generated*, and the highest-value signals are boring and free.)

But they are a **signal source, not a buyer. Do not put them in a revenue slide.**

Honest limit on what we checked: **their budgets, and whether senior welfare sits with them or with the Residents' Committee / People's Association side, has not been researched.** That is an **open question, not a gap we are papering over.**

### 7.9 Business model and the ask

**Business model:**

- **Per senior, per month**, charged to the operator.
- **Hardware at cost, or leased.**

**Pricing is not set. Any number quoted is an estimate and must be labelled as one at the moment it appears.** We have not tested willingness to pay with anyone, **because we have spoken to no operator.**

**The ask: a pilot, not money.**

- **One** multi-centre operator
- **One** district
- **Six** months
- Starting from **their own existing records** as the initial data

**Why that shape of ask works:** it costs the operator **no capital**; it **tests our unverified assumption** about visit cycles; and it is **small enough for one person inside one organisation to approve.** Starting from their existing records means **we are not asking them to collect anything new before they see whether it helps.**

---

## 8. Every "do not claim" line, preserved exactly

These were **established by research**. A future reader will otherwise re-introduce them. Preserve verbatim.

**About AIC and the published record**
- **"Not described in anything published"** — state it this way, **never** as *"they cannot"* or *"they will not."*
- Never **"AIC cannot do this."**
- Never **"AIC will not do this."**
- Never **"nobody is working on this."**
- **Do not claim** coordination is unsolved. **Coordination is solved. Do not claim otherwise.**
- **Claim no agreement with AIC. No conversation with AIC has taken place.**
- **Do not claim** to know whether AIC's early-2027 data-sharing powers extend into continuous monitoring. **Not published.**

**About detection**
- **Never claim nobody detects.** Enhanced home care (HPC+) **already includes round-the-clock technology-enabled fall monitoring** for enrolled clients.
- Our own radar node **is NOT fall detection and must never be called that.**

**About operators**
- **Do not claim** operators **cannot** share client records between their own centres. **Not published for any operator.**
- **Do not claim** that **operators use WhatsApp and spreadsheets** to share client information. **No public source supports it**, and someone in the room will know whether it is true.
- **Do not claim** a national ranking of operators. **Say "the operators we verified," not "the biggest operators."**

**About the market**
- **Do not imply the sector is neglected.** It is in a fast, funded, national build-out. If we imply neglect we are wrong and will be corrected.
- **Do not present the MOH duplicated-assessment statement as an open wound.** MOH announced the fix in the same speech. Describe it as **the problem being addressed.**
- **Do not present the 10–20% records gap as a casualty figure.** It is a **records** statistic. It says **nothing about health outcomes.**
- **Do not claim discovery.** We do not find people nobody knows about. **We claim only the gap between visits.**

**About the project itself (binding honesty rules)**
- **No traction exists.** No users, no pilot, no revenue, no customers, no waitlist, no signed partner. **Never imply otherwise.**
- **No team credentials.** Use `[TEAM NAME]` / `[ROLE]`. It is an NYP student team.
- **Label every estimate as an estimate at the point it appears.**
- **Cite only sourced figures.** Anything else is an estimate and must say so.
- **The load-bearing assumption is unverified:** that centres currently visit on a cycle rather than by need. **No AAC visit frequency or caseload ratio is published anywhere. Say so.**
- **Pricing is not set** — label it an estimate.

---

## 9. Every gap — what we do not know

### Not published (we looked; the documents are silent)

- **How any multi-centre operator shares client records between its own centres.** Not published for **any** operator. Do not claim they cannot. Ask the question instead.
- **Whether AIC's early-2027 Health Information Act data-sharing powers extend into continuous, between-visit monitoring.** Not published. We say we do not know.
- **Whether automated detection and triage exists in AIC's workflow.** Absent from publications. **This is an absence in documents, not a statement about AIC.**
- **How often a centre visits a senior; how many seniors one coordinator covers.** No AAC visit frequency or caseload ratio published anywhere. **This is the load-bearing assumption.**
- **interRAI's start date.** Our sources say only "in use."

### Not researched (we did not look)

- **Town council and grassroots budgets**, and **whether senior welfare sits with the town council or with the Residents' Committee / People's Association side.** Not researched.
- **Operators not checked:** TOUCH, AWWA, Allkin, and any others. Only eight operators were checked.
- **Willingness to pay.** No operator has been approached. Nothing about pricing has been tested with anyone.

### Figures that lack a source URL

These are carried in the research but **no URL was recorded**. Anyone using them on a slide should re-source them first. A second table below records the URLs that *were* recovered, on 26 December 2026.

| Figure | What is missing |
|---|---|
| **119 AACs in 2023; 223 by April 2025** (the earlier series) | No source URL. The March 2026 figure (over 230, from 154) **does** have one and is the figure to quote. **Still unsourced.** |
| **Birdhouse pricing, "from around S$25/month"** | No URL recorded. Described as "advertised," so treat as approximate. **Still unsourced.** |
| **MOH, March 2026, on multiple assessments by different providers** | Attributed to the same March 2026 Committee of Supply context; the speech URL at S1 is the nearest citation we hold, but **the duplicated-assessment statement is not separately URL-sourced** in our notes. Likely in S1 itself — **check S1 and, if present, promote it to a sourced figure.** |
| **AIC already shares data with community care providers** | No separate URL recorded. Almost certainly supported by the AIC training decks (S12/S13) — **check and promote.** |

**Recovered on 26 December 2026, after the first draft of this file.** These URLs existed in the research that produced `FACTS.md` but were never written into it. They are now in `FACTS.md` §2 and in §10 below, and are cited at every claim that rests on them:

| Figure | Now sourced by |
|---|---|
| **BRIGHT / interRAI / CCPS dates and statuses**, the **85 sub-regions**, the **28 September 2026 / 25 sub-region soft launch**, and **the workflow that begins with "identify seniors with care issues"** | **S12** https://file.go.gov.sg/iccpccodeck.pdf (AIC ICCP/CCO training deck, 29 July 2026) and **S13** https://file.go.gov.sg/ccotrainingdeck.pdf (AIC CCO training deck, August 2026) |
| **The early-2027 provision** — clusters → AIC, contact details and broad risk flags, prioritised outreach | **S14** https://www.moh.gov.sg/newsroom/health-information-bill-to-support-coordinated-care-across-singapore-s-healthcare-ecosystem/ (MOH, 12 January 2026) |
| **10–20% gap in Silver Generation Office records** | **S15** https://www.moh.gov.sg/newsroom/speech-by-mr-ong-ye-kung--minister-for-health-and-coordinating-minister-for-social-policies--at-the-community-care-workplan-seminar--7-may-2026/ (MOH, 7 May 2026) |
| **HPC+ round-the-clock technology-enabled fall monitoring** | **S1** — the same MOH Committee of Supply speech of 5 March 2026 that carries the centre counts |

**Sourced and solid:** the whole of §3 (AIC's three systems, the sub-regions, the soft launch, the human-first workflow), the early-2027 provision, the March 2026 centre counts, the HPC+ fall monitoring, the 10–20% records gap, the Health Information Act 2026 enactment and text, the Annals of the Academy of Medicine Singapore paper, and all eight operator centre counts.

**Still unsourced, and only these two:** the earlier 119/223 centre series, and Birdhouse's ~S$25/month.

---

## 10. Source index

| # | Source | Date | URL |
|---|---|---|---|
| S1 | MOH — Speech by Mr Tan Kiat How, Senior Minister of State, at the MOH Committee of Supply debate 2026. **Over 230 AACs, up from 154 two years earlier.** | 5 March 2026 | https://www.moh.gov.sg/newsroom/speech-by-mr-tan-kiat-how--senior-minister-of-state--ministry-of-digital-development-and-information---ministry-of-health--at-the-ministry-of-health-committee-of-supply-debate-2026--on-5-march-2026/ |
| S2 | **Health Information Act 2026** — full text. Enacted 3 Feb 2026, published 12 Feb 2026. | 2026 | https://sso.agc.gov.sg/Acts-Supp/1-2026/Published/20260212 |
| S3 | Annals of the Academy of Medicine Singapore — **Singapore Active Ageing Centres 2.0 model.** Fragmented care, mixed referral pathways, limited visibility, unclear coordination roles. | December 2025 | https://annals.edu.sg/singapore-active-ageing-centres-2-0-model/ |
| S4 | **NTUC Health** Annual Report FY ended 31 Dec 2025 — 25 (or 26) centres | FY2025 | https://assets.ntuchealth.sg/nh/Documents/Annual-Report-for-the-Financial-Year-ended-31-December-2025-v2.pdf |
| S5 | **Thye Hua Kwan** centre directory — 18 | read 26 Dec 2026 | https://www.thkmc.org.sg/centre-directory/ |
| S6 | **Fei Yue** — 13 | read 26 Dec 2026 | https://fycs.org/ |
| S7 | **St Luke's ElderCare** — 12 | read 26 Dec 2026 | https://chopeaseat.slec.org.sg/ |
| S8 | **Lions Befrienders** — 10 | read 26 Dec 2026 | https://www.lionsbefrienders.org.sg/who-we-are/ |
| S9 | **Montfort Care** — 10+ | read 26 Dec 2026 | https://montfortcare.org.sg/ |
| S10 | **Care Corner** service points directory — 9 (7 AAC + 2 AAC Care) | read 26 Dec 2026 | https://www.carecorner.org.sg/service-points-directory |
| S11 | **Methodist Welfare Services** — 7 AACs plus one mobile service | read 26 Dec 2026 | https://www.mws.sg/active-ageing-centres/ |
| **S12** | **AIC ICCP/CCO training deck.** **The source for BRIGHT, interRAI, CCPS, the 85 sub-regions, the 28 September 2026 soft launch, and the workflow that begins with "identify seniors with care issues."** **This is the document to re-read when checking whether the "not described in anything published" claim still holds.** | **29 July 2026** | https://file.go.gov.sg/iccpccodeck.pdf |
| **S13** | **AIC CCO training deck.** Same subject matter as S12; corroborates it. | **August 2026** | https://file.go.gov.sg/ccotrainingdeck.pdf |
| **S14** | **MOH — "Health Information Bill to support coordinated care across Singapore's healthcare ecosystem."** The early-2027 provision: clusters may pass AIC a vulnerable senior's contact details and broad risk flags so AIC can prioritise outreach; **effect intended from early 2027.** | **12 January 2026** | https://www.moh.gov.sg/newsroom/health-information-bill-to-support-coordinated-care-across-singapore-s-healthcare-ecosystem/ |
| **S15** | **MOH — Speech by Mr Ong Ye Kung, Minister for Health and Coordinating Minister for Social Policies, at the Community Care Workplan Seminar.** The **10–20% gap** in Silver Generation Office records. | **7 May 2026** | https://www.moh.gov.sg/newsroom/speech-by-mr-ong-ye-kung--minister-for-health-and-coordinating-minister-for-social-policies--at-the-community-care-workplan-seminar--7-may-2026/ |

*S12–S15 were recovered on 26 December 2026, after this file's first draft. They existed in the research behind `FACTS.md` but had never been written down; `FACTS.md` §2 now carries them too.*

**HPC+ round-the-clock technology-enabled fall monitoring** is sourced to **S1** — the same 5 March 2026 Committee of Supply speech as the centre counts.

---

## 11. Notes for a future reader

Things a reader needs that the source documents themselves do not contain.

**1. The sources in this file have a shelf life, and some of it is short.**
- **CCPS was mid-rollout** in December 2026 ("rolling out from October 2026"). By mid-2027 the honest sentence is probably "CCPS exists," not "is being rolled out." **Re-check before using.**
- **The early-2027 provision had not commenced** when this was written. Once it has, §4 changes from a forward risk to a present fact, and the competitive position has to be re-argued, not just re-dated.
- **The 25-of-85 sub-region soft launch** (28 September 2026) will have expanded. Check how far.
- **Centre counts grow fast** — 119 (2023) → 223 (April 2025) → over 230 (March 2026). Any count more than a year old is understated.

**2. The sourcing hole in §3 has been closed.** The BRIGHT / interRAI / CCPS statuses, the 85 sub-regions and the 28 September 2026 soft launch are the factual spine of the whole competitive position. The first draft of this file recorded no URLs for them; they are now sourced to **AIC's own training decks, S12 (https://file.go.gov.sg/iccpccodeck.pdf, 29 July 2026) and S13 (https://file.go.gov.sg/ccotrainingdeck.pdf, August 2026)**. A future reader can re-check §3 from this file alone. **Only two figures in the whole file remain unsourced: the earlier 119/223 centre series, and Birdhouse's ~S$25/month.** Both stay flagged in §9.

*A caution on those two links: they are `file.go.gov.sg` PDFs — Singapore government file-share URLs, which are durable enough to cite but are training material rather than permanent publications. If a link dies, the facts do not become false, but the citation does. Archive a copy.*

**3. "Not described in anything published" has an expiry condition, not an expiry date — and the condition now has an address.** The claim is true only as long as nobody has published a description. **Re-run the search before repeating it.** The specific thing to re-check is whether **BRIGHT's published workflow still begins with a human identifying seniors with care issues**, and the document to re-read is:

> **https://file.go.gov.sg/iccpccodeck.pdf** — AIC ICCP/CCO training deck (S12), 29 July 2026.

**If a later edition of that deck no longer begins the workflow with a human, the claim goes.** Not "needs softening" — goes. The whole narrow claim rests on that one step in that one document, and §3.8 explains why the careful wording matters more than the fact itself.

**4. Nothing in this file has been tested with a human being in the sector.** No AIC contact, no operator contact, no coordinator interview. Every operational assumption — visit cycles, caseload, what staff can see across centres, what an operator would pay — is reasoning from public documents. **The file is strong on the public record and empty on lived practice.** The pilot ask in §7.9 exists precisely to fix that.

**5. The two existing report sections disagree on one small thing.** `report/03-buyers.md` lists six operators, `report/FACTS.md` lists eight. **Eight is correct** (Care Corner and Methodist Welfare Services are the additions). Use §7.5 of this file.

**6. The strongest single asset here is the discipline, not the facts.** The facts are mostly public and anyone could gather them. What is hard to rebuild is the set of **"do not claim" lines in §8** — each one was learned by discovering that the attractive, stronger version of a sentence was false or unsupportable. **If anything in this file has to be cut, cut §10 before §8.**

**7. Related memory files** cover the thesis and problem, the architecture and escalation ladder, the sensor specification and costings, and the IMDA radio regulation position. This file deliberately does **not** duplicate them; where a competitive claim depends on a sensor fact (presence vs. fall detection), it is restated here only to the extent needed to avoid a contradiction on a slide.
