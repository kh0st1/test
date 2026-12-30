# Why AI-made design looks AI-made, and what the research says to do

**30 Dec 2026.** Prompted by the note that the MediCore dashboard "seems AI generated
throughout its design". It does. This is why, and what the literature actually supports.

Evidence marking: ●● peer-reviewed · ● preprint or conference-adjacent · ○ my own
diagnosis from the render, not from a paper.

---

## 1. The homogenisation is measured, and it predates AI

**Goree, Doosti, Crandall & Su, CHI 2021 — "Investigating the Homogenization of Web
Design"** ●● is the canonical measurement. Computer vision over **200,000+ snapshots of
10,000+ websites, 2003–2019**:

> designs have become significantly more similar since 2007, especially for page layouts
> where **the average distance between sites decreased by over 30%**

Causes they identify, from interviews with 11 professionals: **overlap in source code and
libraries, colour-scheme standardisation, and support for mobile devices** — the
correlation between average similarity and mobile support is **0.84**.

Worth holding onto: the convergence started ~2007. AI did not cause it. **AI inherited it
and accelerated it**, because the training data *is* the converged web.

## 2. What AI adds on top

**Shin et al. (U. Washington + Microsoft Research), arXiv 2603.13036 — "Interrogating
Design Homogenization in Web Vibe Coding"** ● is the most directly relevant paper:

> replacing intentional choices with probabilistic defaults risks accelerating design
> homogenization — a convergence toward the mean, dominant aesthetic

Their specific finding is that **frictionless generation is an active contributor**, not a
neutral conduit: speed "creates a direct pathway from a model's latent biases to finished
creative work". They also note models are trained on English-centric data and so "align
with Western aesthetic conventions" — relevant for a Singapore care product.

**"Usable but Conventional" (SEMISH 2026)** ● is the result that matches your reaction
most exactly. Blind evaluation, AI-made against human-made prototypes, UEQ-S:
**pragmatic quality (usability, efficiency) scored fine; hedonic quality (originality,
novelty) came out neutral-to-negative.** The dashboard is not badly made. It is
*conventional*, and conventional is what reads as machine-made.

**Patterns 2025 (10.1016/j.patter.2025.101451)** ●● ran autonomous generation loops and
found trajectories "regardless of their diverse semantic starting points" converged on
**12 dominant visual motifs**.

**"Design Theater", arXiv 2607.22928** ● has a finding worth knowing about ourselves:
generative UI tools *narrate* design reasoning that does not match what they implement.
Our agents wrote excellent rationales. That is not evidence the rationale is in the pixels.

---

## 3. The counter-intuitive finding: do not add imperfection

The obvious move is to rough it up — wonky spacing, hand-drawn marks, deliberate
asymmetry. **The research says that is the wrong lever.**

**"Struggle Premium", arXiv 2604.15324** ● reports that **visible human *effort* matters
more to perceived authenticity than imperfection markers do**, citing 2022 work finding
that highlighting human labour "has a stronger impact on perceived authenticity than
traditional imperfection-based markers".

**"Beauty Is Human", arXiv 2610.38113** ● finds labelling identical work as AI-made lowers
ratings of beauty and worth **even when viewers cannot tell the difference** — so some of
the reaction is attribution, not pixels, and no amount of styling fixes that part.

An eye-tracking preprint ● suggests human-made work "invites broader attentional scanning
through texture, asymmetry, and narrative cues" — but its results were not retrievable, so
treat it as a hypothesis.

**The usable conclusion: the signal is not roughness, it is evidence of decisions.**
Imperfection without intent reads as sloppy. Specificity reads as human.

---

## 4. Diagnosis: the actual tells in our MediCore build ○

Read off the render. Each is a place a decision was defaulted rather than made.

