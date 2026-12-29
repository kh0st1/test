# 1. Purpose

## The one line

> **AIC knows who she is. Nobody knows how she is today.**

AIC is the Agency for Integrated Care — the national body that assesses seniors, refers them to services and keeps their care plans. It already knows she exists. What nobody has is a picture of how she is *this week*.

That sentence is the whole project. Everything below explains why it is true, why it is hard, and exactly how much we are claiming.

## The person this happens to

A volunteer at a home-cleaning event found a flat where something had stained the floor so badly that cardboard laid over it had melted in. No running water. No electricity.

The detail that matters most: in the same block, the seniors who had occasional help were fine. The ones living alone were not. The difference was not income or illness. It was whether anyone came.

## Why this is hard, not just sad

Two things make it hard. Both are easy to miss.

**1. The shame spiral.** The state of the flat is itself the reason she will not let anyone in. The worse it gets, the more ashamed she is. The more ashamed she is, the less likely she is to open the door. So the condition and the barrier to fixing it are the same thing, and it feeds itself.

The key point for a judge: **she is not waiting for help. She is hiding.** A system built on the assumption that people reach out when they need something will never reach her. She is doing the opposite of reaching out, on purpose.

**2. It is invisible day to day.** No single morning looks different from the one before. There is never an obvious moment where someone says "today it got bad." A three-week decline has no visible edge. By the time it is obvious, it has been happening for months.

Put the two together and you get a person who is sliding, who will not ask, and whose slide does not look like anything on any given day.

## Services exist. That is not the same as reaching her.

This is the point most often misunderstood, so state it carefully.

**The gap is not missing services.** Singapore has Active Ageing Centres, Family Service Centres, cleaning charities and financial assistance schemes. She qualified for most of them the whole time she was deteriorating.

Two things stopped her getting them:

- **Almost all of it is application-based.** Someone has to apply. And the people in the worst condition are the least able to apply — which is exactly backwards. The worse off you are, the higher the bar to getting help.
- **The information already existed, but never in one place.** Fragments of her situation sat in different organisations' records. No one held enough of it at once to see the shape of the problem.

So the honest framing is not "nobody helps seniors in Singapore." It is: the help is real, the eligibility is real, and the *reaching* is what fails.

## Two people — and mixing them up is the design error

This is the single most important distinction in the project.

- **The senior suffers.** She is who the project is for.
- **The Active Ageing Centre coordinator is who would use the software.** A coordinator is the staff member at a local centre who keeps track of the seniors on their books and decides who gets visited.

We build for the coordinator, **in service of** the senior. She installs nothing, learns nothing and logs into nothing.

Conflating the two leads teams to build a senior-facing app, which fails for the reason already given: she is hiding. Asking a hiding person to download, open and use an app every day is asking her to do the one thing she is least likely to do.

## The thesis, stated precisely

Every system AIC runs is **event-based**. An event-based system records a person's state at a single moment when a professional is present and looking — an assessment, a referral, a care plan review. Each one is a snapshot.

Nothing observes the weeks in between. **A quarterly assessment cannot see a three-week decline.**

So:

> **We claim only the gap between visits.**

### What we do claim

That there is a blind spot between scheduled contacts, and that it can be partly filled by noticing changes continuously rather than at review time.

### What we do not claim

- **Not discovery.** We do not find people nobody knows about. Our seniors are already on someone's list.
- **Not coordination.** AIC already does coordination, and does it well. We are not replacing it.
- **Not detection of emergencies that nobody currently detects.** Enhanced home care already includes round-the-clock technology-assisted fall monitoring for enrolled clients. We must never say nobody detects falls — that claim is simply false and a care-sector judge will know it.

### An honest limit we must carry

**The load-bearing assumption behind the whole thesis is unverified.** We assume centres currently visit seniors on a fixed cycle rather than according to need. No figures for how often Active Ageing Centres visit, or how many seniors each staff member carries, are published anywhere we could find. If it turns out centres already visit by need, the gap we are aiming at is smaller than we think. Say this out loud rather than letting someone find it.

Related, and equally honest: **we have never spoken to AIC.** Nothing in this report reflects their view.

## What we gave up when the thesis narrowed — and why that helped

An earlier version of this project tried to claim more: find the hidden seniors, and coordinate the response. We cut both. Here is what each cut cost and bought.

**We gave up discovery.** Finding people nobody knows about is a genuinely bigger and more impressive claim. But we have no way to see someone who is in no system, and pretending otherwise falls apart under one question from anyone who works in the sector.

**We gave up coordination as a selling point.** AIC runs live systems for referrals, assessment and shared care plans. Claiming to fix coordination means claiming those do not work. They do.

**We gave up calling our cheap radar sensor "fall detection."** It detects presence and stillness, not falls. Those are different things, and the gap between them is exactly the kind of overclaim that ends a pitch.

**What the narrowing bought us:**

- **One claim we can actually defend.** "Between the visits" is small enough to be true and specific enough to be testable.
- **A clean relationship with what already exists.** We sit alongside AIC's systems rather than competing with them, which is both more accurate and an easier conversation.
- **A real story about what is genuinely absent.** Automated detection and triage — deciding who needs attention *before* a human has opened a case — **is not described in anything published**. AIC's own published referral workflow begins with "identify seniors with care issues," carried out by people. Note the careful wording: not described in anything published. Never "they cannot" or "they will not." We do not know what they are building.

A narrow claim that survives questioning is worth more than a broad one that collapses. That is the whole reason for the cut.

## Where purpose ends

This section says who suffers, why the problem resists ordinary help, who the software is for, and exactly what we assert. How any of it works — the system, the sensors, who buys it, and what else is on the market — is covered in the sections that follow.
