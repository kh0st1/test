# Gotong — System Architecture

**Design document 01 of 4. Written 27 December 2026.**

**What this file is.** The first statement of *what runs where*. Every document written before this one describes **behaviour** — what the system does to a case, what it says to a senior, what it must never claim. None of them says what piece of software runs on what machine. `memory/01-purpose-and-architecture.md` §6.6 names this as the largest hole: *"There is no statement of what runs where."* This file closes it.

**Sources.** `report/FACTS.md` (declared single source of truth, 26 December 2026), `memory/01-purpose-and-architecture.md`, `memory/02-sensors-hardware-cost.md`. Where this file states something not in those, it is marked.

**Markings, same convention as the memory files.**
- Plain text = read from a source.
- `[ASSUMED]` = I assumed it. Not read anywhere. Check before quoting.
- `[DECISION NEEDED]` = the team must choose; I have given the options and a recommendation.

**What this file does not design**, and must not be read as having decided:

| Not here | Where it belongs |
|---|---|
| The **data model** — what a case record contains, how a senior is keyed across the operator's records and the sensor stream, the schema of the event log | `design/02` (data model) |
| The **baseline algorithm** and the **urgency/confidence scoring** — what is measured over the two weeks, what statistic is "normal", what counts as a departure, how the two axes are computed | `design/03` (algorithms) |
| **Enrolment and retention procedures** — who does the twenty-minute visit, what is said, what she agrees to, how long the log is kept, what happens if she withdraws | `design/04` (operations) |

This file says where those things run and what they are allowed to depend on. It does not say what they contain.

---

## Contents

