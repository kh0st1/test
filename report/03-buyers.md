# 3. Who buys this

If someone asks you one question about this project, it will be this one: *who pays?*

The answer is short. **A multi-centre operator pays — a charity or non-profit that runs many Active Ageing Centres.** Everything below is why, and how to survive the follow-up.

Before anything else, one warning. We have no traction. No users, no pilot, no revenue, no customer, no waitlist, no signed partner. Nothing in this section describes a deal. It describes who we believe the deal is with, and what we would ask them.

---

## The three roles, and the mistake everyone makes

Three different people touch this system, and they are not the same person. Mixing them up is the classic error in this kind of product, and it kills pitches.

| Role | Who | What they do |
|---|---|---|
| **User** | The coordinator at an Active Ageing Centre | Uses the software every day |
| **Buyer** | A multi-centre operator | Signs the cheque |
| **Recipient** | The organisations we route a case to | Get a message and click "acknowledge" |

An **Active Ageing Centre** (AAC) is a government-funded neighbourhood centre for seniors — activities, befriending, light support. A **coordinator** is the staff member there who keeps track of clients.

The senior suffers. The coordinator is the one who would actually sit in front of our software. We build for the coordinator, in service of the senior. If you build for the senior as the user, you build the wrong product — she installs nothing, learns nothing, and is not our interface.

And neither of them is the buyer. The coordinator does not control a budget. Her employer does.

**If you remember one line:** the person who suffers, the person who clicks, and the person who pays are three different people.

## Why the organisations we route cases *to* are not customers

When the system decides a senior needs help, it routes the case out — to a cleaning charity, a Family Service Centre, whoever can actually do the job.

Those organisations are **recipients, not customers**. They receive a message and acknowledge it through a link. **No account. No login. No onboarding. No contract.** That is a deliberate design decision, and it is the one that makes the whole thing deployable.

Here is the reason, and it is worth saying out loud in a pitch. Any product that needs twelve organisations to all sign up before it works for anyone will never start. Every organisation you require to adopt something is a separate negotiation, a separate IT review, a separate reason to say no. By requiring nothing of the recipients, we need exactly **one** organisation to say yes before the system does real work.

So: we are not building a network. We are building a tool for one operator that happens to reach outward.

## The primary buyer, and the exact pitch

**The buyer is a multi-centre operator** — one charity or non-profit running many AACs under one management.

The pitch is one sentence. Learn it:

> *You have two thousand clients and capacity to visit forty a week. We tell you which forty changed since you last looked.*

Notice what that sentence is **not**.

- It is **not coordination.** AIC — the Agency for Integrated Care, the national body that organises aged care in Singapore — already does coordination, and does it well. Claiming otherwise gets you corrected in the room.
- It is **not discovery.** We do not find seniors nobody knows about. The operator already knows these clients by name.

What we sell is **staff efficiency**: the same staff, pointed at the right doors. It is measurable, which matters — an operator can check whether it worked.

## Why one operator can say yes alone

This is the part that makes the deal possible, so do not skip it.

Buying this is **a decision one operator makes by itself.** It changes how their own staff prioritise their own visits to their own clients. It does not require a change to national policy, a new data-sharing agreement across agencies, or anyone's permission at the system level.

That matters because the alternative — a product that only works once national governance moves — has a sales cycle measured in years, and a student team cannot wait that long for a first pilot.

## The named operators, and what we actually verified

