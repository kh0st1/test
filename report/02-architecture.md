# 2. The complete architecture

This section explains how the whole thing fits together. It covers who sees what, what sits in the flat, what the system does with the signals, and how a case travels from a first hint of trouble to somebody actually turning up at the door.

One thing to hold in your head before you start. There are **two different people** in this story, and mixing them up is the main design error to avoid. The **senior** is the person who suffers. The **Active Ageing Centre coordinator** is the person who uses software. We build for the coordinator, in service of the senior.

---

## 2.1 The three surfaces

The system shows a different face to each group of people. Nobody sees all three.

| Who | What they get | What they install |
|---|---|---|
| **The senior** | WhatsApp messages from her own centre's account, openly automated, in her language | **Nothing** |
| **Her family** | A phone app — this is the real download | The app |
| **The coordinator, and partner organisations** | A web dashboard. Partner organisations acknowledge a referral through a link, with **no account** | Nothing |

### Why it is built this way

The senior gets WhatsApp because she already has it. Nothing new to learn, nothing new to open. The messages come from her centre's account, not from a brand she has never heard of, and they say plainly that they are automated. We do not pretend a person is typing.

The family gets the app because the family is the group with a reason to install something and the ability to do it. They are also usually the ones who persuade her to enrol in the first place.

Partner organisations get a link with no account on purpose. A referral that requires somebody to register, remember a password and log in is a referral that sits unread. They click, they see the case, they acknowledge. That is the whole interaction.

**The honest way to describe the install burden:** nothing for her to install, charge, wear or learn. One twenty-minute visit, once, by whoever enrols her. Her daughter installs the app. We fit the sensors. She installs nothing.

---

## 2.2 What is physically in the flat and in the block

Part numbers, prices and the radio rules are section 5's job. Here is only what each piece is *for*.

### In the flat — two battery sensor nodes

**Node A sits on the front door.** It answers two questions.

1. **Did she go out today?** A contact on the door frame tells us when the door opens and closes. That is the single clearest sign of someone still engaging with the world outside the flat.
2. **Is the flat dangerously hot, or persistently damp?** A temperature and humidity reading, taken at intervals. We are looking for a flat above roughly 32–35°C or sitting above roughly 70–80% humidity — conditions that are a health risk in themselves and often a sign that something else has failed.

**Node B sits on the toilet door.** It answers one question: **is she up and moving about inside the flat?** The same kind of door contact, nothing more.

Node B used to be on the fridge. We moved it because people use the toilet several times a day with far more regularity than they open a fridge, which makes it a stronger signal of ordinary daily living.

### In the block — one gateway

One mains-powered gateway is shared across **50–100 flats**. The sensor nodes are tiny battery devices that send very short, very weak radio messages; they cannot reach the internet on their own and we do not want them to. The gateway listens for those messages and passes them on.

Siting the gateway inside the block, rather than relying on long range from each flat, is forced by how little power the nodes are allowed to transmit at — section 5 covers the limit itself. HDB concrete does the rest of the arguing.

The gateway's hardware cost is small. Its real costs are the **monthly data connection** and **getting permission to put it in an HDB common area**. Neither is solved.

**An honest gap:** beyond "listen for the nodes and pass the messages on," the gateway is not yet designed. What exactly it does with each message, how it reaches our servers, whether it stores anything locally, and what happens to readings while it is offline are all still open. Do not present answers to those questions — there are none yet.

### Node C — optional, mains powered, only sometimes

There is a third node we fit **only where a concern is already established** — not by default, not for everyone.

It is a **mmWave presence module**. "mmWave" means millimetre-wave radar: it bounces a radio signal off the room and detects whether a body is present and whether it is moving. It needs mains power, which is why it is not part of the standard install.

**It is not fall detection and we must never call it that.** Cheap radar of this class gives you presence and movement, nothing more. Real fall detection needs a dedicated and more expensive module, and in practice it is less reliable than the marketing suggests.