| Tell | What it looks like here | Why it reads as machine |
|---|---|---|
| **Uniform radius** | Every card, chip and button on the same corner radius | A human picks a radius per element class; one global value is a token, not a choice |
| **Icon on every header** | Every section head carries an icon + small-caps label, no exceptions | Real products put icons where they disambiguate and nowhere else |
| **Microcopy under everything** | "Maintenance, not clinical", "The agent cannot proceed alone", "Interventions that are working" | Nothing is left unexplained. Real tools assume their operator knows the job |
| **Even KPI row** | Four-to-five equal cards, equal weight, equal padding | Nothing is more important than anything else — the layout makes no argument |
| **The greeting** | "Good afternoon, Grace" above a date and sync line | The single most-replicated SaaS opener in the training set |
| **No typographic range** | One sans, ~4 sizes, nothing very large, nothing very small | Type is doing no work beyond legibility |
| **Everything boxed** | Every region is a bordered card; no bleed, no overlap, nothing open | Hairline borders at one weight are the default way to avoid deciding hierarchy |
| **Uniform density** | Same internal padding in every card | A real screen has tight regions and loose ones depending on reading rate |
| **Symmetric body** | Content column + right rail, both full height, both boxed | The safest two-column arrangement there is |

Compare the actual MediCore reference: a hero "NOW SERVING" card with a **huge** token
number, dense queue columns against airy KPI cards, one lime insight card that breaks the
palette. It has range. Ours flattened the range out — which is exactly "convergence toward
the mean".

---

## 5. What to do, in order of effect

**1. Break the even grid at exactly one place.** Not everywhere — once. Make the single
most urgent decision physically larger than everything around it. The reference does this
with its token card; we averaged it away. One deliberate asymmetry reads as a decision;
five read as chaos.

**2. Give type a range it does not currently have.** A 40px figure next to an 11px label
is a human choice. Four sizes between 13 and 20px is a default scale. The telemetry
variant already does this and reads less generic for it.

**3. Delete the explanatory microcopy under things an operator already knows.** This is
the strongest single tell and the easiest fix. "Maintenance, not clinical" earns its place
because it is a real principle. "Interventions that are working" under a number labelled
*Improving* does not.

**4. Vary density by reading rate.** The triage queue is scanned; the decision card is
read. They should not share padding, line-height or type size. Right now they nearly do.

**5. Put something in that only this product would have.** Specificity is the signal the
research supports. `Blk 164 Petir Road` on a stack of floors, the lift note surfacing
against floor 8, "Lift B is out until 2 Jan" — these already feel human precisely because
no general model would have produced them for a generic dashboard. **More of this, fewer
generic affordances.**

**6. Kill the greeting.** "Good afternoon, Grace" is the most replicated opener in the
corpus. An operator opening this at the start of a shift wants the queue, not a greeting.

**7. Do not add fake imperfection.** Per §3 — wobble without intent reads as sloppy, and
the measured lever is evidence of decisions, not evidence of hand.

---

## 6. Honest limits

- The homogenisation measurement (Goree) is **web design 2003–2019**, not dashboards and
  not AI-era. It establishes the baseline convergence, not the AI increment.
- The two papers closest to our case — vibe-coding homogenisation and "Usable but
  Conventional" — are a **2026 preprint and a regional conference paper**. Directionally
  consistent with everything else, but neither is a settled result.
- The authenticity work (Struggle Premium, Beauty Is Human) is about **art and artefacts**,
  not operational software. Whether an operator's sense of "this feels generated" behaves
  like an art viewer's is untested.
- **Much of the popular writing on this is vendor blogs** selling prompting courses or
  design tools. I have cited none of it as evidence.
- §4 is my own reading of our render. It is a diagnosis, not a finding.

---

## Sources

- Goree, Doosti, Crandall & Su. *Investigating the Homogenization of Web Design: A Mixed-Methods Approach.* CHI 2021.
- Shin, Gao, Pang, Lee, Reinecke & Tseng. *Interrogating Design Homogenization in Web Vibe Coding.* arXiv:2603.13036.
- Imteyaz et al. *Design Theater: Evaluating the Gap Between User-Facing Design Reasoning and Implementation in Generative UI Tools.* arXiv:2607.22928.
- Romero, Wiese, Balancieiri, Leal & Guerino. *Usable but Conventional: An Empirical Study on the UX of AI-Generated Interface Prototypes.* SEMISH 2026.
- *Autonomous language-image generation loops converge to generic visual motifs.* Patterns, 2025. DOI 10.1016/j.patter.2025.101451.
- *Struggle Premium: How Human Effort and Imperfection Drive Perceived Value in the Age of AI.* arXiv:2604.15324.
- *Beauty Is Human: When People Love AI-Generated Art, They Think a Human Made It.* arXiv:2610.38113.
- *One Tool, One Taste? How Vibe Coding Trades Collective Diversity for Individual Creativity.* arXiv:2609.38183.