There are **over 230 Active Ageing Centres nationally**, up from 154 two years earlier (MOH, 5 March 2026 — [source](https://www.moh.gov.sg/newsroom/speech-by-mr-tan-kiat-how--senior-minister-of-state--ministry-of-digital-development-and-information---ministry-of-health--at-the-ministry-of-health-committee-of-supply-debate-2026--on-5-march-2026/)).

The multi-centre operators we checked, with centre counts verified from their own published material:

| Operator | Centres | Source |
|---|---|---|
| NTUC Health | 25+ — their FY2025 report says 25 in one place and 26 in another | [Annual Report FY2025](https://assets.ntuchealth.sg/nh/Documents/Annual-Report-for-the-Financial-Year-ended-31-December-2025-v2.pdf) |
| Thye Hua Kwan | 18 | [Centre directory](https://www.thkmc.org.sg/centre-directory/) |
| Fei Yue | 13 | [fycs.org](https://fycs.org/) |
| St Luke's ElderCare | 12 | [chopeaseat.slec.org.sg](https://chopeaseat.slec.org.sg/) |
| Lions Befrienders | 10 | [Who we are](https://www.lionsbefrienders.org.sg/who-we-are/) |
| Montfort Care | 10+ | [montfortcare.org.sg](https://montfortcare.org.sg/) |

**Be careful how you present this table.** These were the only operators we checked. It is **not a proven national ranking** — we cannot claim these are the six largest. Say "the operators we verified," not "the biggest operators."

## The question we ask, instead of the assumption we make

There is an obvious temptation here: to claim these operators cannot see a client's record across their own centres, and that we fix it.

**Do not claim that.** How any of them share client records between their own centres is **not published for any operator.** We do not know. Asserting it is the fastest way to be wrong in front of someone who works there.

The honest move is to turn the assumption into a question, and ask it in the first meeting:

> *"When a senior visits your other centre, what can staff there see?"*

If the answer is "everything, instantly," we have learned something important and we adjust. If the answer is anything else, they have just told us the problem in their own words, which is far stronger than us telling them.

The same discipline applies to the assumption underneath the whole product. **Our load-bearing assumption is unverified:** that centres currently visit clients on a fixed cycle rather than by need. **No AAC visit frequency or caseload ratio is published anywhere.** Say that plainly. The first thing a pilot tests is whether the assumption is true.

## AIC: the road to scale and the likeliest competitor

AIC is both at once, and you have to hold both honestly in the same breath.

**The route to scale.** AIC operates the national referral and care-planning layer. Anything that reaches every centre in Singapore reaches it through AIC. Our position is that we are the layer that *feeds* their referral system, not a replacement for it.

**The likeliest competitor.** They have the relationships, the mandate and the data. If they decide to build what we are describing, they are better placed than we are.

How to say this without either overclaiming or looking naive:

1. State the risk out loud, first, before anyone asks. Volunteering it reads as competence. Being caught by it reads as the opposite.
2. **Claim no agreement.** **No conversation with AIC has taken place.** Not a call, not an email, nothing.
3. Note the specific thing that is not published — automated detection and triage, deciding who needs attention before a human opens a case — and phrase it as **"not described in anything published,"** never as "they can't" or "they won't." Section 4 covers what AIC's systems do. Here, all that matters commercially is that we feed them rather than compete head-on, and that this is our choice of position, not a deal.

There is also a named risk on the horizon. From early 2027 the Health Information Act lets healthcare clusters pass AIC a vulnerable senior's contact details and broad risk flags so AIC can prioritise outreach. That sits next to our core claim. **Nothing published says whether it extends into continuous monitoring.** We do not know, and we say we do not know.

## The incentive problem, and why the pitch changes by room

This is the sharpest thing in this section, and the thing a good judge will probe.

**Whoever pays is not whoever benefits, and neither of them captures the savings.**

- The **operator** pays.
- The **senior** benefits.
- The **savings** — crises that did not happen, hospital admissions avoided — land on the healthcare system and the state.

Three different parties. The money does not flow back to the person spending it. This is a genuine structural problem, not a presentation problem, and pretending otherwise just moves the failure later.

What it means in practice is that **the pitch changes depending on who is in the room**:

| Audience | What you sell |
|---|---|
| A multi-centre operator | **Staff efficiency** — the same staff, better targeted. It lands in their budget. |
| AIC or MOH | **Outcomes** — avoided crises, avoided admissions. Those land in theirs. |

And the trap, stated plainly: **pitching outcomes to an operator describes a benefit that never reaches their budget.** You will sound impressive and get nowhere. An operations director cannot spend a saving that accrues to a hospital.

## Town councils and grassroots

Town councils and grassroots organisations hold useful signals — pest complaints, arrears, hoarding reports. These are exactly the boring, reliable inputs the system wants.

But they are a **signal source, not a buyer.** Do not put them in a revenue slide.

We also have to be honest about the limits of what we checked: **their budgets, and whether senior welfare sits with them or with the Residents' Committee / People's Association side, has not been researched.** That is an open question, not a gap we are papering over.

## The business model

- **Per senior, per month**, charged to the operator.
- **Hardware at cost, or leased.**

**Pricing is not set.** Any number quoted is an **estimate** and must be labelled as one at the moment it appears. We have not tested willingness to pay with anyone, because we have spoken to no operator.

## The ask

**We are asking for a pilot, not money.**

- One multi-centre operator
- One district
- Six months
- Starting from **their own existing records** as the initial data

Why that shape of ask works: it costs the operator no capital, it tests our unverified assumption about visit cycles, and it is small enough for one person inside one organisation to approve. Starting from their existing records means we are not asking them to collect anything new before they see whether it helps.

---

## What we could not answer

Stated here so nobody is ambushed by it:

- Whether centres currently visit on a cycle or by need — **unverified, nothing published.**
- How any operator shares client records between its own centres — **not published for any of them.**
- Town council and grassroots budgets, and who owns senior welfare on that side — **not researched.**
- Whether AIC's 2027 data-sharing powers extend into continuous monitoring — **not published.**
- What anyone will pay — **no operator has been approached.**

"We don't know, and here is the question we'd ask" is a better answer than a confident guess. It is also the only one we can defend.