What Node C closes is a genuine blind spot. A plain motion sensor that sees *no* motion cannot tell you whether someone is asleep or unconscious. Radar can at least tell you somebody is in the room and has stopped moving.

### What we deliberately left out

| Left out | Why |
|---|---|
| **Camera and microphone** | Dignity, first. And physics second — both need continuous power, so neither can run on a battery for years. |
| **Wearable** | It only works if she wears it and charges it. And if she stops wearing it, you cannot tell that apart from anything else. |
| **Air quality: gas, VOC and particulate sensors** | Gas sensors need a heated element and particulate sensors need a fan. Both draw current constantly, which means mains power. This is the real reason "air quality on battery" does not work. |
| **Ambient light sensor** | Dropped from the costed design. We also dropped the old claim that a dark flat at night signals a power cut, because without the sensor it was no longer true. |

### The rule that governs all of it

A battery sensor must either **draw nothing at all until something happens** — a contact closes and wakes the chip — or **be readable at intervals and then put back to sleep**. Those designs last years. Anything that has to sense *continuously* lasts months. At two messages a day, the radio usually burns more power than the sensor does.

---

## 2.3 The five things the system does, in order

Every case goes through these five steps in this sequence.

1. **Notice.** Pull the scattered signals into one view of who is sliding. The sensors are part of this, but only part.
2. **Ask.** Check with *her* first, in her own language, before anybody else is told anything.
3. **Rank.** Work out who needs someone today and who needs someone this month — and show the coordinator *why*, not just a score.
4. **Match.** Route the case only to organisations that actually serve her block and can actually do the job needed.
5. **Finish.** Split the work between whoever is doing what, chase it, and confirm that someone turned up.

Step 4 happening before step 2 in practice is deliberate and has its own rule: **match before you ask.** Never offer her something you cannot deliver.

---

## 2.4 The escalation ladder

This is the spine of the system. It runs in one direction and each rung has a condition.

| Stage | What happens | What has to be true |
|---|---|---|
| **Enrol** | Family persuades her. She consents. She is told *exactly* what would cause us to contact her and when we would go past her. | Her consent, with the thresholds explained up front |
| **Learn** | Two weeks of watching, no action. We find out what normal looks like *for her*. | Nothing — this is the baseline period |
| **Tier 1 — ask her** | A WhatsApp message from her centre. | A signal that something has changed |
| **Tier 2 — family and nearest neighbour** | A small, named circle is told. | Only if she **declines** *and* the trend is **getting worse** |
| **Tier 3 — organisations** | A case is routed to services that can help. | The deterioration has continued past Tier 2 |
| **Record** | What happened is written down against the case. | — |
| **Ongoing support** | She stays enrolled; the baseline carries on. | — |

### Climbing past a "no"

This is the part to be able to defend. **Ask her first, but do not require her yes to act.**

Going past a refusal needs **all three** of these, not any one:

1. Deterioration that has continued over a set number of days,
2. A **second, independent** type of signal — not more of the same signal,
3. A **coordinator's sign-off** — a named human agrees.

And she was told those exact thresholds when she enrolled. Nothing happens that she was not warned about.

---

## 2.5 How consent works

### One yes unlocks one thing

Consent here is not a single checkbox that turns everything on. Each yes unlocks one specific thing. **One word in, one word out.** If she agrees to a cleaning referral, that is what happens — it does not also open the door to a befriending visit, a financial assessment, or telling her son.

### What happens on a no

Three things, and they matter in this order.

1. **The channel closes genuinely.** Not "closes until we try again next week." It closes.
2. **The case does not vanish.** Third-party signals — her attendance at the centre, an unanswered call from staff — were never hers to consent to in the first place. Those keep flowing, so the case stays with the coordinator at a **lower tier**.
3. **The bar goes up.** After a no, it takes *more* to contact her than it did before, not less.