1. [The one-paragraph version](#1-the-one-paragraph-version)
2. [The spine: a door opens at 3am](#2-the-spine-a-door-opens-at-3am)
3. [The diagram](#3-the-diagram)
4. [Component table — service, reason, failure mode](#4-component-table--service-reason-failure-mode)
5. [The gateway, designed](#5-the-gateway-designed)
6. [Observed, quiet, unobserved — the three states](#6-observed-quiet-unobserved--the-three-states)
7. [Where Qwen sits and what it actually does](#7-where-qwen-sits-and-what-it-actually-does)
8. [What is real-time and what is batch](#8-what-is-real-time-and-what-is-batch)
9. [The demo path, 4 March 2027](#9-the-demo-path-4-march-2027)
10. [Choices a reasonable person would make differently](#10-choices-a-reasonable-person-would-make-differently)
11. [Decisions the team must make before this can be built](#11-decisions-the-team-must-make-before-this-can-be-built)

---

## 1. The one-paragraph version

Two battery sensors in the flat shout a few bytes over 433 MHz to one mains-powered box in the block. That box is the only thing in the chain that touches the internet: it de-duplicates, timestamps, buffers to its own flash, and publishes batches over MQTT to **Alibaba Cloud IoT Platform** in Singapore. A small **Function Compute** function writes every event to a database and nothing else. Nothing makes a decision at that moment. Once a night a second function rebuilds each senior's baseline and scores the whole cohort; between runs, a short list of hard tripwires can promote a case early. A coordinator opens a web app in the morning to a ranked queue with reasons attached. When the system talks to the senior, it goes out over WhatsApp from her centre's account and comes back as text or a voice note; **Qwen, via Alibaba Cloud Model Studio**, transcribes it, sorts it into the five outcomes, and pulls out what she disclosed even while refusing. When a referral is needed, Qwen drafts it in the receiving organisation's format, a named human releases it with one click, and timers chase it. **The scoring is arithmetic, not a language model.** Qwen handles language; it never computes a risk score and never sends anything on its own.

**Everything runs in `ap-southeast-1` (Singapore).** `[ASSUMED]` — no source states a region. It is the obvious choice and the one a care-sector judge will expect.

**All data is synthetic.** There is no production path to real personal information, by construction: the only writer of senior records is a generator the team runs.

---

## 2. The spine: a door opens at 3am

Mdm Tan's front door opens at 03:12 on a Tuesday. She has never opened it at that hour in the ninety days we have been watching. Here is every hop, with what it costs in time.

| # | Hop | What happens | Elapsed |
|---|---|---|---|
| 1 | **Magnet leaves the Hall sensor** | The magnet on the door leaf moves away from the DRV5032 on the frame. Its output pin flips. | 0 ms |
| 2 | **The pin wakes the microcontroller** | The PY32F002 was asleep, drawing almost nothing. The pin change is an interrupt; it wakes. | ~1 ms |
| 3 | **It builds a frame** | Node id, event type (`door_open`), a sequence number, a battery-low flag, a CRC. Tens of bytes, not hundreds. It does **not** send a timestamp — the node has no reliable clock. | ~5 ms |
| 4 | **The radio transmits** | VG4455 at 433.92 MHz, ≤10 mW e.r.p., a few milliseconds, repeated three times with random gaps because the band is shared and unprotected and **the costed node cannot hear an acknowledgement** (see §11, decision 1). | ~200 ms |
| 5 | **The gateway hears it** | CC1101 in the block box receives. It checks the CRC, checks the node id is one it knows, and throws away repeats 2 and 3 by `(node_id, sequence)`. | ~250 ms |
| 6 | **The gateway stamps and buffers** | It writes `received_at` from its own NTP-synced clock, with a flag saying whether that clock is trusted, and appends the event to a ring buffer in its flash. **The event is now durable even if the internet is gone.** | ~300 ms |
| 7 | **The gateway publishes** | Within its batching window it sends an MQTT message to **IoT Platform**, QoS 1, authenticated by its own device certificate. | ≤60 s |
| 8 | **IoT Platform accepts and routes** | The broker authenticates the device, accepts the batch, and a rule forwards the payload to a Function Compute function. | +~50 ms |
| 9 | **`fn-ingest` writes it down** | Validates the shape, maps `node_id` to a household, appends one immutable row per event to the event log, and updates one mutable row: *last heard from this node*. **It makes no judgement.** | +~100 ms |
| 10 | **Tripwire check** | A function on a 15-minute timer asks a handful of flat questions — is any flat over 35 °C, has any node gone silent, has any door-count collapsed to zero against a baseline of four or more a day. *A door opening at 3am trips none of them.* | ≤15 min |
| 11 | **Nightly scoring** | At 03:30 the scoring function rebuilds Mdm Tan's baseline and recomputes urgency and confidence for her and everyone else. The 3am opening is one input among several: on its own it is a curiosity, not a case. Say it lands alongside six days of falling toilet-door counts — now urgency rises, and confidence rises with it because two **independent** signal types agree. | by 03:40 |
| 12 | **The queue is written** | Her case moves up the ranked list, carrying the ordered list of what drove it: *"toilet door openings down 70% over six days; front door opened 03:12 Tue, outside 90-day pattern; attendance at centre missed twice."* | by 03:40 |
| 13 | **A coordinator opens the dashboard** | 08:30. Mdm Tan is third on a list of forty. She reads the reasons, not a number. | 08:30 |
| 14 | **Tier 1 — ask her** | The coordinator agrees. A WhatsApp message goes out from the centre's own account, in her language, openly automated, inside the contact budget — 48h since the last one, under three in ten days. | 08:35 |
| 15 | **She replies with a voice note** | In Mandarin. "I'm fine, just been lazy, my knee hurts, I won't take the stairs." | 09:10 |
| 16 | **Qwen reads it** | Transcribe → classify → extract. Outcome: **declined**. But also: knee pain, stairs avoidance, and a reason she has stopped coming to the centre. Both halves are kept. | 09:10 +~8 s |
| 17 | **The refusal is honoured and the need is recorded** | The channel to her closes. The bar for contacting her goes up. The disclosed need is attached to the case, which stays with the coordinator at a lower tier, fed by signals that were never hers to consent to. | 09:10 |
| 18 | **If and only if it worsens** | Deterioration past a set number of days **and** a second independent signal **and** a named coordinator's sign-off — then Tier 2, then a matched referral: Qwen drafts it, the coordinator releases it with one click, the receiving organisation acknowledges through a link with no account, and the 4h/12h/7d timers chase it until someone has been. | days |

**The thing to notice about this trace.** From the magnet moving to the event being durable in Singapore is under a minute. From the event being durable to anybody *deciding* anything is about five hours. **That gap is deliberate and it is the single most defensible judgement in the architecture.** A three-week decline does not need a ninety-second decision loop. Building one would cost real money, add failure modes, and change no outcome.

---

## 3. The diagram

```mermaid
flowchart TB
  subgraph FLAT["IN THE FLAT — battery, no internet"]
    NA["Node A · front door<br/>Hall sensor + AHT20<br/>CR2032"]
    NB["Node B · toilet door<br/>Hall sensor<br/>CR2032"]
    NC["Node C · optional, mains<br/>mmWave presence<br/>NOT fall detection"]
  end

  subgraph BLOCK["IN THE BLOCK — 1 per 50-100 flats, mains"]
    GW["Gateway<br/>CC1101 receiver + MCU<br/>de-dup · timestamp · flash buffer<br/>heartbeat every 5 min"]
  end

  NA -- "433 MHz, 10 mW e.r.p.<br/>3x blind repeat" --> GW
  NB --> GW
  NC --> GW

  GW -- "MQTT / TLS, QoS 1<br/>WiFi or Ethernet backhaul" --> IOT

  subgraph CLOUD["ALIBABA CLOUD · ap-southeast-1 (Singapore)"]
    IOT["IoT Platform<br/>device certs · rules · last-will"]
    FNI["Function Compute<br/>fn-ingest"]
    DB[("ApsaraDB RDS<br/>PostgreSQL<br/>event log + cases<br/>+ due_actions")]
    OSS[("OSS<br/>voice notes<br/>referral PDFs")]
    FNT["Function Compute<br/>fn-tripwire · every 15 min"]
    FNS["Function Compute<br/>fn-score · nightly 03:30"]
    FNA["Function Compute<br/>fn-agent · every 5 min<br/>drafts + chases"]
    MS["Model Studio<br/>Qwen ASR + Qwen-Plus + Qwen-Max"]
    APP["ECS / SAE<br/>web app + API"]
    SLS["Log Service + CloudMonitor"]
  end

  IOT --> FNI --> DB
  FNT --> DB
  FNS --> DB
  FNA --> DB
  FNA <--> MS
  APP --> DB
  APP --> OSS
  FNI -.-> SLS
  FNS -.-> SLS

  WA["WhatsApp Business<br/>Cloud API (Meta — NOT Alibaba)"]
  FNA -- "send, from her centre's account" --> WA
  WA -- "webhook: text or voice note" --> AG["API Gateway"] --> FNW["fn-whatsapp-in"]
  FNW --> OSS
  FNW <--> MS
  FNW --> DB

  COORD(["Coordinator<br/>web dashboard"]) --> APP
  FAM(["Family<br/>phone app"]) --> APP
  RECV(["Receiving org<br/>signed link, NO account"]) --> APP
  SENIOR(["The senior<br/>installs NOTHING"]) --> WA
```

And the same thing as plain ASCII, for anywhere mermaid will not render:

```
  FLAT (battery)              BLOCK (mains)            ALIBABA CLOUD  ap-southeast-1
  ------------------          -----------------        ---------------------------------
  [Node A front door] --\
   Hall + AHT20          \     433 MHz
  [Node B toilet door] ---+--> [ GATEWAY ] --MQTT/TLS--> [ IoT Platform ]
   Hall                  /      de-dup                          |
  [Node C mmWave, opt] -/       stamp                           v
                                flash buffer            [ FC: fn-ingest ]  <- writes, judges nothing
                                heartbeat 5min                  |
                                                                v
                                                     [ RDS PostgreSQL ]
                                                      event log | cases | due_actions
                                                       ^    ^    ^    ^
                      every 15 min  fn-tripwire -------/    |    |    |
                      nightly 03:30 fn-score ------------- /     |    |
                      every 5 min   fn-agent ------------------ /     |
                                       |                              |
                                       v                        [ ECS/SAE web app ]
                               [ Model Studio: Qwen ]             |      |      |
                                       |                      coordinator |   receiving org
                                       v                              family    (signed link)
                           [ WhatsApp Cloud API ]  <-- NOT an Alibaba service
                                       |
                                  the senior  (installs nothing)
```

---

## 4. Component table — service, reason, failure mode

The hackathon awards 20 points for Alibaba Cloud and the team must be able to say what breaks without each piece. That is the third column's job. **Nothing is on this list for points.** Where a service could be removed without anything breaking, it is not here.

| # | Component | Runs on | Why this one | What breaks if it is removed |
|---|---|---|---|---|
| 1 | **Sensor node** | Battery hardware in the flat | Already specified in `memory/02`. Nothing to install, charge, wear or learn. | The one non-verbal channel. She can say anything over WhatsApp; without this there is nothing she cannot talk her way around. |
| 2 | **Block gateway** | Mains hardware in the block, one per 50–100 flats | A 10 mW ceiling will not cross HDB concrete to anywhere far, and a coin cell could not afford the range anyway. The gateway is the consequence of the ceiling, not an addition. | The nodes reach nothing. There is no path from the flat to anywhere. |
| 3 | **Backhaul** | A telco line or WiFi at the block — **not an Alibaba service** | Something has to carry MQTT out of the building. | Same as above, one hop later. The gateway buffers and the system goes blind until it returns. |
| 4 | **Ingestion / device broker** | **IoT Platform** (`ap-southeast-1`) | Three things a plain HTTPS endpoint does not give you: per-device X.509 certificates so a gateway proves it is itself; a **last-will message**, which is literally how a dead gateway announces itself; and over-the-air firmware update, which you will need the first time a block of fifty flats needs a fix. | You can still POST to API Gateway — but you hand-roll device identity, you lose the clean dead-gateway signal, and you have no way to update a box on a wall without visiting it. |
| 5 | **Event handler** | **Function Compute** — `fn-ingest` | Event-shaped work with a spiky, tiny load. Idle most of the day. Paying for an always-on server to write a few hundred rows is waste. | Events arrive and nowhere lands them. The gateway's buffer fills and begins dropping. |
| 6 | **The database** | **ApsaraDB RDS for PostgreSQL** | One store for the append-only event log, the cases and referrals, and the `due_actions` table the timers read. Relational, because the case/referral relationship in §4.14 of the behaviour doc — *a case closes only when every referral closes* — is a foreign key, and enforcing it in the schema is exactly what that section asks for. Managed, because nobody on a student team should be running backups by hand. | Everything. There is no system without it. |
| 7 | **Object storage** | **OSS** | Voice notes from WhatsApp, generated referral documents. These do not belong in a database row. | Voice notes have nowhere to live, so Qwen's ASR has nothing to read and the referral drafts cannot be attached to anything. |
| 8 | **Tripwires** | **Function Compute** timer — `fn-tripwire`, every 15 min | A very short list of flat thresholds that must not wait until 03:30: a flat over 35 °C, a node gone silent, a door count collapsed to zero. | A dangerously hot flat waits until tomorrow morning. That is the one genuinely time-sensitive sensor reading in the design. |
| 9 | **Baseline + scoring** | **Function Compute** timer — `fn-score`, nightly 03:30 SGT | Her normal is computed from her own history, not a population's. It changes slowly. Running it once a night is enough and makes the whole system comprehensible — you can re-run yesterday and get yesterday's answer. | No ranked queue. The coordinator is back to a rota, which is the thing the product exists to replace. |
| 10 | **The agent** | **Function Compute** timer — `fn-agent`, every 5 min, reading `due_actions` | Drafts referrals, sends Tier 1 messages inside the contact budget, and runs the 4h/12h/7d chasers. One table of due work plus one poller is debuggable by students and survives a restart; per-case delay queues are not. | A referral sits in an inbox and quietly dies. This function is the difference between an alert and a case — *an alert fires and is done; a case is not done until somebody has been.* |
| 11 | **Language** | **Model Studio** (Qwen) | See §7. Transcription, understanding her replies in four languages, extracting fields with confidence, adjudicating ambiguous person-matches, drafting referrals in a receiving organisation's format. | She has to reply in a fixed format in English, which means the population that will not fill in a form cannot answer. The whole Tier 1 channel collapses into a yes/no button. |
| 12 | **Senior channel** | **WhatsApp Business Cloud API** — Meta, **not an Alibaba service** | She already has it. Nothing new to learn, nothing new to open, and the message comes from an organisation she knows. | There is no way to ask her anything, which removes the entire *"ask her first"* principle and turns the product into surveillance. |
| 13 | **Inbound webhook** | **API Gateway** → **Function Compute** `fn-whatsapp-in` | Meta needs a public HTTPS endpoint with a verified signature. API Gateway terminates TLS, checks the signature and rate-limits; the function does the work. | Her replies never arrive. The system asks and never hears, which is the worst possible failure — it looks like silence from her. |
| 14 | **Coordinator dashboard + API** | **ECS** single instance, or **SAE** if the team prefers containers | A long-lived web app with sessions. This is the one piece that is genuinely always-on and conventional. One small instance is enough for forty synthetic seniors and for a pilot. | The coordinator has no surface. Everything else is machinery with nobody to serve. |
| 15 | **Family app** | Mobile app against the same API | The family is the group with both a reason to install something and the ability to do it. They are usually also who persuaded her to enrol. | Tier 2 has no channel, and the people most likely to act lose their view. |
| 16 | **Acknowledge link** | Signed, expiring URL served by the same web app — no account | Recipients are not customers. A referral that needs a password is a referral that sits unread. | Referrals cannot be acknowledged, so the 4h and 12h chasers fire forever against organisations that did receive it. |
| 17 | **Secrets** | **KMS** | WhatsApp tokens, Model Studio keys, the database password, and the key that signs acknowledge links. These must not be in the repository. | A hackathon repository on a laptop becomes a credential leak. |
| 18 | **Logs and alerts** | **Log Service (SLS)** + **CloudMonitor** | Two things, and they must stay separate: *operational* alerts to the team (a gateway is down, a function is erroring) and *care* alerts to the coordinator. Confusing them is how a coordinator learns to ignore the dashboard. | You cannot tell a broken deployment from a quiet night, and nobody finds out a block has been offline for a week. |
| 19 | **Access control** | **RAM** roles per function | Each function gets only what it needs. `fn-ingest` can write events and nothing else. | One compromised function reaches everything. Also, in a team of students sharing one account, no way to limit the damage of a mistake. |

**Deliberately not used, and why** — because a judge asking "why no X" deserves an answer:

- **Tablestore / MaxCompute / DataWorks.** At forty households generating a few hundred events a day, a partitioned PostgreSQL table is the right tool and a wide-column store is theatre. Tablestore becomes the right answer somewhere past a few thousand households; the migration is a day's work and should be done when it is needed, not before. `[ASSUMED]` — the crossover point is my estimate, not a benchmark.
- **ACK / Kubernetes.** Four small functions and one web app. Kubernetes would be the largest thing on the diagram and would do the least.
- **ApsaraMQ / RocketMQ between IoT Platform and ingest.** A queue earns its place when the writer outpaces the reader. It does not here. If the cohort grows, this is the first thing to add.
- **A GPU instance running Qwen ourselves.** Model Studio exists. A student team self-hosting a model is spending its weekend on the wrong problem.

---

## 5. The gateway, designed

`memory/01` §6.3 names this as the largest single hole: *"Beyond 'listen for the nodes and pass the messages on', nothing is specified."* Four questions were open. Here are answers.

### 5.0 What it physically is — and a correction to carry forward

The costing puts the gateway at **S$11–13 per block in parts**, including the CC1101. That budget buys a **microcontroller**, not a Linux computer. An ESP32-class module with a CC1101 on SPI, a mains power supply, an antenna and an enclosure comes to roughly that figure. A Raspberry Pi Zero 2 W alone is about double it, before a cellular modem.

**Two consequences the team has not yet absorbed:**

1. **The gateway is firmware, not a server.** No containers, no Python, no SQLite. A flash ring buffer and a small MQTT client. That is a constraint on everything below.
2. **The backhaul is WiFi or Ethernet, not cellular.** A 4G module (SIM7600 class) is roughly S$20 on its own and breaks the S$11–13 figure outright. `[ASSUMED]` — no source states which backhaul was costed. See §11, decisions 2 and 3.

`[ASSUMED]` The ESP32 choice is mine. The sources name only the CC1101 receiver. Any microcontroller with SPI, WiFi and a few megabytes of flash does this job.

### 5.1 What it does with a node message

Six steps, in order:

1. **Receive and verify.** CC1101 hands up a frame. Check the CRC; drop it if it fails. Check `node_id` against the list of nodes commissioned to this gateway; drop it if unknown — a neighbouring block's node, or noise that happened to look like a frame, must not enter the stream.
2. **De-duplicate.** The node sends the same frame three times (see §11, decision 1). Keep the first `(node_id, sequence)` seen in the last few minutes and discard the rest. Count the discards — a sudden change in how many repeats arrive is a useful early warning about radio conditions.
3. **Timestamp.** The node has no clock. The gateway stamps `received_at` from its own clock, synchronised by NTP, and attaches `clock_trusted: true|false`. After a power cut and before NTP returns, the clock is wrong and must say so. **An event with an untrusted timestamp is still worth having; an event with a silently wrong timestamp corrupts a baseline.**
4. **Append to the ring buffer.** One record per event in a fixed-size flash region. Written before anything is sent, so a power cut between receiving and publishing loses nothing.
5. **Batch and publish.** MQTT to IoT Platform, QoS 1, TLS, authenticated by the gateway's own device certificate. Batch by **whichever comes first: 60 seconds, or 50 events.** `[ASSUMED]` — these numbers are mine. The reasoning: at two messages per node per day, a block of 100 flats with 200 nodes produces about 400 events a day, so the 50-event trigger almost never fires and the 60-second timer almost always does. Battery life is governed by how often the *node* speaks, not the gateway, so there is no cost to the gateway being chatty — but there is no benefit either.
6. **Advance the buffer tail only on broker acknowledgement.** QoS 1 gives at-least-once delivery, which means duplicates on retry. The cloud de-duplicates again by `(gateway_id, node_id, sequence, received_at)`. **Both ends de-duplicate.** That is not redundancy to be optimised away; it is what makes the retry safe.

### 5.2 How it reaches the cloud

MQTT over TLS to IoT Platform's endpoint in `ap-southeast-1`. One device identity per gateway, provisioned at commissioning, with its private key on the device. Topics: `/gotong/{gateway_id}/events` for batches and `/gotong/{gateway_id}/health` for heartbeats. IoT Platform rules forward both to `fn-ingest`.

### 5.3 Whether it stores anything locally

**Yes, and this is the part that is not optional.** A fixed-size ring buffer in flash, sized for **seven days** of a full block's events. `[ASSUMED]` — seven days is my number, chosen because it is longer than a public holiday weekend plus one working day, which is roughly how long it takes a student team or a volunteer to get to a block and fix something. At ~400 events/day × 100 flats × ~32 bytes, seven days is well under a megabyte, so the buffer costs nothing.

It stores **events and heartbeats only**. No names, no case data, nothing about a person. The gateway knows node identifiers; it does not know whose flat they are in. That mapping lives in the cloud, which means a gateway that is stolen off a wall yields a list of meaningless numbers.

### 5.4 What happens when it drops

This is the part that matters most, because **a system whose premise is noticing absence must never confuse *she stopped moving* with *our box stopped listening*.**

| Situation | Detected by | What the system does | What it must never do |
|---|---|---|---|
| **Gateway offline, nodes fine** | Missing heartbeat for 15 min, or IoT Platform's last-will message on an unclean disconnect | Mark the whole block **`unobserved`** from the last good heartbeat. The nodes keep working; the gateway keeps buffering. | Read the resulting silence as absence. Every senior in that block would go to the top of the queue at once, which is both wrong and the fastest way to teach a coordinator to distrust the list. |
| **Gateway offline > 2 hours** | Same check | An **operational** alert to the team's channel. Not a care alert. Nobody is in danger; a box needs attention. | Put it on the coordinator's dashboard as anything other than a greyed-out row saying *not observed since 14:20 Monday*. |
| **Gateway returns** | Reconnect | Replays the buffer with the original `received_at` values and a `late: true` flag. Scoring backfills the window: the history is restored, and an alert that would have fired yesterday fires now, correctly labelled as late. | Stamp the replayed events with the time they arrived. That would compress a week of door openings into one minute and produce a senior who appears to have opened her door four hundred times at 09:14. |
| **Buffer overflows (offline > 7 days)** | Buffer tail reaches head | Drop oldest first, and increment a persistent `events_dropped` counter plus a per-day count. The cloud marks those days **permanently unobserved** — the gap is visible forever rather than looking like quiet. | Overwrite silently. A hole you cannot see is worse than a hole you can. |
| **One node silent, gateway fine** | Missing **daily node heartbeat** for 48h | Mark that node `unhealthy`, drop its contribution from scoring, **lower the case's confidence**, and raise a maintenance ticket. A dead cell or a magnet that fell off produces exactly the pattern the system is hunting for. | Treat it as absence. `memory/01` §6.6 names this gap explicitly — the sources address silence from *her* and never silence from *a node*. |
| **The flat has no gateway coverage at all** | Commissioning test fails | Do not enrol the flat. | Enrol it and discover the problem through six weeks of missing data. |

**The daily node heartbeat is new and it has a cost.** The sources assume two messages a day. A heartbeat makes it three, which raises the energy budget by roughly half. The 3–5 year public claim probably survives that; the team must confirm it rather than assume it (§11, decision 4). **Without a heartbeat there is no way to tell a dead node from a quiet flat, and that distinction is the product.** It is worth paying for.

---

## 6. Observed, quiet, unobserved — the three states

The single idea the rest of the system hangs on. Every signal stream, at every moment, is in exactly one of three states:

- **`observed`** — we are listening and hearing events.
- **`quiet`** — we are listening and hearing nothing. *This is information.*
- **`unobserved`** — we are not listening, or we do not know whether we are. *This is not information about her. It is information about us.*

The scoring job may only treat `quiet` as a signal. It must treat `unobserved` as a reduction in confidence, never as an increase in urgency. The dashboard must render the two differently: a quiet flat and an unobserved flat look nothing alike on a coordinator's screen.

This resolves a contradiction that is otherwise lurking in the design. `memory/01` §4.7 says **no reply never escalates alone, because a flat battery and a crisis look identical.** That is true of a *reply*. It is also true of a *sensor*, and the sources never say so. The three-state rule makes it true everywhere, by making "we might not be listening" a thing the system can represent rather than something it has to guess.

**Consequence for `design/03`:** the confidence axis has a hard input from this file. Confidence cannot be computed without knowing which streams were observed over the window being scored. That is an interface between the two documents, and the event log must carry the per-stream coverage to support it.

---

## 7. Where Qwen sits and what it actually does

**Model Studio** (Alibaba Cloud's hosted-model service, also called Bailian) is where every Qwen call goes. The hackathon awards 5 bonus points for using it, and decorative use is worth nothing — so here is exactly which model does which job, and why.

| # | Job | Model | Why that one | Real or decorative |
|---|---|---|---|---|
| 1 | **Transcribe a voice note** | Qwen ASR (`qwen3-asr-flash` class) | She will send a voice note rather than type, especially in Mandarin, Malay or Tamil. There is no cheaper way to turn that into text. | **Real.** Without it, the reply is an audio file nobody reads. |
| 2 | **Sort the reply into the five outcomes** | `qwen-plus`, JSON-schema output, temperature 0 | *Asks for help / says she's fine / doesn't parse / no reply / discloses something serious.* Note the third: **low coherence is a signal, not an error.** A classifier that returns a label cannot say "this reply has stopped making sense"; a language model can be asked for exactly that, with a score. `qwen-plus` rather than `qwen-max` because this is constrained classification at volume and latency matters. | **Real.** This is the thing that cannot be done with keyword matching. |
| 3 | **Extract the need hidden inside a refusal** | Same call as #2, separate output fields | *"I've just been lazy, my knee hurts, I won't take the stairs"* is a no, and also a knee problem, a stairs problem, and a reason she has stopped coming. The call returns `declined: true` **and** `disclosed_needs: [...]`, each with its own confidence. **A system that reads only the "no" throws away the actionable half.** | **Real, and it is the best argument in the project for using a language model at all.** |
| 4 | **Spot a disclosure of something serious** | Same call, a dedicated boolean, deliberately tuned to over-trigger | This one skips every tier and every timer and goes to a named human. False positives cost a phone call. False negatives are the worst outcome in the system. The asymmetry is extreme and the threshold should reflect it. | **Real.** |
| 5 | **Translate outbound messages into her language** | `qwen-plus` (or `qwen-mt` for pure translation) | The coordinator writes in English; she reads Mandarin, Malay or Tamil. **Every outbound translation is cached and reviewed once**, because the outbound side is templates, not free text, and there are only a few dozen of them. | **Real, but small** — it is a one-time translation of a template library, not a per-message call. |
| 6 | **Adjudicate an ambiguous person-match** | `qwen-plus` with a strict rubric | A deterministic matcher handles the easy cases. For the leftovers — *is "Tan Ah Moi, Blk 123 #04-56" in the attendance register the same person as "Tan A.M., Blk 123" in the visit notes?* — the model returns `match | no_match | uncertain` with its reasoning. **It proposes; a human confirms. Nothing merges on a model's say-so.** | **Real, and genuinely hard.** This is the problem `memory/01` §6.6 names as "no account of how a senior's identity is keyed across the operator's existing records and the sensor stream." |
| 7 | **Draft a referral in a receiving organisation's format** | `qwen-max` | Different organisations want different things in a different order. This is the only outward-facing prose in the system, volume is low (a handful a day), and a human releases it with one click regardless — so spend the money on quality here. | **Real.** Without it the coordinator retypes the same case into four different formats, which is precisely the staff time the product is sold on. |
| 8 | **Write the explanation of a score** | `qwen-plus` | The scoring produces an *ordered list of contributing signals with weights*. Qwen turns that list into a readable sentence. **It does not produce the list.** | **Real but subordinate.** If Qwen is unavailable, the dashboard shows the raw ordered list and nothing is lost but polish. |

### What Qwen must never do

Three hard lines, and the team should be able to recite them:

1. **It never computes urgency or confidence.** §4.10 of the behaviour doc requires every case to carry a ranked list of contributing signals and requires the coordinator to be able to disagree with it. A model that outputs a number cannot be re-run to give the same number, cannot be audited, and cannot explain itself in a way that survives being checked. **Scoring is arithmetic. Qwen describes the arithmetic.** `memory/01` §4.10 already notes that "show why, not just a score" effectively rules out an approach whose output is only a number — this is the same constraint, applied to the obvious temptation.
2. **It never sends anything.** It drafts. A named human releases, with one click. That is the human-in-the-loop gate and it is deliberately the only one.
3. **It never decides to climb past a "no".** That needs all three of: deterioration over a set number of days, a second independent signal type, and a coordinator's sign-off. All three are checked in code, by rules, auditable in the log.

### The honest caveats

- **Tamil.** The design promises four languages. `[ASSUMED]` — I have not verified that Model Studio's ASR handles Tamil to a usable standard, and the team should not promise it until someone has fed it real Tamil audio. If it does not, the honest move is to scope v1 to English, Mandarin and Malay and say so, with Tamil routed to a human. See §11, decision 5.
- **Where inference happens.** A care-sector judge will ask whether her voice note left Singapore. `[ASSUMED]` — confirm the Model Studio endpoint being called is the Singapore one, and be ready to say so. With synthetic data the answer does not matter for the demo; it matters enormously for the pilot, and the answer should be the same either way.
- **Confidence is self-reported.** A model's stated confidence is not a probability. Treat it as a sorting key for *which replies a human should look at first*, never as a licence to act without one.

---

## 8. What is real-time and what is batch

Saying most of this does not need to be real-time is a sign of judgement, not a weakness. The cost of real-time is paid in complexity, failure modes and money; it should be paid only where a human's experience actually changes.

**Real-time — seconds, because a person is waiting or a person is in danger:**

| What | Why |
|---|---|
| Node → gateway → cloud ingest | The gateway's buffer is finite and the event should be durable off-site quickly. Under a minute. |
| Her inbound WhatsApp reply | She is holding her phone. A twenty-minute delay in acknowledging her reply is rude, and rudeness costs the channel. |
| A **disclosure of something serious** | Skips every tier and every timer. This is the one path in the whole system with no queue and no waiting period. |
| A receiving organisation clicking acknowledge | They are mid-click. The timers must stop immediately or they get chased for something they just did. |
| Every coordinator action in the dashboard | It is a web app. |

**Near-real-time — 15 minutes, because the physical world can change faster than a night:**

| What | Why |
|---|---|
| Gateway and node liveness | A block going dark should be known within a quarter of an hour, not at 03:30 tomorrow. |
| The tripwire list — a flat over 35 °C, a door count collapsed to zero, a node gone silent | A handful of flat thresholds, deliberately few. Every addition to this list is a decision to pay real-time costs for a signal, and most signals do not earn it. |

**Batch — nightly at 03:30 SGT, because a three-week decline does not care:**

| What | Why |
|---|---|
| Rebuilding every senior's baseline | Her normal is built from her own history and changes slowly. |
| Scoring urgency and confidence for the whole cohort | A full nightly rebuild means you can re-run any past night and get that night's answer. **Reproducibility is worth more here than freshness.** |
| Generating the ranked queue | The coordinator reads it in the morning. Computing it at 03:30 wastes nothing — she was asleep. |
| Trend detection over days and weeks | By definition. |

**Timer-driven — event-shaped, checked every 5 minutes against a `due_actions` table:**

| What | Timing |
|---|---|
| Contact budget enforcement | 48h minimum gap; max 3 per 10 days; interval doubles after a refusal; stop after three unanswered |
| Referral chasers | 4h re-ping, 12h supervisor escalation, 7d reassignment |

*Why a table and a poller rather than scheduled jobs per case:* one table is inspectable — a student can run one query and see every piece of work the system believes is due. Per-case delay queues are invisible until they misfire, and they do not survive a redeploy.

**The honest summary:** exactly four things in this system need to happen within seconds, and three of them involve a human who is currently waiting. Everything that makes the product valuable happens overnight.

---

## 9. The demo path, 4 March 2027

Ten minutes, 25 points. **Architecture that cannot be demonstrated is worth less than architecture that can.** The organising rule:

> **Every number on screen traces either to a live event the judges just watched happen, or to a row in a synthetic dataset we say out loud is synthetic. Nothing on the demo dashboard comes from nowhere.**

### Must genuinely run, live, on stage

| Minute | What | Why it cannot be a recording |
|---|---|---|
| 0:30–2:00 | **Pull the magnet off a real door sensor on the table.** Real 433 MHz or Zigbee node → real gateway → real MQTT into IoT Platform → `fn-ingest` → the event appears in the dashboard within seconds. | This is the one hop a judge will suspect. Show it once, physically, and the rest of the architecture is credible. |
| 2:00–2:45 | **Unplug the gateway.** The dashboard flips the block to **`unobserved — not escalating`** within a minute. Plug it back in; the buffered events replay with their original timestamps. | **This is the most convincing forty-five seconds available and almost nobody does it.** It demonstrates the one idea that separates this from an alarm product: the system knows the difference between *she stopped moving* and *we stopped listening*. |
| 2:45–4:30 | **Send a real WhatsApp voice note in Mandarin** to the demo number. Qwen transcribes it, classifies it as a refusal, and extracts the knee and the stairs. Show the JSON. | The five-outcome classification and the refusal-contains-the-need extraction are the product's best idea. A recording of them proves nothing. |
| 4:30–6:30 | **The coordinator's ranked queue**, with reasons, from the nightly scoring run that genuinely executed at 03:30 that morning on the demo dataset. | The judges should see real output of a real scheduled job, not a mock-up. Run it for real overnight and say what time it ran. |
| 6:30–8:00 | **Release a Qwen-drafted referral with one click**, and open the no-account acknowledge link on a second phone in the room. | The human gate and the no-login recipient are both design claims that are trivial to demonstrate and easy to doubt in the abstract. |

### Legitimately pre-seeded or replayed, and say so

| What | How | Why this is not hand-waving |
|---|---|---|
| **90 days of history for ~40 synthetic seniors** | Generated by a script in the repository | You cannot demonstrate a two-week baseline in ten minutes. State plainly: *"the organisations are real, the people are synthetic."* Have the generator open in a tab. |
| **The 4h / 12h / 7d timers** | A demo profile that compresses them to seconds, or a "advance the clock for this case" control | **The code path is identical** — the same `due_actions` row, the same poller, the same transition written to the log. Only the interval differs, and you say so. This is the difference between compressing time and faking it. |
| **The family app** | One real screen against the real API | It is a secondary surface. One screen that genuinely works beats five that are images. |
| **Node C mmWave** | A bought module on the table, showing presence and stopped-movement data flowing | Show it as presence. **Never demonstrate or narrate a fall.** If a judge says "so it detects falls", correct them on stage — that correction is worth points. |
| **Multi-block scale** | A map or counter driven by the synthetic dataset | Clearly labelled as simulated. |

### What to prepare because it will go wrong

- **Conference WiFi.** Pre-provision the gateway for both the venue network and a 4G hotspot, and test the switch. `[ASSUMED]` — no source describes the venue.
- **Model Studio latency or a rate limit.** Pre-warm with a call before going on stage. Keep one cached response for the exact demo audio as a labelled fallback — and if it is used, say *"that's a cached response, the live one is timing out"*. An admitted fallback costs almost nothing; a silently faked one costs everything.
- **WhatsApp Business API approval.** Meta's review for a new business sender takes weeks, and a healthcare-adjacent automated sender may take longer. `[ASSUMED]` — I have not verified current lead times. **Start in January.** The fallback is a web page that looks like WhatsApp and drives the same API and the same Qwen pipeline, clearly introduced as a stand-in for the channel.
- **The one thing to practise most:** the unplug-the-gateway moment. It is the demo's best forty-five seconds and the one most likely to be cut for time. Do not cut it.

---

## 10. Choices a reasonable person would make differently

Stated openly, with the alternative, so the team can defend the choice or change it on purpose.

**1. PostgreSQL for everything, rather than Tablestore for the event log.**
*The alternative:* Tablestore is Alibaba's wide-column store, built for exactly this shape of data, with automatic expiry and effectively unlimited write scale. It would look more sophisticated on an architecture slide.
*Why not, for now:* forty households produce a few hundred rows a day. A partitioned PostgreSQL table handles that for years. And the case/referral integrity rule — *a cleaned flat with the water still off must never read as resolved* — is a foreign key, which relational storage enforces and a key-value store does not.
*Where the reasonable person is right:* past a few thousand households the event log genuinely wants a different store. Plan the migration, do not pre-build it.

**2. Function Compute plus one ECS instance, rather than everything on one ECS instance.**
*The alternative:* a single virtual machine running the web app, a cron for the nightly job, and a loop for the poller. Fewer moving parts, trivially debuggable, one SSH session.
*Why not:* the ingest load is genuinely spiky and idle most of the day, the scheduled jobs are genuinely event-shaped, and the hackathon rewards an architecture whose pieces are each justified. But this is a close call, and **a team that is losing days to deployment friction should collapse to one instance and say why.** That answer defends well: *we chose the smallest thing that works.*

**3. IoT Platform, rather than the gateway POSTing JSON to API Gateway.**
*The alternative:* a plain HTTPS endpoint. Simpler, no MQTT client on the microcontroller, fewer concepts to explain.
*Why not:* device certificates, last-will (which is how a dead gateway announces itself), and over-the-air firmware update. The first time a wall-mounted box in a block of fifty flats needs a firmware fix, OTA is the difference between a software release and fifty home visits.
*Where the reasonable person is right:* for a demo with one gateway on a table, HTTPS would be enough, and the OTA argument is about a pilot that does not exist yet.

**4. Deterministic scoring with Qwen explaining it, rather than Qwen scoring.**
*The alternative:* hand the model the signals and ask for a risk rating. Far less code.
*Why not:* it cannot be reproduced, audited, or disagreed with, and the behaviour spec requires all three. This one is not close, and the team should not be talked out of it.

**5. Off-the-shelf Zigbee/433 MHz sensors for both the demo and any pilot, rather than the custom node.**
*The alternative:* build the costed design.
*Why not:* the custom bill of materials is the *scale* argument — that this reaches S$7.11 at a thousand units. It is a slide, not a build. The prototype only has to work on stage, and S$16–34 of Shopee hardware works the afternoon it arrives.
*The trap to avoid:* presenting the prototype figure as evidence about scale economics, or the other way round. Both numbers are true and they answer different questions.

**6. One nightly scoring run, rather than scoring on every event.**
*The alternative:* recompute a senior's score each time an event arrives. Fresher.
*Why not:* fresher by hours, on a signal that moves over weeks, at the cost of reproducibility — and reproducibility is what lets a coordinator ask "why was she third on Tuesday" and get an answer. The tripwires cover the handful of cases where hours genuinely matter.

---

## 11. Decisions the team must make before this can be built

Ordered by how much depends on them. Each one blocks real work.

**1. Can a node hear an acknowledgement, or not?** The regulatory record says the design *"uses acknowledgement and retry rather than a clean channel"* and calls that a design choice, not a caveat. But the costed radio, the **VG4455, is a transmitter only** — it cannot receive. As specified, a node can do blind repetition, not acknowledgement. Either accept blind 3× repeat and stop describing it as acknowledge-and-retry, or add a receiver and re-do both the cost and the battery arithmetic. **This changes a claim that is currently in the regulatory section, so it cannot be left open.**

**2. Confirm the gateway is a microcontroller.** S$11–13 does not buy a Linux board. If the team has been imagining a Raspberry Pi, the cost figure is wrong; if it has been imagining an ESP32, then everything in §5 holds and nobody has written it down. Pick one and update the costing to match.

**3. What is the backhaul, and who pays for it?** A cellular module breaks the gateway budget on its own. WiFi means depending on somebody's router in a common area. Ethernet means a cable run. And the recurring subscription is a monthly per-block cost that deliberately sits outside the per-household figure. **Related and unresearched:** who grants permission to site a box in an HDB common area — town council, HDB, or the managing agent.

**4. Does a daily node heartbeat fit the battery budget?** §5.4 requires it; without it there is no way to tell a dead node from a quiet flat. It raises the message count from two a day to three, roughly half again on the energy budget. Re-run the 27 mAh/year arithmetic. If 3–5 years no longer holds, the honest answer is to lower the public claim, not to drop the heartbeat.

**5. Does Model Studio handle Tamil well enough?** Feed it real Tamil audio before promising four languages. If it does not, scope v1 to three and route Tamil to a human, openly.

**6. WhatsApp Business API access — under whose business entity, and starting when?** It is the only non-Alibaba component in the design and it has the longest lead time. A student team has no business entity; a partner operator does, and there is no partner. **Decide the fallback by mid-January** rather than discovering the problem in late February.

**7. Does the 7-day reassignment timer fire without a human?** The sources do not say. The 4h and 12h timers chase; the 7-day timer *moves a case to a different organisation*, which is a more consequential act. `memory/01` §6.4 names this as unspecified. It is a one-line decision with a real ethical weight.

**8. Which clock is authoritative?** This file says the gateway's, with a trust flag, and that the cloud never restamps. Confirm it, because once baselines are computed from one choice, changing it invalidates them.

**9. Is Singapore-only inference a requirement or a preference?** With synthetic data it changes nothing. For a pilot it is one of the first three questions anyone will ask. Decide it now, while it is free.

**10. Who may read the event log, and for how long is it kept?** `memory/01` §6.6: *"An append-only log of a person's door-opening patterns is sensitive. Nothing says how long it is kept, who may read it, or what happens to it if she withdraws."* That is `design/04`'s question, but it has an architectural consequence this file needs an answer to: whether the log needs per-row expiry and per-field access control, or whether retention is handled by deleting whole households. **Answer it before the schema is written, not after.**

---

*End of file. Companion design documents: `design/02` (data model), `design/03` (baseline and scoring algorithms), `design/04` (enrolment, retention and operational procedures). Source of truth remains `report/FACTS.md`.*
