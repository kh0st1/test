# Design principles for an operator dashboard watched for hours

**Research synthesis — 29 Dec 2026**

Drawn from eight literatures: situation awareness (Endsley), ecological interface design
(Vicente & Rasmussen), alarm management standards (ISA-18.2, EEMUA 191), clinical alarm
fatigue, vigilance research, visual perception (Ware, Healey, Rensink), trust in automation
(Lee & See, Parasuraman & Riley), and clinical dashboard usability.

**Evidence marking.** ●● = well-supported by peer-reviewed work or a published standard.
● = reasonable but from secondary/practitioner sources. ○ = my inference from the above,
not independently evidenced. I have marked these honestly — several popular "dashboard best
practices" turn out to rest on vendor blogs.

---

## A. What the dashboard is actually for (1–7)

**1. Design for decisions, not data. ●●**
Endsley's SA-oriented design starts from the operator's *cognitive requirements* — what
decisions they must make — not from available data fields. Ask "what decision does this
support?" of every element. Anything that survives no answer is removed.

**2. Support all three levels of situation awareness. ●●**
Endsley's model: **perception** (what is happening), **comprehension** (what it means),
**projection** (what happens next). Most dashboards stop at level 1 and dump readings.
Ours must do all three: the reading, the interpretation, and the trajectory.

**3. Comprehension beats raw numbers. ●●**
"Night toilet trips: 4.0" is level 1. "Night toilet trips up from her usual 1.2 to 4.0" is
level 2. The second costs no more space and does the operator's mental arithmetic for them.

**4. Projection is the hardest and most valuable level. ●●**
Trajectory ("declining 3 weeks") is level 3. It is what lets an operator act before a
crisis. Most products omit it entirely.

**5. Do not force processing to a higher cognitive level than the task needs. ●●**
Rasmussen's SRK taxonomy and EID's core goal. Routine triage should be **skill-based** —
pattern recognition at a glance. Reserve knowledge-based problem solving for genuinely novel
cases. A layout that makes someone *reason* about routine work exhausts them by hour three.

**6. Make the interface an externalised mental model. ●●**
EID's knowledge-based principle: the display should carry the structure of the problem so
the operator doesn't have to hold it in their head. Our abstraction hierarchy is
sub-region → block → senior → metric.

**7. Operators should be active problem-solvers, not passive monitors. ●●**
EID's stated aim. Passive monitoring is precisely the condition that produces vigilance
decrement (§E). Give the operator something to *do* with the screen, not just watch.

---

## B. Alarm economics — the most important section (8–18)

**8. Budget alarms per operator-hour. ●●**
EEMUA 191 / ISA-18.2 benchmarks: **~6 alarms per operator-hour (~150/day) is acceptable;
~12/hour (~300/day) is the manageable maximum.** These are process-control figures, but the
human limit transfers. Treat alarm rate as a designed budget, not an emergent property.

**9. Define and prevent alarm floods. ●●**
A flood is commonly **>10 alarms in 10 minutes per operator**. Our equivalent: a sensor
outage across a block must produce *one* grouped event, never fifty.

**10. Use no more than four priority levels. ●●**
ISA-18.2. Our urgency scale is 0–5, which is already one more than the standard allows.
Worth considering collapsing to four actionable tiers.

**11. Make the priority distribution a pyramid. ●**
Guidance suggests roughly **5% critical, 15% high, 30% medium, 50% low**. If a third of
your queue is red, red means nothing.

**12. Priority = severity × time-available. ●●**
Not severity alone. This is exactly why urgency and severity are separated in our model.

**13. Every alarm must be actionable. ●●**
The core finding of the clinical alarm-fatigue literature: clinicians become desensitised
because most alarms are **non-actionable**. An alarm with no action is noise with a colour.

**14. Non-actionable information is not an alarm — it is context. ●●**
Demote it to a different visual channel entirely. Our device-health queue is deliberately
separate from clinical urgency for this reason.

**15. Smart alarms beat threshold alarms. ●●**
Integrative review finding: alarms weighing *multiple parameters, rate of change, and signal
quality* produce fewer false positives. Our cross-node contradiction rule is exactly this.

**16. Show alarm load itself. ●**
ICU design research proposes dashboards that **visualise alarm load across the unit** so
the team can see when they are drowning. A "how noisy was today" metric is a real feature.

**17. Distinguish new / acknowledged / unresolved. ●**
Three states, visually distinct. Without this an operator re-reads the same item all shift.

**18. Let alarms be tuned, but watch who tunes them. ●●**
Clinical research finds nurses under-customise settings, and that fatigue itself discourages
the tuning that would relieve it. Make tuning one click, and audit the result.

---

## C. Perception and visual encoding (19–29)

