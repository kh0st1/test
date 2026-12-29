# Deck content brief

Single source of truth for all three pitch decks. Design differs between decks; **the substance below does not.**

**Working name:** Gotong (from *gotong-royong*, communal mutual aid). Placeholder — the team may rename.

**One line:** We find the seniors who are sliding, ask them first, and then speak for them until someone actually turns up.

---

## 1. Honesty rules — binding on every deck

- **No invented traction.** There are no users, no pilots, no revenue, no signed customers, no waitlist. Do not fabricate metrics, logos, testimonials or customer quotes. Where a deck's framework demands a traction slide, state the real position: a working prototype built for a hackathon, plus the validation work actually done.
- **No invented team details.** Use `[TEAM NAME]`, `[ROLE]` placeholders. The team is an NYP student team; do not assign credentials.
- **Mark every assumption as an assumption.** In particular the claim that centres currently visit on a cycle rather than by need is **unverified** — no AAC visit frequency or caseload ratio is published anywhere public. It is the load-bearing assumption of the whole product and it needs a conversation with a real centre.
- **Cite real figures only.** The ones below are sourced. Anything else is an estimate and must say so.

## 2. The problem

A volunteer at a home-cleaning event found a flat where something had stained the floor so badly that cardboard laid over it had melted in. No running water. No electricity. Other flats had faeces on the floor. The seniors who had occasional help were fine. The ones living alone were not.

**Conditions like that take months, and the mechanism is a spiral:** the state of the flat is itself the reason she won't let anyone in. The worse it gets, the more ashamed she is, the less likely she is to open the door, the worse it gets. She is not waiting for help. She is actively, rationally hiding.

**And it is invisible day to day.** Nobody wakes up in that flat. Every day looks like the one before. There is never a morning when it is obviously time to act.

**The gap is not missing services.** Singapore has Active Ageing Centres, Family Service Centres, cleaning charities, financial assistance, befriending programmes. She qualified for most of them the whole time. Two things stopped her getting them:

1. Almost all of it is **application-based** — you must ask, apply, prove eligibility, show up — and the people in the worst condition are the least able to do any of that.
2. The information already existed and was never in one place. A neighbour noticed. A utility account was cut off. A check-in call went unanswered. A volunteer wrote a note. Each fragment sat with someone who had no channel and no obligation. **It is a coordination failure, not an information failure.**

**Two people, and conflating them is the design error.** The senior suffers. The Active Ageing Centre coordinator is the one who would use software. Build for the coordinator, in service of her.

## 3. Why now

- The AAC network **grew from 119 centres in 2023 to 223 by April 2025** under Age Well SG. A sector that nearly doubled in two years has a coordination problem it has not had time to solve. *(Source: Annals of the Academy of Medicine Singapore, AAC 2.0 paper. Figure is ~18 months old.)*
- The **Health Information Act 2026**, enacted 3 February 2026, creates a framework for sharing identifiable health information for healthcare *and community health services*, explicitly permitting prescribed non-NEHR information to be shared "to facilitate community-based care and outreach." *(Sources: Singapore Statutes Online; MOH healthinfo.gov.sg.)*
- **AIC already shares data with community care providers** so they can engage and provide befriending or care to vulnerable seniors. The data flow this product needs is already sanctioned in principle.
- **Multilingual AI became practical.** A voice note in Mandarin, Malay or Tamil can now be understood, structured and scored without a human transcriber — which is what makes intake possible for a population that will not fill in a form.

## 4. The solution — five verbs

1. **Notice** — pull the scattered signals together and see who is sliding.
2. **Ask** — check with the person first, in her language.
3. **Rank** — who needs someone today, who needs someone this month, and *show why*.
4. **Match** — route only to organisations that serve her block and can do the job.
5. **Finish** — split the work, chase it, confirm someone actually turned up.

**Most systems stop at notify. Ours doesn't stop until someone has confirmed it's done.**

### The positioning line

> **We don't monitor her. We represent her.**

The agent is her advocate, not her watcher. Its job is to argue her case to organisations, chase the ones that don't reply, and keep her informed.

## 5. How it works — the escalation ladder

| Tier | Who | What happens |
|---|---|---|
| Enrol | Family, AAC staff or a volunteer | She consents and is told exactly what would cause her family to be contacted. The family installs the app; she installs nothing. |
| Baseline | System | Two weeks learning her own normal. Nothing is scored yet. |
| **Tier 1 — her** | The system | WhatsApp, in her language: are you alright, do you want help? She may say no, and the refusal is recorded. |
| Tier 2 — people who know her | Family, nearest neighbour responder | Only if she declines *and* the trend keeps worsening. |
| Tier 3 — organisations | Cleaning, befriending, financial aid, utilities | Arranged with the family. Only organisations that serve her block and can do the task. |
| Loop | System | Did the outreach work? Feeds her baseline and each source's weight. |
| Ongoing | System | Walking group, support group, financial schemes — matched from what the system now knows. |

