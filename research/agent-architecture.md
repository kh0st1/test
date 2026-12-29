# The agent: chasing, memory, and hallucination control

**29 Dec 2026**
Covers: how the agent chases a case to resolution, model choice, memory and context storage,
hallucination defences, and WhatsApp setup.

---

## 1. The agent does not remember to chase — the system schedules it

This is the single most important design decision here. **LLMs are unreliable at
remembering to follow up.** If "chase the referral in three days" lives only in a model's
context, it will be forgotten.

So: **chasing is a state machine in a database with scheduled triggers. The agent executes
the chase; it does not decide to.**

### Case lifecycle

| State | Advances when | SLA | Chase if breached |
|---|---|---|---|
| `identified` | Risk score crosses threshold | — | — |
| `offered` | Agent proposes a pathway to her | 24 h | Re-ask, softer wording |
| `consented` / `declined` / `no_response` | She answers | 48 h | Staff phone call |
| `referred` | Referral sent to partner org | — | — |
| `acknowledged` | Org confirms receipt | 3 days | Chase the org, then escalate to staff |
| `scheduled` | Org books the service | 7 days | Chase the org |
| `delivered` | Service actually happened | 14 days | Chase, flag as stalled |
| `verified` | Sensors or a visit confirm effect | 21 days | **Reopen the case** |
| `closed` | Outcome confirmed | — | — |

Every state has an owner, a deadline and an escalation path. **`verified` is the one that
matters** — a referral that was delivered but produced no measurable improvement reopens,
which is what "tracking to resolution" actually means.

Implementation: a scheduler (EventBridge + Function Compute timer) sweeps for breached SLAs
and enqueues chase actions. Deterministic, auditable, testable without an LLM.

---

## 2. Model choice — tiered, on Alibaba Cloud Model Studio

Using one big model for everything is the expensive mistake. Three tiers by job:

| Job | Model | Why |
|---|---|---|
| Intent classification, flag extraction | **Qwen-Turbo** | Very high volume, trivial task |
| Conversation with her | **Qwen-Plus** | Needs warmth, nuance, multilingual |
| Weekly case review, difficult escalation reasoning | **Qwen-Max** | Low volume, high stakes |

**Voice notes:** Alibaba Cloud **Intelligent Speech Interaction** for ASR. The earlier
decision stands — text out, voice or text back. Four official languages; dialect as future
work.

Qwen is the right family here: it is native to the hackathon's cloud and strong on Chinese,
which matters for this cohort.

---

## 3. Memory — three kinds, never conflated

Conflating these is how care agents go wrong.

| Kind | Contents | Store | In LLM context? |
|---|---|---|---|
| **Case state** | Lifecycle, referrals, consents, SLAs | ApsaraDB RDS **PostgreSQL** | Injected as structured facts |
| **Episodic** | What she said, when | Transcripts in **OSS**, index in RDS | Rolling summary + last N turns only |
| **Knowledge** | Service catalogue, eligibility rules, SOPs | **RAG** (see §4) | Retrieved per turn, with citations |
| *Sensor series* | *Raw readings* | ***Tablestore*** | *Never — only computed metrics* |

**Never replay full history into context.** Keep a rolling summary plus the last few turns.
Full transcripts stay in OSS for audit, not for prompting.

---

## 4. RAG — your proposal, with one important correction

RAG on OSS-stored files is the right call, **but only for the right content.**

| ✅ Belongs in RAG | ❌ Does NOT belong in RAG |
|---|---|
| Service and organisation catalogue | Her case state |
| Eligibility criteria (ComCare, subsidies, schemes) | Her sensor readings |
| Operator SOPs and escalation policy | Her risk score |
| Transport, meal delivery, befriending options | Anything that must be **exact** |

**The correction:** retrieve *knowledge*, query *her record*. Putting person-specific facts
into a vector store means they come back fuzzy and ranked — which is how an agent ends up
confidently wrong about whether a specific person already receives meal delivery. Her facts
are fetched by primary key, not by similarity.

**Alibaba stack for RAG:**
- **OSS** — source documents
- **Model Studio (Bailian)** built-in knowledge base, or **AnalyticDB for PostgreSQL**
  with vector support for more control
- **text-embedding-v3** for embeddings

---

## 5. Hallucination control — six layers

In a care system this is the part that must not be hand-waved.

**1. The model never recalls facts about her.** Every person-specific fact is *injected*
from the database into the prompt as structured context. If a fact is not in the injected
context, the correct answer is "I don't know, let me check." The model composes language
around given facts; it never supplies them.