The test we hold ourselves to: **a "no" puts her exactly back where she was before we existed.** It never leaves her worse off for having engaged with us.

---

## 2.6 How a reply is read — five outcomes, not two

A naive system reads a reply as "yes help me" or "no I'm fine" and throws away everything else. Real replies from real people do not sort into two bins. There are five.

| What came back | What the system does |
|---|---|
| **Asks for help** | Proceed — this is the easy case |
| **Says she's fine** | Logged, but see the rule below: this cannot close a case by itself |
| **The reply doesn't parse** | Goes to a **human**. Low coherence is a signal, not an error. A reply that has stopped making sense is itself information about her state. |
| **No reply at all** | **Never escalates on its own.** A flat battery and a crisis look identical from here. It has to be combined with something else. |
| **Discloses something serious** | Straight to a **named human**, skipping every tier and every timer. No queue, no waiting period. |

The third and fifth outcomes are the ones that justify building this properly. A two-outcome system treats an incoherent reply as a parsing failure to retry, and treats a disclosure of something serious as just another "asks for help" to be queued behind the others.

---

## 2.7 The contact budget

There is a hard ceiling on how often the system may reach out.

| Rule | Value |
|---|---|
| Minimum gap between contacts | **48 hours** |
| Maximum contacts | **3 per 10 days** |
| After a refusal | The interval **doubles** |
| After three unanswered messages | **Stop asking** |

### The reasoning

The single principle behind all four numbers: **setting a boundary must reduce contact.** If pushing back makes the system message her more, we have built a nuisance, and a nuisance gets blocked or ignored — at which point we have lost the channel entirely and she is worse off than before.

The budget is also what keeps an automated system from behaving in a way no human coordinator would. A coordinator who got no answer three times would stop and try something else. So does this.

---

## 2.8 Why a refusal usually contains the need

This is the most useful observation in the whole design, and it is easy to miss.

People decline help and explain their specific problem **in the same breath**:

> *"I've just been lazy, my knee hurts, I won't take the stairs."*

That is a no. It is also a knee problem, a stairs problem, and a reason she has stopped coming to the centre. A system that reads only the "no" and files it throws away the actionable half of the message — the half that tells you exactly what to offer next.

So refusals are not dead ends to be counted. They are read, and what they disclose is kept, even as the refusal itself is honoured.

---

## 2.9 The risk model: two axes, never one number

Every case carries **two** scores, not one.

- **Urgency** — how bad is this, and how fast is it getting worse?
- **Confidence** — how much does the system trust its own reading of the situation?

### Why one number would be wrong

Collapse the two into a single score and you lose the cell that matters most: **high urgency with low confidence.** That combination should buy **verification, not dispatch** — go and check, do not send the cavalry. A single number cannot express "this looks very bad but we might be reading it wrong," and acting on a bad reading as if it were a certain one is how you burn out both the staff and the senior's trust.

Every case also carries **the ranked list of contributing signals**. The coordinator sees what the system is reacting to, in order of weight, and can disagree with it.

### Which signals are worth the most

**Signal value = how reliable it is × how likely it is to ever be generated at all.**

That second half is the part people forget. The highest-value signals turn out to be boring and free:

- A **drop in attendance** at the centre.
- An **unanswered check-in call**.

The lowest-value signal is a **neighbour report** — not because neighbours are unreliable, but because nobody installs an app to report a neighbour. A perfectly reliable signal that never arrives is worth nothing.

### Two rules that fall out of this

1. **A reassuring self-report can never close a case.** "I'm fine" is data, not a conclusion.
2. **You need at least one non-verbal channel.** She can say anything she likes over WhatsApp. She cannot make herself appear at the Tuesday group. That asymmetry is why the sensors and the attendance record exist at all.

---

## 2.10 How a case is routed and chased to completion

Noticing is the easy part. The system earns its place in the last two steps.