### The one-word consent

Her entire burden is one word. No form, no agency to find, no eligibility to prove.

> *A cleaner from [org] can come Tuesday morning. Shall I arrange it?* — **Yes.**

Three rules make it defensible:
- **One yes unlocks one thing.** Not blanket consent. One word in, one word out.
- **Match before you ask.** Check eligibility and real availability *before* offering, so you never put a question to her you can't honour.
- **Ask her first, but don't require her yes to act.** Climbing past a "no" requires all three of: deterioration continuing over a set number of days, a second *independent* signal type, and a coordinator's sign-off. And she was told at enrolment exactly what those thresholds were.

### What happens if she says no

The channel closes — genuinely, no softer reminder in three weeks. But third-party signals were never hers to consent to, so the case stays with the coordinator at a lower tier, fed only by those. After a no, the bar for contact goes **up**, not down.

> **A "no" puts her exactly back where she was before we existed. The centre still knows what the centre knew. We add nothing and take nothing away.**

## 6. The product

**Three surfaces, matched to who will actually use them:**

- **The senior → WhatsApp.** Nothing to install. A named, warm character — think a void deck cat, not a mascot with a streak counter — because telling a friendly nobody "I'm not coping" is far easier than telling an institution. That is a functional answer to the shame spiral, not decoration.
- **The family → the app.** The real download. The daughter is 45, anxious, motivated and currently has zero visibility.
- **The coordinator and partner organisations → a web dashboard.** Recipients need **no account at all** — a referral is acknowledged through a magic link.

**The reply classifier.** Five outcomes, not two: she asks for help / she says she's fine / the reply doesn't parse / no reply / **she discloses something serious**. That last one goes straight to a named human, skipping every tier and timer. A reply that doesn't parse is a signal in itself, not an error. And **silence never escalates on its own** — a flat battery and a crisis look identical.

**The contact budget.** 48h minimum gap, maximum three contacts per ten days, interval doubles after a refusal, stop asking after three unanswered. Setting a boundary must *reduce* contact, not provoke more.

**The refusal usually contains the need.** People decline help in general and explain their specific problem in the same breath — "I've just been lazy, my knee hurts and I don't want the stairs." A system that hears only the no throws away the actionable half. That turns a welfare visit into a physiotherapy referral and possibly a lift-access case for the whole block.

## 7. The hardware

Two cheap, silent, battery devices. Nothing to wear, nothing to charge, no smartphone pairing.

- **Front door unit** — a reed switch plus a temperature/humidity sensor plus an ambient light sensor on one board. All three are zero-idle or duty-cycled, so they share one radio and one battery. **3–5 years** on a lithium cell. Gives: did she go out, is the flat dangerously hot or damp, and — because a flat that never shows artificial light at night is consistent with the power being cut — *a utility-disconnection proxy for about a dollar.*
- **Second unit** — fridge door reed switch (a proxy for eating, several events a day) or a hall PIR. PIR reaches **2–4 years** only with a low-power part and an AA lithium pack.

**Why two and not one.** Neither alone can tell "she's out" from "she's in and not moving." Door closed plus no motion is the serious case, and it needs both.

**Connectivity:** LoRaWAN with one mains gateway per block (cheapest per device at scale) or NB-IoT (no infrastructure at all). Never WiFi — it depends on a router she may not have, and transmit current kills the battery.

**Deliberately not included:** no camera, no microphone, no vitals. Each adds cost, power, install time and a privacy objection — and the absence is the dignity answer. You can tell her exactly what it records in one sentence.

**Precedent:** SHINESeniors (iCity Lab) used exactly this minimal setup — PIR plus reed switch door contacts — in HDB rental flats for seniors living alone. HDB piloted SEMAS in 12 rental flats in 2014. Commercial products exist from around S$25/month. All Singapore precedents are pilots or research; none is a national rollout.

**Estimated unit cost:** S$25–45 at low volume. An estimate, not a quote.

## 8. The risk model

**Two axes, never one number.** Urgency says how bad and how fast. Confidence says how much the system trusts its own reading. A confident "probably nothing" and a shaky "might be dying" are completely different situations.

The decisive cell: **high urgency with low confidence buys verification, not dispatch.** Sending an emergency team on a weak signal burns the trust you need for the next ten cases.

**Every case carries the ranked list of contributing signals**, so a coordinator can read "six days no door openings, befriender note last week, fridge unopened since Tuesday" and check the reasoning themselves.

**Signal value = reliability × likelihood of ever being generated.** A perfect signal nobody produces is worth nothing. The highest-value signals turn out to be boring and free:

| Signal | Why it ranks |
|---|---|
| Attendance at the centre drops | Already recorded, free, non-verbal, early. The best signal available. |
| No answer or yesterday's meal untouched | Somebody is at her door most days already. The most underused signal in the sector. |
| Befriender or staff visit note | Best human observation, where she's enrolled. |
| What she says contradicts what she does | The most valuable thing the system computes. Goes to a human, never back to her. |
| Neighbour report | Near zero. **Nobody installs an app to report a neighbour.** |

Two rules that fall out: **a reassuring self-report can never close a case** — "I called and she said she's fine" is the lowest-trust input in the system and the one that closes tickets today — and **you need one non-verbal channel**, because she can say anything but she cannot make herself appear at the Tuesday group.

**Qwen also normalises existing visit notes retrospectively.** Feed two years of a centre's messy logbook prose into the seven-dimension environment scale and a trend curve falls out, built entirely from data the centre already owns. *Your own notes have been telling you this for eighteen months and nobody could see it.*

## 9. Market and customer

**Three roles, don't conflate them.**

- **User:** the coordinator at an Active Ageing Centre.
- **Buyer:** a **multi-centre AAC operator**. Named operators running multiple centres include NTUC Health, Thye Hua Kwan Moral Charities, Lions Befrienders, St Luke's ElderCare and Fei Yue (around 16–17 centres). Per-operator totals are not public.
- **Recipients:** the organisations you route *to*. **Not customers.** They get a message and click acknowledge.

**Why a multi-centre operator first:** they already have the fragmentation problem *inside one legal entity* — centre A doesn't know what centre B knows — so multi-organisation coordination is demonstrable **without an MOU between competing agencies.** They can authorise a pilot alone.

**Strategic buyer: AIC.** They handle referral management, care coordination and data governance with partners, and are building a national digital care coordination platform. Both the route to national scale and the most likely competitor.

**Market sizing** must be built from the 223-centre figure and public senior-population data. Do not invent a TAM. If a framework demands one, construct it transparently from stated public inputs and label every assumption.

## 10. Business model

Per-senior-per-month SaaS to the operator, plus hardware at cost or on a lease. Exact pricing is not set — label it as an estimate.

**The pitch differs by buyer because the incentives are misaligned.** The operator pays, the senior benefits, and the savings — avoided crises, avoided hospital admissions — land on the healthcare system and the state.

- **To an operator: sell staff efficiency.** Same number of visits, better ordering, less time chasing referrals by phone. That shows up in their budget.
- **To AIC or MOH: sell outcomes.** Earlier intervention, fewer crises.

## 11. Competition

- **AIC's national care coordination platform** — raise it before a judge does. Position as a detection and triage layer feeding a coordination fabric, not a replacement.
- **Commercial monitoring products** (e.g. Birdhouse, advertised from ~S$25/month) — these are alarm systems. They tell you something happened. They do not reconcile sources, weigh confidence, respect eligibility, split work across organisations, or chase anyone.
- **Generic case management software** — a filing cabinet. No detection, no triage, no agent.
- **The real incumbent is a WhatsApp group and a spreadsheet.**

## 12. Honest limitations — state these, don't hide them

- **Cold start.** Every observation channel requires a relationship, and the people in the worst condition are defined by having none. Detection capability is proportional to existing contact; need is inversely proportional to it. The answer is the **block-level targeting map** — identify blocks with the highest predicted concentration of unseen risk from age demographics, rental and 1–2 room flat density, distance to the nearest centre, and the **enrolment gap** (seniors living there minus seniors anyone is in contact with), then send door-knocking teams there. Built from structural proxies, not observed conditions, because the conditions are what you don't know. And the enrolled population *calibrates* the map for the unenrolled, so the targeting product is a by-product of the main system working.
- **Data access is tiered.** What the operator already owns (attendance, call logs, visit notes) needs nobody's permission. Partnerships get meal rounds and town council complaints. Utilities, healthcare and HDB arrears need policy — OneCV, the Health Information Act. Design every source as an adapter with the same output shape, so an unobtainable source is a missing adapter rather than a redesign.
- **The rota assumption is unverified.** If centres already triage well, "turns a rota into a ranked queue" stops being a value proposition.

## 13. The ask

For a hackathon deck, the ask is a pilot, not money: **one multi-centre operator, one district, six months, with their own existing records as the starting data.** Mark any funding figure as illustrative.

## 14. Lines worth putting on a slide

- We don't monitor her. We represent her.
- We ask her for one word. Nothing else.
- The help already exists. Nobody connects the dots in time.
- Most systems stop at notify. Ours doesn't stop until someone has knocked on the door.
- A "no" puts her exactly back where she was before we existed.
- The organisations are real. The people are synthetic.
- Her daughter installs the app. She just gets a message.