**19. Exploit preattentive attributes for the thing that matters most. ●●**
Colour, size, orientation, motion are processed in parallel across the whole display, before
attention. Exactly **one** thing on screen should win preattentively. Ours is urgency.

**20. Too many preattentive signals cancel out. ●●**
Ware: parallel search works only when targets differ on a low-level channel. Give five
things bright colour and you have destroyed the channel.

**21. Without preattentive support, visual search takes minutes. ●●**
Ware's figure. This is the quantified cost of a badly encoded queue.

**22. Never encode by colour alone. ●●**
Colour-vision deficiency, and the universal safety rule. Every status carries **icon + label
+ colour**. We already do this.

**23. Reserve red. ●**
Red exclusively for critical; neutral tones for steady state. A dashboard that is red all
day has no way to say "this one".

**24. Status colours are a closed vocabulary. ●●**
Good / warning / serious / critical never get reused as categorical series colours. Mixing
them is how a chart series starts looking like an emergency.

**25. Beware change blindness. ●●**
Rensink / Ware: visual working memory is tiny, and people miss large repeated changes —
especially across a refresh. **A silently-updating dashboard will have changes missed.**
Transitions must be animated or explicitly flagged.

**26. Make stale data visibly stale. ●**
If a feed dies, the last value sits there looking current. Age must be on the face of the
widget. This is one of the most consistently cited operator complaints.

**27. Recessive chrome, prominent data. ●●**
Tufte's data-ink principle, borne out by every perception source: gridlines, axes and borders
should be hairlines in muted ink so the data carries the contrast.

**28. Direct-label selectively; never label every point. ●●**
Labels on every datum destroy the preattentive channel and add nothing.

**29. Text wears text colours, not series colours. ●●**
A coloured mark beside neutral text carries identity. Coloured text reads as an alert.

---

## D. Layout and information architecture (30–37)

**30. One screen, one question. ○**
Our triage queue answers "who do I visit this week?" The block view answers "where do I send
a team?" Those are different screens because they are different questions.

**31. Persistent header for key state. ●●**
NIST's EHR guidance: a persistent element holding critical context so the operator never
loses place.

**32. Load critical items first, layer detail by priority. ●**
Vitals / allergies / active problems first in clinical guidance. Ours: urgency, confidence,
trend, reason — then everything else behind a click.

**33. Progressive disclosure — summary on the surface, depth one click down. ●●**
Shneiderman's visual information-seeking mantra: *overview first, zoom and filter, then
details on demand.*

**34. Resist the urge to show everything you have. ●●**
The health-dashboard scoping review finds the literature genuinely split between rich
interactive dashboards and **static simplicity to reduce cognitive load**. For an
hours-long watch, bias toward simplicity.

**35. Reduce navigation, not detail. ●●**
2025 *npj Digital Medicine* finding: better interface design lowers **extraneous** cognitive
load mainly by cutting navigation effort — while richer data *raises germane load*, the
productive kind. **So: fewer clicks, not less information.** This is the single most useful
empirical result I found, and it contradicts the common instinct to strip detail.

**36. High information density is not inherently bad. ●●**
Follows from 35. Density that serves the decision is germane; density that forces hunting is
extraneous. The test is whether the eye has to search.

**37. Fixed position for recurring elements. ○**
If urgency is always the second column, the operator's eye learns the position and stops
reading the header. Layout stability is itself a performance feature.

---

## E. The long watch — fatigue and vigilance (38–45)

**38. The vigilance decrement is real and fast. ●●**
Performance on monitoring tasks declines with time on task — the most replicated finding in
vigilance research — and becomes **significant within the first 15 minutes** under most
conditions. Assume degraded attention, always.

**39. The decrement is partly a *design* failure, not an operator failure. ●●**
Reviews argue it reflects adaptation to a monitoring situation poorly designed for sustained
attention. This reframes it as our problem to solve.

**40. Raise signal-to-noise ratio. ●●**
The first recommendation in the vigilance literature. Every non-actionable element on screen
lowers it.

**41. Give feedback on performance. ●●**
Vigilance research specifically recommends feedback on detection efficiency. An operator who
never learns whether their triage was right will disengage. Our `verified` case state can
feed this back.

**42. Provide reliable warnings of impending events. ●●**
Also from the vigilance literature — and reliability is the operative word. An unreliable
warning is worse than none.

**43. Consider non-visual channels. ●●**
Vigilance reviews recommend auditory displays over visual where possible; ICU design work
proposes lights, colour and **haptics** as non-auditory alternatives to alarm sound. A
single discreet audio cue for urgency 5 may outperform any visual treatment.