**1. Match before you ask.**
Before anything is offered to her, the system checks which organisations serve her block and which of those can actually do the job the case needs. We never offer what we cannot deliver. A promise that evaporates costs more trust than silence would have.

**2. Route only to who qualifies.**
The case goes to organisations that serve her block and can do that specific job — not to a broadcast list.

**3. Recipients acknowledge through a link.**
No account, no login. They click, they see the case, they acknowledge. Recipients are **not customers** of ours — they get a message and they click acknowledge. That is the whole relationship.

**4. Split the work.**
One case often needs more than one organisation. The system splits it rather than handing the whole thing to one party and hoping.

**5. Chase it.**
The case stays open and is followed up on timers. This is what distinguishes the system from an alert: an alert fires and is done, a case is not done until somebody has been. The mechanics are below.

**6. Confirm someone turned up.**
The case closes on confirmation that a person actually arrived — not on the referral being sent, and not on her saying she is fine.

**7. Record what happened.**
Written against the case, which then feeds back into her baseline and into ongoing support.

### The five states a referral moves through

A case is made of one or more **referrals**, and each referral moves through the same five states:

> **drafted → sent → acknowledged → in progress → resolved**

| State | What it means |
|---|---|
| **Drafted** | The system has prepared the referral. Nobody outside has seen it. |
| **Sent** | A human coordinator has released it and it has gone to the receiving organisation. |
| **Acknowledged** | The receiving organisation has clicked the link and confirmed they have it. |
| **In progress** | They are doing the work. |
| **Resolved** | The work is done. |

### The human gate

**A human coordinator releases the referral between *drafted* and *sent*.** That is the human-in-the-loop gate, and it is deliberately the only one: it costs **one click**.

This is the answer to "is this thing sending messages about seniors on its own?" No. The system drafts; a named person at the centre releases it. But a gate that takes a form to fill in is a gate that becomes a backlog, so it is one click and no more.

Acknowledgement comes back through **a link with no account and nothing to install** — because the receiving organisation is not our customer and we have no right to ask them to set anything up.

### The three timers

If a referral stops moving, the system chases it. It does not wait for the coordinator to notice.

| Timer | Condition | What happens |
|---|---|---|
| **4 hours** | No acknowledgement | **Re-ping the same contact.** Assume the message was missed, not refused. |
| **12 hours** | Still no acknowledgement | **Escalate to a supervisor** at the receiving organisation. |
| **7 days** | Stalled *in progress* | **Reassign to an alternate eligible organisation.** The need has not gone away because the first party went quiet. |

The escalation here is between *organisations*, and it is separate from the escalation ladder in §2.4, which is about contacting people around the senior. Do not confuse the two in a presentation.

### The log

**Every state transition is written to an append-only log** — entries are added, never edited or deleted.

Two things depend on this. It is what makes the coordinator's view of a case possible in the first place, and it is what lets anyone come back afterwards and reconstruct **why** something happened — which referral went where, who released it, when it was chased, who went quiet.

### When a case actually closes

**A case closes only when every referral attached to it closes.**

One case often needs several things at the same time — a visit, the utilities restored, a deep clean. If the case could close when the first or the loudest referral resolved, then **a cleaned flat with the water still off would read as resolved**. It is not. Partial completion is not completion, and the data model has to enforce that rather than leaving it to a coordinator's memory.

---

## 2.11 What we do not know, and must say so

Two honesty notes belong in this section, because they bear directly on the architecture above.

**The load-bearing assumption is unverified.** The whole case for this system rests on the idea that centres currently visit seniors **on a cycle rather than by need**. No Active Ageing Centre visit frequency or caseload ratio is published anywhere that we could find. We have not verified it. We should say so plainly whenever we present this, rather than let an audience assume we checked.

**No conversation with AIC has taken place.** Nothing in this architecture has been shown to, discussed with, or agreed by the Agency for Integrated Care.