**2. Constrained action space.** The agent cannot invent an action. It emits structured
JSON selecting from an enumerated set — `offer_pathway`, `ask_clarifying_question`,
`confirm_consent`, `escalate_to_staff`, `acknowledge_and_close` — validated against a schema
before anything is sent. An unparseable or out-of-vocabulary action is dropped and retried,
never delivered.

**3. No unverified service claims.** Any organisation, scheme, phone number or eligibility
rule in an outgoing message must appear in the retrieved context. Enforced by
**post-generation validation**: scan the drafted message for named entities and check each
against the retrieval set. Fail → fall back to "let me check with a staff member."

**4. Human in the loop at the consequential step.** The agent converses and gathers consent
freely. **Sending a referral to a partner organisation is staff-approved**, at least
initially. This is also politically necessary — no AAC will let an AI file referrals in its
name on day one.

**5. Hard refusal to diagnose.** Never medical advice or interpretation. *"I've noticed
you've been getting up more at night — shall I ask a nurse to call you?"* **not** *"this
could be a urinary infection."* This is a system-prompt hard rule plus an output filter.

**6. Full reproducibility.** Every outgoing message is logged with the exact retrieved
context and injected facts that produced it. Any bad output must be reproducible and
auditable. Non-negotiable in care.

---

## 6. WhatsApp — the constraint nobody expects

### The 24-hour window

WhatsApp Business Platform only permits **free-form** messages within **24 hours of her last
message**. Outside that window you may send **only pre-approved template messages**.

**This directly constrains a proactive check-in agent**, because initiating contact is the
entire point.

Consequences for the design:
- Every **proactive check-in must be an approved template** — *"Hi Mdm Tan, just checking
  in — how are you feeling today?"* with quick-reply buttons
- Once she replies, a 24 h free-form window opens and the agent converses naturally
- Templates need **Meta approval**, take ~1–2 days, and can be **rejected**
- Each template-initiated conversation is **billed** per conversation

So conversation design is: *template opens the door → she replies → real conversation
happens inside the 24 h window → agent closes the loop before it expires.*

### Setup path

1. Meta Business account + business verification
2. A dedicated phone number (cannot already be on consumer WhatsApp)
3. Either **Cloud API direct** (cheaper, more work) or a **BSP** — Twilio, 360dialog,
   Gupshup, Infobip (faster onboarding, higher per-message cost)
4. Public HTTPS webhook → on Alibaba: **API Gateway → Function Compute**
5. Submit templates for approval

### My recommendation for the hackathon

**Build on Telegram for the demo; architect the messaging layer behind an interface so
WhatsApp drops in for production.**

| | Telegram | WhatsApp |
|---|---|---|
| Setup time | Minutes | Days to weeks |
| Business verification | None | Required |
| Template pre-approval | None | Required |
| 24 h window | None | Yes |
| Cost | Free | Per conversation |
| Elderly adoption in SG | Low | **Very high** |

WhatsApp wins on the only thing that matters in production — she already has it. But
business verification and template approval will eat days you do not have before 4 March.
Demo on Telegram, present WhatsApp as the production channel, and keep
`MessagingChannel` as a clean interface with two implementations. Say this openly in the
pitch; it reads as engineering judgement, not a shortcut.

---

## 7. Alibaba Cloud service map

| Layer | Service |
|---|---|
| Sensor ingest | **IoT Platform** (MQTT) → **Function Compute** |
| Sensor time-series | **Tablestore** |
| Case state, consents, referrals | **ApsaraDB RDS for PostgreSQL** |
| Transcripts, documents | **OSS** |
| RAG / vector | **Model Studio knowledge base** or **AnalyticDB for PostgreSQL** |
| LLM | **Qwen-Turbo / Plus / Max** via Model Studio |
| Voice notes → text | **Intelligent Speech Interaction** |
| Chase scheduling | **EventBridge** + Function Compute timers |
| Inbound webhook | **API Gateway** → Function Compute |
| Queue | **MNS** or **RocketMQ** |

---

## 8. Open items

- **Template wording must be drafted and submitted early** if WhatsApp is in scope for the
  demo — approval latency is the long pole
- Consent capture needs to satisfy the ICCP model consent clause (see
  `data-sharing-landscape.md` §1) — worth checking the exact wording maps
- Who owns the staff-approval step in a real AAC workflow, and what their tolerance is for
  reviewing agent-drafted referrals