**44. Match display luminance to the room, rather than defaulting to dark mode. ●●**
The clearest finding in the visual-fatigue literature. Dark mode significantly reduced eye
fatigue **under bright ambient light** (~460 lux), and eye strain was optimised when display
mode *matched* ambient conditions. Dark mode is not a universal fix — and some evidence
suggests focusing difficulty in dark mode over extended periods.

**45. Neither polarity prevents fatigue over hours. ●●**
A tablet study found visual fatigue, critical flicker frequency and dry-eye symptoms rose
significantly after use in **both** modes. So: offer both, let the operator switch, and do
not claim either solves it. Work/rest scheduling is the actual lever.

---

## F. Trust, uncertainty and automation (46–51)

**46. Calibrate trust to demonstrated capability. ●●**
Lee & See. The goal is *appropriate reliance* — neither overtrust nor disuse. Our confidence
score is a trust-calibration instrument, which is why it must never be inflated.

**47. Foreground uncertainty rather than hiding it. ●**
Calibration-oriented design preserves operator judgement by making uncertainty visible. Our
"confidence limited: only 19 days of baseline" line is doing exactly this work.

**48. Automation bias is a real clinical failure mode. ●**
Clinicians have been shown to follow erroneous decision-support alerts despite contrary
patient data. Design must make it easy to disagree with the system.

**49. Interface design alone cannot fix over-reliance on a weak model. ●●**
Where accuracy falls below a use-case threshold, appropriate reliance is unlikely to be
achieved through education or interface design. **Honest implication for us: if our signal
turns out weak, no amount of UI craft rescues it.**

**50. Enable reversible commitment. ●**
Every action the operator takes from the dashboard should be undoable, which lowers the cost
of acting on an uncertain signal.

**51. Show the system's reasoning, not just its output. ●**
"Trust calibration meta-information" — context on whether an output should be accepted. Our
plain-English reason line is this.

---

## G. Change, time and state (52–55)

**52. Encode recency everywhere. ○**
"11 hr ago" is doing as much work as the urgency badge. Time since last contact is a
first-class attribute.

**53. Show direction, not only level. ●●**
Follows from SA level 3. An arrow and a duration cost one column and carry the most
decision-relevant information on the row.

**54. Report improvement as prominently as decline. ○**
Operators need to see interventions working, or the dashboard becomes a wall of bad news —
which is its own disengagement mechanism.

**55. Make state transitions explicit. ●●**
Against change blindness (25): when a row changes urgency, say so visibly rather than
silently repainting.

---

## H. Accessibility, resilience, evaluation (56–60)

**56. Apply recognised heuristics explicitly. ●●**
The OsloMet emergency-systems study applied Shneiderman's eight golden rules, WCAG, and
universal design, finding most SA barriers lay in the technology and the human-computer
interface. These are checklists worth running literally.

**57. Provide a table view of every chart. ●●**
Accessibility requirement and a precision tool — operators sometimes need the number.

**58. Degrade honestly. ○**
When a feed is down, say so on the widget. Never render an empty chart that looks like zero.

**59. Evaluate with SAGAT, not satisfaction surveys. ●●**
Endsley's validated SA measure: freeze the display and ask what the operator knows. The ED
dashboard case study used SUS plus a SA rating technique — and explicitly noted that
**long-term experience and mental workload have not been studied.** That gap is where
hours-long watch design actually lives.

**60. Measure workload, not just usability. ●●**
Same gap. NASA-TLX or similar alongside SUS.

---

## The five that matter most for Gotong

If the team reads nothing else:

1. **#35** — cut navigation, not information. Density that serves the decision is fine.
2. **#13** — every alarm actionable, or it becomes noise and the whole product dies of
   alarm fatigue.
3. **#3 / #53** — show comprehension and direction, not readings.
4. **#25 / #26** — silent updates get missed; stale data looks current.
5. **#49** — if the underlying signal is weak, no UI saves it. The dashboard cannot
   out-design a bad model.

---

## Honest caveats on this evidence base

- **There is very little controlled research on emergency-operations dashboards
  specifically.** Most SA theory comes from aviation, process control and healthcare and is
  being transferred by analogy.
- Several widely-repeated "dashboard best practices" trace only to **vendor blogs** — I have
  marked those ●, and they include the red-reservation and event-driven-layout claims.
- The ISA-18.2 / EEMUA 191 figures come from consultant summaries, **not the standards
  text**. They are consistent across sources but should be checked against the standards
  before being quoted in a pitch.
- **No head-to-head study of dashboard layouts measuring operator outcomes** turned up in any
  search. Claims about specific layouts are therefore reasoned, not proven.
- Glanceability thresholds (e.g. "the 5-second rule") have **thin empirical support** — I
  have deliberately not included one.
