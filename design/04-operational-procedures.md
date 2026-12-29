# Gotong — Operational Procedures: enrolment, withdrawal, data handling, the neighbour responder

**Status: proposal, not practice.** Nothing in this file has been checked with an Active Ageing Centre, a befriender, a coordinator, a senior, or a lawyer. No part of it has been performed once. It is written so that a real centre can read it and tell us which parts are wrong, which is the only way it gets better.

**What this file is for.** Four things the project depends on and has never written down:

1. **Enrolment** — the visit the entire consent model rests on.
2. **Withdrawal** — how she leaves, and what "exactly back where she was" means in practice.
3. **Data handling** — who sees what, for how long, and what Singapore's PDPA actually requires of us.
4. **The neighbour responder** — Tier 2 of the escalation ladder names a person the project has never defined.

**Sources.** `report/FACTS.md` (26 December 2026, the single source of truth) and `memory/01-purpose-and-architecture.md`. Where this file goes beyond them it says so.

**How to read the markings.**

- Plain text = derived from a source. If you follow the reasoning back you reach FACTS.md.
- **[INVENTED]** = I made it up. No source says it. It is a proposal to be argued with.
- **[CHECK]** = needs an answer from someone outside this team — a centre, a lawyer, IMDA, a befriending programme — before anyone relies on it.
- **[GAP]** = still undecided, and I am not pretending to decide it here.

The ratio matters: **most of this file is [INVENTED].** The sources gave us one sentence about enrolment ("she was told at enrolment exactly which thresholds would cause her family to be contacted"), nothing about withdrawal, nothing about retention and nothing about the neighbour. Everything below is an attempt to make those sentences performable. Treat the markings as the honest part.

---

## Contents

