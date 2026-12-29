# What we can and cannot claim — Singapore eldercare data sharing

**Research note for the Gotong team — 29 Dec 2026**
*Supersedes the earlier draft of this file. One central claim in it was out of date; see
§2. Hackathon is 4 Mar 2027, so judges may know the 2026 policy changes.*

---

## 1. The mechanism: how data actually moves today

Per the **ICCP Guide v1.0 (Jan 2025, AIC + MOH)**, Chapter 4, there is no shared database.
Information travels on contracts and consent:

| # | Mechanism | Covers |
|---|---|---|
| 1 | **PDPA consent clauses** at intake | the legal basis for all onward sharing |
| 2 | **Data Sharing Agreement / Collaboration Agreement** | partners *inside* an ICCP |
| 3 | **Data Request Form** | ad-hoc, *outside* the ICCP |
| 4 | **CC-DSA** (multi-party) | Provider ↔ AIC, NHG, NUHS, SingHealth |

The model consent clause already names the purposes — *"development of care plans"*,
*"planning and referring clients"*, *"administration and provision of service"* — and the
recipients: other providers, GPs, PHIs, MOH, MSF, PA. **We ride this clause; we do not
need operators to re-consent their book.**

---

## 2. CORRECTION — the fragmentation story is no longer true

The earlier draft leaned on Lien Foundation's *Care Where You Are* (Oct 2024):

> "none of the providers would be able see on the AIC system the whole range of services a
> client is receiving, and from whom."

**That is now out of date.** Verified today against moh.gov.sg:

- **84 sub-regions, ICCP network live.** *"Across Singapore's 84 sub-regions, the ICCP
  network of community care providers will deliver a suite of baseline services – AACs,
  Senior Care Centres (SCCs), HPC+ and Home Therapy."*
- **One assessment, one care plan — both milestones already passed.** *"From April 2026,
  seniors who require long-term care services will only need one comprehensive assessment.
  From October 2026, each senior will also have a single holistic community care plan."*
- **Health Information Act enacted February 2026**, enabling *"the sharing of
  non-National Electronic Health Record (NEHR) health information to facilitate
  community-based care."*
- **AIC already does outreach identification.** *"Today, the Agency for Integrated Care
  (AIC) already shares data with community care providers to enable them to engage and
  provide befriending services or care to vulnerable seniors."*
- MOH's stated goal: **"One Patient, One Health Summary, One Care Journey"**.

**Do not pitch fragmentation.** The coordination layer got built while we were designing
against its absence.

---

## 3. What we CAN market

**1. The well cohort is outside all of it.** Every mechanism above triggers on *"seniors
who require long-term care services"* or *"seniors with care needs"* — i.e. a senior who
has already presented. The ICCP guide's own frailty split: **80–90% well/robust, ~8% frail,
~10% very frail.** Nothing observes the 80–90% until they surface. Our claim is detection
*before* the trigger, not coordination after it.

**2. 84 defined buyers, not a TAM estimate.** 84 sub-regions, each with an appointed ICCP
anchor carrying a stated obligation that *"Seniors-at-risk will be identified earlier and
linked to preventive interventions"*. That is a countable pipeline with a mandate we serve.

**3. The HIA is a tailwind.** Enacted Feb 2026, it specifically enables sharing of
**non-NEHR health information** for community-based care. Sensor-derived behavioural data
is precisely that. The legal pipe for our output was built ten months ago — a year earlier
and we'd have had a PDPA problem.

**4. Consent rails already cover us** (see §1).

**5. No incumbent in sensing.** *"Sensor"* appears **zero times** in the 50-page ICCP
guide. No standard, no competitor, nothing to retrofit to.

**6. Privacy by construction.** No cameras, no microphones — binary and aggregate signals
only. Client confidentiality is named alongside PDPA as the historic constraint.

---

## 4. What we can NO LONGER market

| Dead claim | Why it's dead |
|---|---|
| "Providers can't see a client's full service history" | Single holistic care plan live since Oct 2026 |
| "We fix fragmentation / we're the coordination layer" | That is MOH's own programme: 84 ICCPs, one assessment, one care plan |
| "PDPA blocks sharing and we solve it" | HIA Feb 2026 addressed it; we don't change the law |
| "AIC doesn't identify vulnerable seniors" | MOH states AIC *already* shares data to engage vulnerable seniors |
| "Our risk list is the product" | ICCP guide's own case example is a high-risk-seniors list shared via CC-DSA — government-sanctioned already |
| "We discover hidden seniors" | Dropped earlier; AACs/AIC hold the client lists |
| "Fall detection / emergency response" | Dropped earlier; crowded, and our sensor set can't reliably distinguish a fall |
| "There's a procurement line for this" | No sensor category exists — early deals are pilot/innovation budget |
| "Neighbour or volunteer reporting" | Dropped; low likelihood of ever being generated |

**Defensibility note:** it cannot be the list. The guide's example begins at *"Provider
identifies…"* with no account of how. Our moat is **how the list is produced** — passive,
in-home, continuous, on the cohort nobody visits.

---

## 5. The repositioning, in one line

> Singapore has just finished building the coordination layer. It activates when a senior
> presents with need. 80–90% never trigger it until decline is advanced. We are the sensing
> layer that fires the trigger earlier — and the Health Information Act gives our data a
> legal path into the care plan that now already exists.

---

## 6. Still unverified — do not state as fact

- **SmartCMS / HSAR / BRIGHT.** Reported as AAC 2.0 certification requirements effective
  March 2026, but sourced only from Synapxe's page and vendor marketing. They appear
  **nowhere in the ICCP guide**. `synapxe.sg` is Cloudflare-blocked to automated access —
  **someone must open it in a normal browser** before we describe integration.
- **A national real-time care-coordination platform.** One secondary article claims AIC is
  building one. No official source found; MOH's own 2026 material does not mention it.
- **NTUC Health's internal practice** between its nursing home / day care / home care arms
  — nothing published. Needs a conversation, not a search.
- **Annexes B and C** — sample Data Sharing Agreement (`for.sg/iccpguideannexb`) and sample
  Data Request Form (`for.sg/iccpguideannexc`). Worth reading before we describe our flows.

---

## Sources

- AIC & MOH, *Guide to Setting Up the ICCP*, v1.0, Jan 2025 — https://file.for.sg/iccpguidedoc.pdf
- MOH, *Becoming a Healthier Population* — https://www.moh.gov.sg/newsroom/becoming-a-healthier-population/ (84 sub-regions; Apr/Oct 2026 milestones; HIA)
- MOH, *Health Information Bill to Support Coordinated Care* — https://www.moh.gov.sg/newsroom/health-information-bill-to-support-coordinated-care-across-singapore-s-healthcare-ecosystem/
- Lien Foundation, *Care Where You Are*, Oct 2024 — https://lienfoundation.org/wp-content/uploads/2024/10/Care-Where-You-Are-FINAL-Report-pdf-2.pdf (**now partly superseded — see §2**)
- Synapxe, *Age Well SG Programme* — https://www.synapxe.sg/partner-us/age-well-sg-programme (**unreadable — Cloudflare**)