- [0. The rules every procedure here obeys](#0-the-rules-every-procedure-here-obeys)
- [1. Enrolment](#1-enrolment)
- [2. Withdrawal](#2-withdrawal)
- [3. Data handling](#3-data-handling)
- [4. The neighbour responder](#4-the-neighbour-responder)
- [5. What breaks if each procedure is skipped](#5-what-breaks-if-each-procedure-is-skipped)
- [6. What most needs checking, and with whom](#6-what-most-needs-checking-and-with-whom)
- [7. Invention register](#7-invention-register)

---

## 0. The rules every procedure here obeys

These come from the architecture and they are not negotiable inside this file. Every procedure below was written to satisfy all seven at once, and where two of them pull against each other I have said so rather than quietly picked one.

| Rule | Where it binds in this file |
|---|---|
| **One yes unlocks one thing.** Not blanket consent. | Enrolment is **four separate yeses**, not one form. §1.4 |
| **Match before you ask.** Never offer what you cannot deliver. | Nothing is offered at the enrolment visit that the centre cannot actually provide. §1.6 |
| **Ask her first, but do not require her yes to act.** | The enrolment script has to say this out loud, in her words, or the consent is a lie. §1.5 |
| **A refusal is honoured at the tier that asked.** | Partial withdrawal exists as a first-class option, not an exception. §2.2 |
| **Climbing past a no needs all three:** deterioration over days, a second independent signal, a coordinator's sign-off. | She is told the three conditions at enrolment, in plain words, and they are read back to her. §1.5 |
| **A "no" puts her exactly back where she was before we existed.** | Withdrawal is designed backwards from this sentence. §2.4 |
| **Dignity is the product.** | The test applied to every step below: *would I be willing to have this done to my mother in front of her neighbours?* |

**[INVENTED] An eighth rule, proposed, because the four procedures below kept needing it:**

> **Nothing about her is said to anyone who has not been told what she agreed to.**

A family member with the app, a neighbour responder at her door, a cleaner from a routed organisation — each of them is handed a piece of her life. If they do not know what she consented to, they will overstep on our behalf and she will blame us, correctly. So every person who receives information about her also receives the boundary attached to it. This is the reason §3 and §4 are as long as they are.

---

## 1. Enrolment

### 1.1 What the sources actually say, and what they leave out

**Given:** family persuades her; she consents; she is told exactly what would cause us to contact her and when we would go past her; one twenty-minute visit, once, by whoever enrols her; her daughter installs the app; we fit the sensors; she installs nothing; then two weeks of learning her baseline with no action taken.

**Not given, and invented below:** who does the visit, what is said, in what language, how we know she understood, what she signs, what she can decline, what is recorded, where the sensors go, who fits them, and what happens if she is not able to consent.

### 1.2 Who does the visit — the proposal

**[INVENTED, and this is the single biggest design choice in the file.]**

**Two people go. Neither is from us.**

| Role | Who | Why |
|---|---|---|
| **The person who talks** | **Centre staff** — the coordinator, or a care staff member she already knows by face | She has met them. Consent given to a familiar institution is worth more than consent given to a stranger with a clipboard, and the whole senior-facing design already rests on her centre's familiarity (the WhatsApp messages come from the centre's account, not from a brand) |
| **The person who fits** | **One technically-trained installer** — a trained volunteer, a centre maintenance staff member, or at pilot scale a member of the project team | Sticking two plastic boxes to door frames is a ten-minute job requiring no electrical work. It does not need an engineer and should not need a contractor |
| **Present if she wants** | **The family member who persuaded her** | They are usually the reason the visit is happening. But see §1.3 — their presence is her choice, not theirs |

**Why not a befriender.** A befriender's relationship with her is built on *not* being the agency. Making the befriender the one who explains sensors and escalation thresholds spends a relationship that was built for something else, and spends it on paperwork. **[CHECK]** — befriending programmes will have a strong view on this and it may be the opposite of mine.

**Why not the family.** The family has an interest in the answer. They are the people who get told at Tier 2, they are the ones who wanted her enrolled, and several of them will want the reassurance more than she wants the sensors. A consent conversation run by the interested party is not a consent conversation. The family's job is to persuade her to *hear* the offer; the centre's job is to make the offer honestly. **[CHECK] — the most likely real-world failure here is that the family runs the conversation anyway, in dialect, over the staff member's head, while the staff member nods.** I do not have a procedural fix for this. It may be the hardest problem in enrolment.

### 1.3 Before the visit — the checklist

Performed by: **the coordinator.** Recorded in: **the case record, before the visit is booked.**

- [ ] She is already a client of this centre, or is being enrolled as one. *(The project does not claim discovery. Everyone in scope is already on someone's list.)*
- [ ] Her first language is identified, and the staff member attending speaks it. **Not "the centre has someone who speaks it" — the person in the room.** If nobody available speaks it, the visit does not happen yet.
- [ ] **Match has already been done.** Before the visit, the coordinator checks which organisations serve her block and what they can actually deliver — cleaning, befriending, financial aid, utilities. This is *match before you ask*, moved earlier than anyone expects. **[INVENTED]: it belongs at enrolment and not only at referral time, because the enrolment visit is itself an offer, and an offer we cannot honour costs more trust than silence.**
- [ ] It is established whether she has capacity to consent for herself. See §1.9.
- [ ] A time is agreed **with her**, not with her daughter on her behalf. **[INVENTED]**
- [ ] She is asked, in advance, **who she wants in the flat.** Including "nobody from my family." **[INVENTED]**

**What goes wrong if this is skipped.** A visit arrives in a language she half-follows, with a relative speaking for her, offering help the centre cannot deliver. She agrees to everything because disagreeing with three people in her own living room is hard. That consent is worthless and we will cite it later as though it were real.

### 1.4 The shape of the visit — four yeses, not one form

**[INVENTED, derived from "one yes unlocks one thing."]**

The visit asks four separate questions. **Each can be answered no, and three of the four can be no while she still takes part.** They are asked in this order because each one is harder than the last, and because stopping is allowed at any point.

| # | The yes | What it unlocks | Can she decline and still take part? |
|---|---|---|---|
| **1** | **Sensors in the flat** | Two door sensors and a temperature reading | **No — this one is the floor.** Without any non-verbal channel there is nothing here that the centre was not already doing. If she says no to this, the visit ends warmly and she remains an ordinary client of the centre. That is a perfectly good outcome |
| **2** | **Messages to her phone** | WhatsApp check-ins from the centre's account | **Yes.** She can have the sensors and no messages. The coordinator then sees the signals and visits or calls the old way. The system becomes a prioritiser for staff and never speaks to her at all |
| **3** | **Her family being told, at Tier 2** | Her named family circle gets the app and gets told when the Tier 2 conditions are met | **Yes.** She can be enrolled with **no family at all** in the circle. §1.7 covers what Tier 2 becomes then |
| **4** | **A neighbour being told, at Tier 2** | The nearest neighbour responder may be asked to knock | **Yes**, and separately from #3. Family yes / neighbour no is a common and entirely reasonable combination |

**Why four and not one.** A single consent form turns "I'd like someone to notice if I'm unwell" into "you may tell my son and my neighbour about my toilet door." Those are different agreements and bundling them is how consent becomes a formality. **The cost of splitting them is that enrolment is slower and the data is patchier. That cost is the point.**

**[GAP]** Whether yes #1 is genuinely the floor is arguable. A senior who wants messages but no sensors is coherent — she is choosing to be asked rather than watched. I have made #1 the floor because of the architecture's own rule that you need at least one non-verbal channel, since she can say anything but cannot make herself appear at the Tuesday group. But a "messages only" enrolment might still be worth offering as a lighter tier. **[CHECK] with a centre.**

### 1.5 The script

**Written to be said, not read.** Translation into Mandarin, Malay, Tamil and the relevant dialects is an unfinished task and a real one — these words carry legal weight and a loose translation of "we may contact your family without your agreement" is a different promise. **[CHECK] — this needs a translator and a centre's own staff, not a model.**

Square brackets are instructions to the person speaking. Everything else is said aloud.

---

**Part 1 — Why we are here. (About 2 minutes.)**

> "Auntie, you know us from the centre. We're not here to check up on you and we're not here to tell you to do anything.
>
> We have something new we're trying. It's two small boxes. One goes on your front door, one goes on your toilet door. They're about the size of a matchbox. They don't have a camera and they don't have a microphone — they cannot see you and they cannot hear you. I'll show you.
>
> [Hand her the actual sensor. Let her hold it. Open it if it opens. Let her see there is no lens.]
>
> All they do is notice when a door opens. That's it. And one of them also takes the temperature, so we know if your flat gets too hot.
>
> Nothing for you to install. Nothing to charge. Nothing to learn. You won't have to press anything, ever."

**Part 2 — What it is actually for. Do not soften this.**

> "Here's the honest reason. The centre has a lot of people to look after. When somebody stops coming for a few weeks, sometimes we don't notice fast enough. Not because we don't care — because there are a lot of you and only a few of us.
>
> These boxes help us notice. If your front door hasn't opened for a few days and that isn't normal for you, we'll know to check.
>
> We are not watching you. We are trying not to lose track of you."

**Part 3 — What will actually happen. This is the load-bearing part of the whole project.**

> "I want to tell you exactly what will happen, so nothing is a surprise later.
>
> **First — for the first two weeks, nothing happens at all.** We just learn what normal looks like for you. Some people go out every day. Some people go out twice a week. Neither is wrong. We learn yours.
>
> **Then, if something changes, we message you.** On WhatsApp, from the centre. It will be a computer sending it — not a person typing. It will say so. It'll ask something simple like 'Auntie, we haven't seen you at the centre in a while, are you alright?'
>
> **If you say you're fine, that's the end of it.** We won't ask again for at least two days, and we'll never send you more than three messages in ten days. If you tell us to stop, we stop, and we'll ask *less*, not more.
>
> **If you don't reply, nothing happens from that alone.** A dead battery and a real problem look exactly the same to us. We will never send anyone to your door just because you didn't answer a message."

**Part 4 — The hard sentence. Say it. Do not skip it, do not soften it, and do not let the family answer for her.**

> "Now the part I have to be straight with you about.
>
> **There is a situation where we would contact someone else even if you told us not to.**
>
> I'm not going to pretend otherwise. But it takes three things at once, and all three have to be true:
>
> **One** — things have been getting worse for several days. Not one odd day. A pattern.
> **Two** — two different things are telling us so. Not just the door. The door *and* something else, like you stopping coming to the centre.
> **Three** — a person at the centre, by name, looks at it and agrees. [Name them. "That would be me."] Not the computer. Me.
>
> **All three. Not one of them. All three.**
>
> If that happens, this is who we would contact: [name them, one at a time, from the circle she has just agreed to]. And this is what we would ask them to do: go and knock, and see that you're alright. Nothing else.
>
> Does that sound fair to you? And — is there anyone on that list you'd rather we didn't call?"

[**Stop. Let her answer. If she names someone to remove, remove them, now, in front of her. Do not write it down to do later.**]

**Part 5 — What you get out of it, and what we can actually do.**

> "And it isn't only about problems. If it turns out your knee is why you stopped coming, we can get you to someone about the knee. If the flat needs cleaning, there's [name the actual organisation, which has already been checked as serving her block] — they do it, free, and they're used to it, and they've seen worse.
>
> But I'm only telling you about things we can actually do. I'm not going to promise you something and then come back and say sorry, no."

**Part 6 — The four questions. Asked separately. Written down one at a time.**

> "So, four things, and you can say no to any of them.
>
> **One. Can we put the two boxes up?**
> **Two. Is it alright if we message you on WhatsApp sometimes?**
> **Three. If those three things I said all happen at once, may we tell [named family]?**
> **Four. And separately — may we ask your neighbour [name] to knock on your door?** That's a different question. You can say yes to your daughter and no to your neighbour. A lot of people do."

**Part 7 — The check. [INVENTED, and the step most likely to be cut for time. Do not cut it.]**

> "Last thing, and it's for me, not for you. I'm bad at explaining. Can you tell me in your own words what you think is going to happen? Just so I know I said it right."

[**Listen. If what she says back is materially wrong — if she thinks there is a camera, if she thinks it is an alarm button, if she thinks it goes to the police, if she thinks her son sees it all the time — say the relevant part again, differently, and ask again. Up to twice. If after three tries she still cannot say back the three-condition rule in any form, do not enrol her today.** Note it, leave, and raise it with the coordinator: either she needs more time, or the capacity question in §1.9 applies, or we explained it badly and should come back with someone else.]

**Part 8 — What she keeps.**

> "I'll leave you this card. It has the centre's number, my name, and one line: *if you ever want these taken out, call and say so, and someone comes and takes them out.* No reason needed. Nobody will argue with you about it."

---

**[INVENTED] The card.** One side of A5, large print, her language, with the three sentences that matter: what the boxes do, who gets told and when, and how to make it stop. The card is not paperwork — it is the thing she can show a suspicious relative, or read again at 3am when she has forgotten what she agreed to.

### 1.6 Why the script is shaped this way

Four choices in it are deliberate and each has a reason worth preserving.

**It leads with the camera.** Not because anyone asked, but because it is the first thing she will think and the last thing she will say out loud. Answering an unasked question is how you get past it. Handing her the physical object does more than any sentence.

**It gives the real reason — staff capacity — rather than a flattering one.** "There are a lot of you and only a few of us" is true, is not patronising, and does not position her as a problem. The alternative framing — "we want to keep you safe" — makes her the object of concern, which is the exact feeling that drives the shame spiral the project exists to interrupt. **She is not being rescued. The centre is admitting a limitation.** That is a conversation between two adults.

**It states the climb-past-a-no rule in Part 4, early, and in the hardest available words.** It would be far easier to leave that to a form. But the entire consent model is the sentence *"she was told at enrolment exactly which thresholds would cause her family to be contacted,"* and that sentence is either performed in this part of this visit or it is not true anywhere. **[INVENTED] The design rule that follows: if a staff member cannot say Part 4 out loud without flinching, the escalation rule is too aggressive and should be changed — not the script.** The script is the test.

**It asks her to explain it back.** Signatures prove a form was signed. Teach-back is the only cheap way to find out whether the thing we are relying on — her understanding — actually exists. It also surfaces the most common misunderstanding, which I would guess is *"so if I fall, this will call the ambulance."* **It will not, and she must not leave this visit believing it does.** Node C is presence and stillness, not fall detection, and the standard install does not even include Node C. **[INVENTED] Proposed addition to Part 3, if a centre agrees it is needed:** *"One thing this will not do. If you fall down, this does not call anybody. It is not that kind of thing. If you fall, you still need to be able to reach the phone."* Honest, and it will cost us some enrolments. Say it anyway.

### 1.7 Where the sensors go, and who fits them

Performed by: **the installer, after the yeses, never before.**

| Node | Where | Fitting | Notes |
|---|---|---|---|
| **Node A** | Front door, inside, top corner of the door frame, with the magnet on the door leaf | Adhesive pad. **[INVENTED]** No drilling, no screws into HDB fabric, no electrical work | High enough not to be kicked, low enough that she could reach it with a stool if she wanted to. **She is told she may take it off herself at any time and that nobody will be annoyed** |
| **Node A, temp/humidity** | Same box | — | **[INVENTED] Mount it away from a window, a kitchen wall and direct sun.** FACTS notes that mounting position and self-heating shift the reading by 1–3°C, which swamps the sensor's own accuracy. Where the installer puts it matters more than which sensor we bought |
| **Node B** | Toilet door frame, same arrangement | Adhesive pad | |
| **Node C** | **Not fitted at enrolment. Ever.** | Mains | Offered only where a concern is already established, which by definition is not day one. Fitting it at enrolment would mean a separate, later, fifth yes — a mains-powered radar in her bedroom is not covered by anything she agreed to in Part 6 |
| **Gateway** | Block common area | Not her flat, not her consent | **[GAP]** The gateway is undesigned and permission to site it in an HDB common area is unsolved. This is a blocker for the whole architecture, not just for enrolment |

**[INVENTED] Three things the installer does before leaving:**

1. **Open and close both doors with her watching**, and show her — on the staff member's phone — the two events appearing. *"That's all it sends. That's the whole thing."* Making the data visible once, in front of her, is worth more than a page of assurance.
2. **Photograph both installed nodes** — the device and frame only, nothing else in the flat. For maintenance, for proving on withdrawal that both were removed, and for nothing else. See §3 on photographs; this is the project's most dangerous data category and it needs its own rules.
3. **Write down what is not normal in this flat**, because the baseline algorithm will not know it: she has a second lock she never uses, the toilet door is always left open, the front door is propped in the afternoon. **Baselines learn patterns; they do not learn reasons.**

### 1.8 What is recorded at enrolment

Written to the append-only log, timestamped, with the staff member named. **[INVENTED] — no source specifies any of this.**

| Recorded | Not recorded |
|---|---|
| Date, time, who attended, who else was present in the flat | Audio or video of the conversation. **[INVENTED] No recordings. It changes what she will say in her own living room** |
| The language the conversation was conducted in | |
| Each of the four yeses, separately, with its answer | A single "consented: yes" field. **It must be impossible to record blanket consent, because then it will be recorded** |
| Anyone she asked to be excluded from the circle, and that it was done | |
| That the teach-back was done, and in one line, what she said back | A verbatim transcript of her answer |
| Any help offered, and whether she took it | Anything offered that we could not deliver — because none should have been |
| Sensor positions, serial numbers, install photographs | Any photograph showing the condition of the flat |
| **[INVENTED] That the card was left with her** | |
| **[INVENTED] A free-text note: anything she said that we should know and the sensors cannot tell us** | |

**Her copy.** **[INVENTED]** She gets the card. **[CHECK]** Whether she should also get a written record of the four answers, in her language, large print — I think yes, PDPA's notification duty effectively requires something like it, and a relative arriving three months later to argue about what she agreed to is a predictable event. But it is paper in a flat that may already be full of paper, and the card may be the more useful artefact. A centre will know.

### 1.9 When she cannot consent for herself

**[INVENTED in its entirety, [CHECK] urgently, and the part of this file I am least confident about.]** Singapore has a Mental Capacity Act, Lasting Power of Attorney and deputyship regime, and I have not verified how any of it applies here. **This section is a placeholder shaped like an answer and must not be used as one.**

The shape I would propose:

- **Capacity is assumed** unless there is a specific reason to doubt it. Being old, being frail, living in a dirty flat and declining help are **not** reasons to doubt it. The shame spiral is a rational response to her situation, not evidence of incapacity, and treating it as such is the oldest insult in this sector.
- **If there is a reason to doubt it**, enrolment does not proceed on a family member's say-so. It goes back to the coordinator, who establishes whether a donee or deputy exists.
- **Where someone consents on her behalf, she is still told**, in the same words, and **she can still refuse the sensors on the door of her own home.** A proxy consent is authority to agree on paper; it is not permission to overrule the person in front of you. **[INVENTED] Proposed rule: a proxy may consent for her, but a proxy may not consent *over* her. If she says no at the door, the install does not happen, whatever the paperwork says.**
- **A person with a financial interest in her flat should not be the sole route to consent.** **[CHECK]** — this is a real pattern in elder care and the sector will know its shape far better than I do.

---

## 2. Withdrawal

### 2.1 The promise being made operational

> **A "no" puts her exactly back where she was before we existed.**

The sources state this as a test the project holds itself to, and then do not say how it is passed. Below is an attempt. **[INVENTED] throughout — no source addresses withdrawal at all.**

The uncomfortable part first: **the promise is not fully keepable, and we should stop saying it as though it were.** What we can actually deliver is:

- Everything we installed, removed.
- Everything we collected, gone or anonymised, on a stated clock.
- Every channel we opened, closed.
- **The centre knowing exactly what the centre knew before.**

What we cannot undo: **her family now knows she was enrolled, and knows roughly why.** Her neighbour, if one was recruited, knows they were asked. **You cannot un-tell people.** **[INVENTED] Proposed honesty fix: say so at enrolment, in Part 4, rather than discovering it at withdrawal.** One sentence — *"and if you stop this later, I can take the boxes out and delete everything, but I can't make your daughter forget we asked her."* That sentence costs an enrolment or two. The alternative is a promise that breaks exactly when she is least able to absorb it.

### 2.2 The four ways out

Honouring *a refusal is honoured at the tier that asked* means withdrawal is not one door. **Four doors.** **[INVENTED]**

| | What she says | What happens | What keeps running |
|---|---|---|---|
| **1. Stop messaging me** | "Don't send me these messages" | Tier 1 contact ends. **Permanently, not for a fortnight.** | Sensors, the coordinator's view, Tier 2 and 3 if their conditions are met |
| **2. Don't tell [person]** | "Don't call my son about this" | That person leaves the Tier 2 circle **immediately**, and is told nothing further. If the circle is now empty, see §2.3 | Everything else |
| **3. Pause** | "Not now. Maybe later. I've got my sister staying." | **[INVENTED]** Sensors stay on the wall, **reporting stops**, no scoring, no contact, no case. Resumes only if **she** says so. **A pause does not expire on its own and never auto-resumes** | Nothing of ours |
| **4. Out** | "Take them out. I don't want this." | Full withdrawal. §2.4 | Nothing of ours. The centre's own relationship with her continues exactly as before |

**Why pause exists.** An all-or-nothing exit makes "I need a break" indistinguishable from "I'm done", so people who want a break say nothing and simply stop answering — which looks, to this system, exactly like deterioration. **A missing pause option manufactures false alarms.** Giving her a way to say "not now" that does not cost her the enrolment is in everyone's interest, hers most of all.

**Why pause never auto-resumes.** Because an auto-resume is the system deciding her boundary expired. **[INVENTED] Proposed single exception, and I am genuinely unsure:** after 90 days paused, the centre may ask **once** whether she wants to resume or withdraw. That is one contact in three months, well inside the budget, and the alternative is a flat sitting paused for two years with nobody willing to ask. **[CHECK]** — a centre should rule on this, because it is precisely the kind of well-meant nudge that turns into nagging.

### 2.3 Who she can tell, and how fast it moves

**[INVENTED]**

**She can withdraw by saying so to anybody connected to this.** The coordinator, any centre staff member, the befriender, the installer, by replying "stop" to a WhatsApp message, or by telling the neighbour responder at her door. **A withdrawal route that requires her to find the right person is not a withdrawal route.** Any staff member who hears it is obliged to act on it, not to refer it.

**No reason is required and none is asked for.** Not "may I ask why?" — that question, however kindly meant, asks her to justify a decision that needs no justification, and it is where dignity is most often lost in practice. **[INVENTED] If she volunteers a reason, record it, because a refusal usually contains the need — but never ask for it.**

**The clock. [INVENTED]**

| Within | What has happened |
|---|---|
| **Immediately, on hearing it** | Messages to her stop. No further Tier 1 contact, ever, unless she re-enrols |
| **Same day** | Her record is flagged withdrawn. Scoring stops. No new case can be opened from her signals. Any draft referral not yet released is discarded |
| **24 hours** | Her family's app access is revoked. The neighbour responder is told the arrangement has ended — **and told nothing about why** |
| **7 days** | Sensors physically removed. §2.5 |
| **30 days** | Deletion and anonymisation complete. §3.5 |

**[INVENTED] Within the 7 days before removal, the nodes stop reporting the moment she says the word — not when someone arrives to unstick them.** Removal is a courtesy to her wall. The data stops at the sentence.

### 2.4 What happens to an open case

The hardest question in withdrawal, because this is where the project's own rules collide.

**If a case is open when she withdraws:**

1. **Anything not yet sent is discarded.** A referral in *drafted* has been seen by nobody outside. It is dropped. **[INVENTED]**
2. **Anything she consented to and still wants, continues.** If she agreed to a cleaner and the cleaner is coming Tuesday, withdrawing from Gotong does not cancel her cleaner. **That yes was hers and it was about cleaning, not about us.** One yes unlocks one thing, and it unlocks it independently of the system that carried the question. **[INVENTED]**
3. **Anything already sent that she now does not want is withdrawn with her**, and the receiving organisation is told the referral is withdrawn **and nothing more.** No explanation, no reason, no clinical detail. **[INVENTED]**
4. **[INVENTED, and the genuinely difficult one] If a case was open at Tier 3 because the climb-past-a-no gate had been passed** — that is, a named coordinator had already decided her situation warranted contact over her refusal — **withdrawal from Gotong does not retract that decision.** It cannot. The coordinator already knows what they know, and a professional's duty of care to a client of their own centre does not run through our software. What withdrawal does is: **we stop, our channels close, our data goes, and the matter is left where it always actually sat — between a centre and its client.**

That is uncomfortable and it should be written down in exactly those words rather than smoothed over, because it is the one place where "exactly back where she was" has a visible seam. **The honest version:** we remove *our* contribution completely. We cannot remove the knowledge of a professional who was always going to have it. **Our data goes with her; the coordinator's own judgement does not.** **[CHECK] — this is the single most important paragraph in this file to put in front of a real centre, because it touches their duty of care and they are bound by things we are not.**

### 2.5 Removing the sensors

Performed by: **the installer, within 7 days.** **[INVENTED]**

- [ ] Both nodes and both magnets physically removed. **Count them — four items.**
- [ ] Adhesive residue cleaned off the frame. **[INVENTED] Small, and the thing she will actually look at after we leave.** Leaving a grey smear on her door frame is a visible mark that she was once a case.
- [ ] Removal photographed — frame only — and matched against the install photograph. Then **both photographs are deleted at the 30-day mark** along with everything else.
- [ ] She is told, in one line, what has been deleted and what date the rest goes.
- [ ] **[INVENTED] She is told she is still welcome at the centre.** Said out loud, because the thing she will be most afraid of in this moment is that refusing has cost her something. It has not. If it has, the project has failed at the only thing it claims to care about.
- [ ] **No exit interview. No feedback form. No "is there anything we could have done differently."** She is not a churned user.

### 2.6 What goes wrong if withdrawal is not designed

The system becomes something you cannot leave, which means enrolment stops being consent. Everything in §1 depends on §2 being real and easy: the reason she can say yes to a stranger's boxes on her door is that she believes she can make them go away. **The first senior who has to ask three times to be let out will tell the entire Tuesday group, and she will be right to.**

---

## 3. Data handling

### 3.1 PDPA in plain terms

Singapore's **Personal Data Protection Act** applies to this project. Rather than cite it decoratively, here is what it actually requires of us, in the plainest words I can manage. **[CHECK] — I am not a lawyer and this needs one. Points 8 and 9 especially.**

1. **Tell her what you are collecting and why, before you collect it.** Not in a document she could request — actually tell her. This is what §1.5 Part 3 is for. The script *is* the notification obligation being met.
2. **Get her consent, and only for the purposes you told her.** Separate consents for separate purposes is not a courtesy here; it maps directly onto what the law asks.
3. **Do not use it for anything else later.** Her door data was collected to notice decline. Using it to evaluate staff, to pitch an investor, to train a model, or to show a judge at a hackathon is a different purpose and needs a different basis. **[INVENTED] Hard rule: no real senior's data ever appears in a demo, a deck or a screenshot. The organisations are real; the people in any demo are synthetic.**
4. **She can ask what you hold about her, and have it corrected.** For a population that will not fill in a form, "she may submit an access request" is a theoretical right. **[INVENTED] The practical version: any staff member can show her everything held about her, on a phone, at her kitchen table, within a week of her asking in any words at all.**
5. **Keep it accurate**, since decisions are being made from it. A sensor whose magnet has fallen off is producing inaccurate personal data, not just a technical fault.
6. **Protect it.** Reasonable security. The minimum is: encrypted in transit and at rest, access tied to named individuals, every access logged.
7. **Do not keep it once the purpose is done.** PDPA requires you to stop retaining personal data when it no longer serves the purpose it was collected for or a legal requirement. **This is the obligation that forces §3.5 to exist, and it is the one most often ignored by projects that chose an append-only log.**
8. **Appoint a data protection officer.** Mandatory. For a pilot that means a named person at the operator, not a role on a slide. **[GAP]** Not assigned.
9. **Tell people, and the Commission, about a significant breach.** There is a notification regime with a deadline. **[CHECK] the current thresholds and timeframe before writing them anywhere.** I am not going to state numbers I have not verified today.
10. **Sending data outside Singapore brings extra conditions.** Relevant the moment anything runs on a cloud region elsewhere — and this is a hackathon built on a cloud platform, so it is relevant now. **[CHECK]**

**[CHECK] The one that may change everything:** PDPA treats **public agencies** differently from private and non-profit organisations. AIC is a public body; Active Ageing Centres are largely run by voluntary welfare organisations. **Which rules bind which party here is not something I can answer, and it determines who is legally responsible for her data.**

**[CHECK] And the one that matters for the escalation ladder:** PDPA contains exceptions permitting disclosure without consent in emergencies threatening life, health or safety, and where it is clearly in the individual's interest and consent cannot be obtained in time. **The climb-past-a-no gate looks like it should sit inside one of those exceptions, and if it does, the three-condition gate is us holding ourselves to a standard stricter than the law requires.** That would be a good thing and a good line. **I have not verified it, so do not use it until someone has.**

### 3.2 Who sees what

"The family sees whether someone is checking on her, not her messages" has been promised and never specified. Specified here. **[INVENTED] throughout, except where it restates a source.**

| | **She** | **Coordinator** | **Befriender / centre staff** | **Family (app)** | **Routed organisation** | **Our team** |
|---|---|---|---|---|---|---|
| Raw door events, timestamped | On request | **Yes** | No | **No** | No | **No** |
| Temperature / humidity | On request | Yes | No | Threshold breaches only | No | No |
| Whether today is normal for her | On request | Yes | Yes | **Yes — a status, not a graph** | No | No |
| Her WhatsApp replies | They are hers | **Yes** | **No, unless escalated to them** | **Never** | Never | **No** |
| The fact that a check-in was sent and answered | Yes | Yes | Yes | **Yes — that it happened, not what was said** | No | No |
| Urgency and confidence scores | No | **Yes, with the ranked signals** | No | **No** | No | No |
| Case exists / case state | Yes | Yes | Yes | **Yes** | Their own referral only | No |
| Her name, address, phone | — | Yes | Yes | They have it already | **Yes — they are going to her flat** | **No** |
| What she disclosed in a refusal | Hers | **Yes** | If relevant to their visit | **No** | **Only the part they need to do their job** | No |
| The append-only log | On request | **Yes, her entries** | No | No | No | Audit access only, §3.4 |
| Install photographs | Yes | Yes | No | **No** | No | No |

**The family view, stated exactly. [INVENTED]**

The app shows the family **four things and nothing else**:

1. **A status.** *"Normal for her" / "Something's changed — the centre is looking at it" / "The centre is in contact" / "Paused at her request."*
2. **When someone from the centre last had contact with her**, and whether she responded. **Not what either of them said.**
3. **Whether a case is open, and what kind of help is involved** — a cleaner, a befriender, a clinic. Not the reasoning behind it.
4. **What they themselves agreed to**, and the fact that she can remove them from the circle at any time, without telling them.

The app does **not** show: her door openings, a chart of her week, her location, her replies, her scores, photographs, or anything resembling a feed. **There is no "activity" screen. [INVENTED] Specifically: no graph of her front door, in any form, ever.** A graph of a person's front door is surveillance with a nicer typeface, and it is the single most likely feature to be added by someone trying to make the app feel useful. It is also what will cost her the dignity the design claims to protect, because her daughter will read it and then phone her about it.

**Why the family gets so little.** Her family's legitimate interest is *reassurance that she is not alone and unnoticed.* That interest is fully served by "someone is checking on her." Everything beyond it serves a different interest — the family's desire to monitor — which she never consented to and which the architecture explicitly does not offer. **The family is a Tier 2 recipient, not a user of her data.** **[INVENTED] The design test for any proposed family feature: does this tell them someone is looking after her, or does it let them look at her? Only the first ships.**

**The routed organisation.** Gets the minimum needed to do the job, through a link with no account. A cleaning charity needs her address, her language, when she agreed to be visited, and that access may be difficult. **It does not need her sensor history, her scores, or why the centre became concerned.** **[INVENTED] Proposed rule: every outbound referral is drafted with the smallest set of facts that lets the recipient turn up and do the thing, and the coordinator's one click is also the moment they can see and cut what was included.**

**Our own team.** Should see **no identifiable senior data at all.** Aggregate counts, system health, and error rates — yes. Names, addresses, messages, door patterns — no. **[INVENTED]** At pilot scale with students fitting the sensors this is going to be violated by the installer, who is standing in her living room. **[GAP] Not solved.** The partial answer: the installer sees her flat and must not record what they saw, and the install photograph rule in §1.7 exists for exactly this reason.

### 3.3 Retention

**[INVENTED entirely. No source says anything about retention.** This is the section most likely to be wrong and most consequential if it is.]

| What | Kept live | Then | Why |
|---|---|---|---|
| **Raw sensor events** (each door opening, each reading) | **90 days** | **Deleted.** The derived daily summary survives | Nobody needs to know she opened the toilet door at 4.20am eleven months ago. The baseline needs patterns, not timestamps |
| **Daily summaries** (times out, hours of activity, whether normal) | **2 years** | **Anonymised** — detached from her, kept as a numbered pattern | Long-term baselines and seasonal variation are the actual point of continuous observation |
| **Her WhatsApp messages and replies** | **12 months** | **Deleted in full** | These are her own words. They are the most personal thing in the system and the least useful to keep |
| **Case records and referrals** | **6 years after close** | **[CHECK] — probably governed by the operator's own care-records policy, which overrides anything we invent** | A care record, likely subject to retention rules we do not set |
| **Install and removal photographs** | **Until removal + 30 days** | **Deleted** | Their only purpose is proving what was fitted and that it came out |
| **The append-only log** | **See §3.4** | | |
| **Anything at all, after withdrawal** | **30 days** | **Deleted or anonymised per the rows above, whichever is stricter** | §2.3 |

**Delete vs anonymise, stated plainly.** *Deleted* means gone and unrecoverable. *Anonymised* means detached from her so thoroughly that nobody — including us — can get back to her from it. **[INVENTED] The honest caveat: a year of one person's door-opening times is close to unique, and "anonymised" time-series data of a single household can often be re-identified by anyone who knows her address.** So anonymisation here must mean **aggregated into statistics across many households, not relabelled with a number.** If we cannot do that properly, the row says delete.

### 3.4 The append-only log problem

The architecture requires a log where **entries are added, never edited or deleted**, because the coordinator's view is a projection of it and because proving the climb-past-a-no gate was properly passed depends on it.

**PDPA requires that personal data stop being retained when its purpose ends.**

**These two requirements are in direct conflict and no source notices.** Naming it:

**[INVENTED] Proposed resolution — split the log in two.**

- **The decision log.** *What happened, when, who released it, which conditions were met.* Append-only, never edited, retained long-term. It names staff, cites signal **types** and records sign-offs. **It does not contain her sensor readings or her words.**
- **The content store.** Her messages, her readings, her photographs. **Referenced from the log by identifier, deleted on the schedule in §3.3.** When content is deleted the log entry survives as *"check-in sent, replied, content deleted on [date] per retention policy."*

So the accountability trail survives — you can still prove a named human signed off, on a stated date, on two independent signal types — while the intimate content does not outlive its purpose. **The log remembers that a decision was made and why it was justified. It does not remember what she said.**

**[CHECK]** Whether this satisfies PDPA, and whether it satisfies an auditor asking "on what exact evidence did you override her refusal," are two different questions and I am confident about neither. **[GAP]** The honest position is that this is the best resolution I can see and it has not been tested against either requirement.

### 3.5 Access, in practice

**[INVENTED]**

- Every view of her record is itself logged: who, when, which part. **Including the coordinator's.**
- Access is tied to **named individuals**, never to shared logins. A shared centre login makes the access log worthless and will be the first thing a busy centre sets up.
- **[INVENTED] Proposed quarterly habit:** the coordinator reviews who has access to the seniors on their books and removes anyone who has left, changed role, or no longer needs it. Access rot is how a small careful system becomes a leaky one, and it happens by inertia rather than by decision.
- **[INVENTED] One rule with teeth:** a staff member may look at any senior they are responsible for, and the log will show it. A staff member who looks at a senior they are *not* responsible for gets a flag to the data protection officer. Not a block — there are legitimate reasons, including covering for a colleague. **A visible flag, and a one-line reason requested.**

---

## 4. The neighbour responder

### 4.1 The problem with the phrase

Tier 2 of the escalation ladder contacts *"family and nearest neighbour."* **Nothing in any source says who the neighbour is.** The architecture file lists this as a named gap and notes it is the only rung involving someone outside both her family and the professional system.

It also carries a constraint already established and worth stating before anything else: **on a corridor of elderly residents, the responder is likely elderly too.** They can knock and observe. **They cannot lift anyone.** Any design that quietly assumes otherwise is designing for a neighbour who does not live there.

**Everything in §4 is [INVENTED].**

### 4.2 What the role is, and what it is not

> **A neighbour responder knocks on a door and tells us whether anyone answered.**

That is the whole role. Deliberately, almost insultingly small — and small is what makes it possible to recruit, honest to explain, and safe to perform.

| They are asked to | They are **never** asked to |
|---|---|
| Knock, and wait | Enter the flat |
| Say who they are and that the centre asked them to check | Lift, move, carry or physically assist her |
| Notice whether she answered, and roughly how she seemed | Assess her, diagnose her, or judge the state of the flat |
| Tell us: **answered / didn't answer / something's wrong** | Give first aid, or make a medical decision |
| Call 995 if there is an obvious emergency, as any person would | Act as a volunteer, a carer, a befriender or a responder on a rota |
| Say no, any time, to any individual request | Keep watch, keep records, or report on her generally |

**[INVENTED] The three outcomes of a knock.** The responder is given three buttons or three words, and nothing more complicated, because a form is a reason not to do it:

1. **"She answered and seemed alright."** → Case drops back. Verification achieved — which is exactly what *high urgency with low confidence buys verification, not dispatch* means in practice. **The neighbour responder IS the verification mechanism.** That is their place in the architecture.
2. **"No answer."** → **This escalates nothing on its own**, by the same rule as an unanswered message: a woman out visiting her sister and a woman on the floor look identical from outside a closed door. It raises confidence that something needs a professional, and it goes to the coordinator.
3. **"Something's wrong."** → Straight to a named human at the centre, skipping every tier and every timer. Same treatment as a serious disclosure.

**[INVENTED] A fourth, which I think matters most and is easiest to forget:** *"I knocked and she told me to go away."* That is **her refusing at Tier 2**, and it must be recorded as a refusal — honoured at the tier that asked — not as a failed check. The neighbour is not owed an explanation and must be told, in advance, that this is a legitimate and expected outcome and not their failure.

### 4.3 Who they are and how they are found

**Not recruited from a corridor by us.** We have no standing to knock on strangers' doors asking them to watch their neighbour, and attempting it would be the fastest way to make the whole project look like what it is trying not to be.

**[INVENTED] Three routes, in order of preference:**

1. **She names them.** The best source by far. At enrolment, Part 6 question four: *"may we ask your neighbour to knock?"* — and the obvious follow-up, *"who would you be alright with?"* **A neighbour she chose is a neighbour she will open the door to.** A neighbour we chose is a stranger with a mandate.
2. **The centre already knows them.** Many centres have volunteers, befrienders and active members living in the same blocks as the seniors on their books. That person already has a relationship with the centre and often with her.
3. **Grassroots and RC networks.** Existing structures with existing people. **[CHECK]** — FACTS notes that whether senior welfare sits with the town council or with the RC/PA side has not been researched, so this route is unverified.

**[INVENTED] Hard rule: no block has a responder unless both she and the responder agreed, separately.** There is no default neighbour, no automatic assignment by proximity, and no "nearest enrolled resident" fallback. **If nobody agreed, Tier 2 is family only. If there is no family either, Tier 2 is centre staff.** §4.7.

### 4.4 Vetting

**[INVENTED, and [CHECK] against whatever the operator's existing volunteer policy already says — it will exist, and it will be better informed than this.]**

Proportionate to the role, which is knocking on a door and reporting three words:

- [ ] **She agreed to this specific person, by name.** The first and most important check, and the only one that cannot be waived.
- [ ] **They live close enough to knock without it being a favour** — same floor or same stack. A responder two blocks away will not go at 9pm and should not be asked to.
- [ ] **Identity confirmed** and recorded by the centre.
- [ ] **Whatever volunteer screening the operator already applies** to people who have contact with seniors. We do not invent a parallel regime.
- [ ] **A conversation, not a form.** Someone from the centre sits with them for fifteen minutes and explains the role and its limits. The point is less to screen them than to make sure they do not think they are being made responsible for her life.
- [ ] **[INVENTED] One explicit exclusion:** nobody with a financial or property relationship to her — a landlord, a creditor, a subtenant. The conflict is obvious and the sector will have seen it.

**[GAP]** What happens when a responder turns out to be unsuitable after the fact is not designed. It needs to be, because it will happen, and because removing someone is socially costly on a corridor where everyone knows everyone. **The one certainty: she can remove them at any time, without reason, and without them being told it was her.**

### 4.5 What they consent to, and what they are told about her

**They get their own four-part consent, mirroring hers.** **[INVENTED]** They are not a feature of the system; they are a person agreeing to something.

> "We'd like to ask you something small, and you can say no, and that's genuinely fine.
>
> Auntie [name] has agreed to something with the centre. Sometimes we might worry that we haven't heard from her. If that happens, **would you be willing to knock on her door and tell us whether she answered?**
>
> That's all. **You don't go in. You don't help her up. You don't check on her.** You knock, and you tell us one of three things: she answered and seemed fine, nobody answered, or something looks wrong.
>
> If something looks really wrong, you call 995, the same as you would for anyone. **You are not her carer and you are not responsible for her.** If something happens to her and you didn't knock, that is **not your fault.** It is ours.
>
> You can say no to any particular time we ask. You don't have to give a reason. You can stop altogether whenever you want.
>
> And one more thing: **she chose you.** She told us your name."

**What they are told about her: [INVENTED] as little as possible, and it is a short list.**

| Told | Not told |
|---|---|
| Her name and her unit | Why the centre is concerned |
| That the centre asked, and the centre's number | Any sensor data, ever |
| **What she agreed to** — including that she may refuse and that refusing is fine | Her medical situation, her finances, her family situation |
| That she chose them | Anything about the condition of her flat |
| That they may stop at any time | Her scores, her case, her history |

**Why they are told nothing about the reason.** Two reasons, and both are load-bearing. First, she consented to *being knocked on*, not to *her neighbour knowing why.* Second, and more practically: **a neighbour who knows why will behave differently at the door, and she will be able to tell.** The knock has to be a knock. The moment it becomes a wellness check performed by someone who has been briefed on her decline, the shame spiral the project exists to interrupt has been handed a new accelerant — and it is now coming from the corridor she has to walk down every day.

**[INVENTED] What they say at the door** — offered to them, not scripted at them:

> "Auntie, it's [name] from [unit]. The centre asked me to pop by, they haven't heard from you. Everything alright?"

**Not** *"are you feeling unwell?"* **Not** *"I've been asked to check on you."* The first makes her a patient; the second makes her a case. *"They haven't heard from you"* is true, is about us and not about her, and gives her a reason to open the door that costs her nothing.

### 4.6 Designing around a responder who cannot lift anyone

The honest consequences, stated rather than worked around:

- **The role stops at the door.** Information, not intervention. They are a **verification channel** — a cheap, fast, human way to turn high urgency with low confidence into either reassurance or a professional dispatch.
- **No lifting, no entry, no assistance.** Said at recruitment, in the script, and said again the first time they are asked to knock. **[INVENTED]**
- **They never have a key and never have an entry route.** Not an oversight — a boundary. **[INVENTED]**
- **The emergency path does not run through them.** If there is reason to believe someone is on the floor, the answer is 995 and the centre, not a seventy-eight-year-old neighbour and a shoulder against a door. **[INVENTED] Proposed rule: the system never asks a responder to knock on a case where the suspicion is a fall or a collapse.** Those go to the coordinator and to emergency services directly. **Asking a frail neighbour to be first on scene at a medical emergency is putting two people in danger to save a phone call.**
- **Daytime by default.** **[INVENTED]** Standard requests go out in daylight hours. A knock at 11pm frightens everyone involved and tells you nothing a morning knock would not.

### 4.7 When there is no responder

**[INVENTED] The fallback chain, and it must exist, because the most isolated senior is the least likely to have a willing neighbour — which is precisely the person this project is for.**

1. **She named one, and they agreed** → Tier 2 includes a knock.
2. **No neighbour, but family consented** → Tier 2 is family only.
3. **Neither** → **Tier 2 is a named centre staff member.** Not a volunteer, not a stranger: the person she already knows. Slower, more expensive in staff time, and the only honest answer.
4. **Never** → **A neighbour nobody agreed to.** There is no automatic assignment and no proximity fallback.

**Option 3 is the one that costs the operator money, and it is the one that will quietly be skipped under caseload pressure.** Flagging it now: **if Tier 2 has no willing human in it, the tier is empty, and the case waits for the coordinator at Tier 1 rather than being escalated to nobody.**

### 4.8 Looking after the responder

**[INVENTED] Nothing in any source considers this, and it is the part most likely to decide whether the role survives contact with reality.**

- **After any knock that found something wrong, somebody from the centre calls them.** Within the day. They have just had a frightening experience in a corridor they live on, and we asked them to be there.
- **They are told the outcome** — not the details, just that she is being looked after and that knocking was the right thing to do. **A responder who never hears what happened stops responding.**
- **They are never told they were too late.** If she had deteriorated badly, that is a failure of the system that asked a neighbour to be its eyes, not a failure of the neighbour who knocked.
- **They are thanked properly and specifically**, not with a form letter. **[CHECK] — centres will know exactly how to do this and we should copy them rather than invent it.**
- **[INVENTED] A cap: no more than one request a fortnight per responder, with a hard stop at three refusals in a row, at which point the centre has a conversation rather than another request.** The contact budget protects her from the system; **the responder needs one too**, and for the same reason. A nuisance gets ignored, and an ignored responder is worse than no responder because the system thinks it has one.

---

## 5. What breaks if each procedure is skipped

For a reader deciding what to cut under hackathon time pressure. The answer to each is the same shape: **the project's honesty claims stop being true, and the honesty claims are the project.**

| Skipped | What breaks |
|---|---|
| **The enrolment script (§1.5)** | "She was told exactly which thresholds would cause her family to be contacted" becomes false. **The consent model has no floor and the climb-past-a-no gate becomes a system escalating about a person who was never warned.** This is the one that turns the project into the thing it criticises |
| **The four separate yeses (§1.4)** | "One yes unlocks one thing" becomes a slogan. The first bundled consent form makes it a lie, and nobody will notice the day it happens |
| **The teach-back (§1.5 Part 7)** | We have a signature and no understanding. She believes it calls an ambulance; it does not; she falls; nobody comes. **The most predictable serious harm in this entire design** |
| **Withdrawal (§2)** | Enrolment stops being voluntary, retrospectively, for everyone already enrolled. The promise that a no puts her back where she was becomes unverifiable |
| **Pause (§2.2)** | People who want a break stop answering instead. **The system reads that as deterioration and escalates about someone who simply wanted to be left alone for a fortnight** |
| **The family view limits (§3.2)** | Her daughter gets a graph of her front door. **She finds out. The centre's relationship with her, which existed before us and should outlast us, is damaged permanently** |
| **Retention (§3.3)** | PDPA breach, and an append-only record of an old woman's toilet habits with no end date. Indefensible in front of anyone in the sector, and correctly so |
| **The log split (§3.4)** | Either accountability is lost or retention is breached. There is no third option and the conflict does not resolve itself |
| **Defining the responder (§4)** | Tier 2 is either an undefined stranger or quietly dropped, and the escalation ladder loses its middle rung. **The ladder's whole claim is people before institutions** |
| **The responder's limits (§4.6)** | An elderly neighbour is first on scene at a medical emergency and gets hurt. **Two casualties instead of one, and a project that caused the second** |

---

## 6. What most needs checking, and with whom

Ranked. The first three are the ones named in the hand-back.

**1. Who runs the enrolment conversation, and whether the family will take it over anyway (§1.2, §1.5).** The entire consent model is one twenty-minute conversation, and I have invented the whole thing including who performs it. **The likeliest failure is not a bad script but a good script spoken over:** staff member explains in English, daughter translates into dialect, daughter is the interested party, Auntie nods. I have no procedural fix. **A coordinator who has sat in fifty of these living rooms knows what actually happens and will fix it in one sentence.**

**2. The retention schedule and the append-only log conflict (§3.3, §3.4).** Every number in the retention table is invented. The conflict between "entries are never deleted" and PDPA's duty to stop retaining data is real, unnoticed by any source, and my proposed split is untested against either a lawyer or an auditor. **Needs the operator's data protection officer and a PDPA-competent lawyer, and it needs them before any real senior's data is collected, not after.** It also needs the public-agency question answered: AIC is a public body, centres are mostly VWOs, and who is legally responsible for her data follows from that.

**3. The neighbour responder role, end to end (§4).** Invented from a single phrase. Whether centres already have something like it, whether volunteers will accept a role defined this narrowly, whether an elderly neighbour will respect the "do not enter, do not lift" boundary when they hear something through a door, and what a centre does when a responder goes wrong. **Lions Befrienders and the other befriending operators run exactly this kind of relationship at scale and will have learned things we cannot derive.**

**Also, and not far behind:**

- **§2.4, what happens to an open Tier 3 case on withdrawal.** It touches a centre's duty of care, which binds them and not us. **This is the paragraph I would put in front of a coordinator first if I only got to ask about one.**
- **§1.9, capacity.** A placeholder shaped like an answer. Needs someone who knows the Mental Capacity Act and the sector's actual practice.
- **§1.5's translations.** These words carry legal weight in four languages plus dialects, and a loose translation of Part 4 is a different promise.
- **§4.3's grassroots route**, which rests on a structure FACTS explicitly flags as unresearched.

---

## 7. Invention register

Everything in this file that no source supports, in one place, so that a future reader does not inherit it as settled. **If you are presenting any of these, present them as proposals.**

| Section | Invented |
|---|---|
| §0 | The eighth rule — nothing is said to anyone who has not been told what she agreed to |
| §1.2 | Two people attend; centre staff talk, a trained installer fits; not a befriender; not the family |
| §1.3 | The whole pre-visit checklist, including match-before-the-visit and asking her who she wants present |
| §1.4 | Four separate yeses; which three are declinable; sensors as the floor |
| §1.5 | The entire script, all eight parts, including the teach-back and the card |
| §1.6 | The "if a staff member cannot say Part 4 out loud, change the rule not the script" test; the "this will not call an ambulance" sentence |
| §1.7 | Mounting positions, adhesive-only fitting, the demonstration, install photographs, the note of what is not normal in this flat |
| §1.8 | The entire record-keeping table; the ban on recording blanket consent; no audio or video |
| §1.9 | All of it, and it is the weakest section in the file |
| §2.1 | That the promise is not fully keepable, and the sentence proposed for Part 4 |
| §2.2 | Four ways out; pause as a first-class option; pause never auto-resuming; the 90-day single ask |
| §2.3 | Any staff member can take a withdrawal; no reason asked; the whole clock |
| §2.4 | All four rules on open cases, especially #4 on a Tier 3 case surviving withdrawal |
| §2.5 | Removal checklist, adhesive residue, "you are still welcome", no exit interview |
| §3.1 | The plain-English PDPA reading is mine and unverified; points 8–10 in particular |
| §3.2 | The entire who-sees-what table; the four-item family view; no graph of her front door, ever; minimum-facts referrals |
| §3.3 | Every retention period; the re-identification caveat on anonymisation |
| §3.4 | The log/content split as the resolution to the append-only vs retention conflict |
| §3.5 | Named-individual access, no shared logins, the quarterly review, the out-of-caseload flag |
| §4.2 | The role's entire definition; three outcomes; the fourth outcome — she tells them to go away |
| §4.3 | Three recruitment routes; no default neighbour; no proximity fallback |
| §4.4 | The vetting checklist; the financial-interest exclusion |
| §4.5 | The recruitment script; what they are and are not told; the words said at the door |
| §4.6 | Daytime default; no keys; never asking a responder to knock on a suspected fall |
| §4.7 | The fallback chain, and an empty Tier 2 waiting rather than escalating to nobody |
| §4.8 | All of it — the call-back, the outcome, the thanks, the responder's own contact cap |

---

**Last word, and the test to apply to every change made to this file.**

The project's own claim is that **dignity is the product.** These four procedures are where that claim is either kept or broken, because they are the only parts of the design she actually experiences. She never sees the risk model. She never sees the dashboard. She sees a person in her living room explaining something, two boxes on her door frames, a message now and then, and — one day, maybe — a neighbour knocking.

**If any of those four things feels to her like being managed rather than being known, the system has failed at the only thing it set out to do, however well the software works.**
