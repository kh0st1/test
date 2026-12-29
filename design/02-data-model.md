# Gotong — The Data Model

**Status: first design. Nothing here was inherited; cases and referrals existed only as prose before this file.**

**What this file is.** A concrete schema for the behaviour described in `memory/01-purpose-and-architecture.md`, with the reasoning for every structural choice. It is a design document, not an implementation — nothing has been built, no database exists, and no part of this has been tested against real data.

**How the markings work.**
- Plain text = follows directly from `report/FACTS.md` or `memory/01-purpose-and-architecture.md`.
- **[ASSUMED]** = my own choice. Not in any source. Somebody should agree or overrule it.
- **[AMBIGUOUS]** = the behaviour documents do not say what must be stored here. These are decisions waiting for a human, and they are the most important lines in this file.

Dialect is PostgreSQL. `operator_id` appears on nearly every table; the reason is in §1.4.

**Revised after `04-operational-procedures.md`**, which was written in parallel and settled four things this file had left open. The affected sections are **§5.3** (four enrolment consents, replacing a flat consent vocabulary that could not record a decline), **§5.6** (pause as a participation state), **§9.5** (the neighbour responder, which I had declined to invent), **§11.1** (the decision log holding no content), and **§12.4** (four withdrawal doors, replacing a three-value scope). Each of those sections says what it replaced and why.

---

## Contents

1. [Which database, and why](#1-which-database-and-why)
2. [The entity map](#2-the-entity-map)
3. [Identity — the hard part](#3-identity--the-hard-part)
4. [Dwellings and places](#4-dwellings-and-places)
5. [Consent as data](#5-consent-as-data) — including [the four enrolment consents](#53-the-four-enrolment-consents) and [pause](#56-participation-state-and-why-paused-must-be-a-state)
6. [Signals: raw reports vs. observations](#6-signals-raw-reports-vs-observations)
7. [Sensor data, which is different](#7-sensor-data-which-is-different)
8. [Cases, scoring and the ranked explanation](#8-cases-scoring-and-the-ranked-explanation)
9. [Contact budget and the reply classifier](#9-contact-budget-and-the-reply-classifier) — including [the neighbour responder](#95-the-neighbour-responder)
10. [Organisations, matching and referrals](#10-organisations-matching-and-referrals)
11. [The append-only decision log](#11-the-append-only-log)
12. [Retention and withdrawal](#12-retention-and-withdrawal) — including [the four doors](#124-four-doors-not-one)
13. [The two queries this schema exists to serve](#13-the-two-queries-this-schema-exists-to-serve)
14. [Every ambiguity, collected](#14-every-ambiguity-collected)

---

## 1. Which database, and why

The earlier reasoning in this project favoured a relational store. I re-derived it rather than inherit it, and reached the same answer by a slightly different route.

### 1.1 What the system actually has to do with data

Five workloads, and they are not alike:

| Workload | Shape | Volume |
|---|---|---|
| Find candidate people matching a fuzzy description near a block | Fuzzy text + geographic filter + ranking | Small data, hard query |
| Show every open case with who is holding it up | Multi-table join across case → referral → organisation → timers | Small data, hard query |
| Record an immutable transition | Append one row | Moderate, constant |
| Ingest node events | Append tiny rows, never updated | **High volume, low value each** |
| Prove a consent and escalation history after the fact | Point-in-time reconstruction | Rare, must be exact |

Four of the five are small-data problems with complicated correctness requirements. One of them — node events — is a large-data problem with almost no correctness requirement per row.

### 1.2 The derivation

Start from the invariants the behaviour documents impose, because invariants pick the database:

1. **A case closes only when every referral attached to it closes** (§4.14). That is a cross-row constraint checked at write time. It wants transactions.
2. **Climbing past a "no" requires a named human's sign-off and two independent signal types** (§4.5), and must be provable later. That is referential integrity plus an immutable audit trail.
3. **The coordinator's view is a projection of the log, not a separate record** (§4.13). That is a read model derived by joining — exactly what a query planner is for.
4. **Merges must be reversible** — committed to publicly. That means links between identities are *rows that can be revoked*, not an irreversible rewrite of a document.
5. **Contact budget: 48h gap, 3 per 10 days, interval doubles after a refusal** (§4.8). That is a windowed aggregate over a person's contact history, evaluated before every send.

Every one of those is a relational strength. Invariants 1, 2 and 4 are actively hostile to a document store, where the natural move — nest referrals inside the case document — makes the closure rule easy but makes "every open case grouped by the organisation holding it up" a full scan, and makes a reversible merge mean rewriting documents.

Invariant 5 is the one that settles it. The contact budget is a windowed aggregate (`count(*) over the last 10 days`, `max(sent_at)`), evaluated on the hot path before every outbound message. SQL window functions do this in one statement. Anything else re-implements them in application code and gets the boundary conditions wrong.

### 1.3 The answer

**PostgreSQL 16+ for everything except node events.** Specifically:

- **`pg_trgm`** for fuzzy name matching (trigram similarity + GIN index) — this is the candidate-generation engine in §3.
- **`fuzzystrmatch`** for phonetic matching, which matters more than usual here because names are romanised inconsistently across Chinese, Malay and Tamil (`Tan Ah Kow` / `Chen Ya Gou`).
- **No PostGIS, at least not initially.** **[ASSUMED]** Singapore addresses are already a near-perfect hierarchical key — postal code identifies a block exactly. "Near this block" is a join on postal code, not a spatial query. Add PostGIS only if "within 400m" becomes a real requirement for organisation service areas; right now service areas are expressed as block lists.
- **Row-level security** per `operator_id`, enforced in the database rather than the application, because the data is health-adjacent and the buyer is an organisation that will ask.

**Node events go in a separate store.** TimescaleDB (a Postgres extension, so same connection and same SQL) or ClickHouse. §7 explains the split and why it is worth the extra moving part.

**[ASSUMED]** Postgres version and extension choices are mine. No source names a database.

### 1.4 Multi-tenancy

The buyer is a multi-centre operator (FACTS §8). Two operators must never see each other's people, and the same senior may genuinely be known to two operators. So:

- `operator_id` on every table holding client data.
- Identity clusters are **scoped to an operator**. We do not build a national identity graph across operators. That would be a far more valuable product and a far harder sell, and nobody has agreed to it.
- **[AMBIGUOUS]** Nothing in the sources says whether one deployment serves many operators or each operator gets their own. Single-schema-with-RLS is cheaper to run; separate databases are easier to explain to a procurement officer. I have assumed single schema with RLS. This is reversible early and expensive to reverse late.

---

## 2. The entity map

```mermaid
erDiagram
    OPERATOR ||--o{ CENTRE : "runs"
    OPERATOR ||--o{ PERSON : "scopes"

    PERSON ||--o{ PERSON_RECORD : "cluster of"
    PERSON_RECORD }o--|| SOURCE_SYSTEM : "came from"
    PERSON ||--o{ MERGE_EVENT : "history of"
    MERGE_EVENT ||--o{ MERGE_EVIDENCE : "justified by"
    PERSON_RECORD ||--o{ MATCH_CANDIDATE : "proposed for"
    PERSON_RECORD ||--o{ IDENTIFIER : "has"

    PERSON }o--o| DWELLING : "resides at"
    DWELLING }o--|| BLOCK : "in"
    PERSON_RECORD }o--o| DWELLING : "asserts"

    PERSON ||--o{ ENROLMENT : "has"
    ENROLMENT ||--|| THRESHOLD_DISCLOSURE : "told her"
    ENROLMENT ||--|{ ENROLMENT_CONSENT : "four yeses"
    ENROLMENT_CONSENT }o--|| CONSENT_DOMAIN : "for"
    PERSON ||--o{ CONSENT_GRANT : "gave"
    PERSON ||--o{ REFUSAL : "gave"
    CONSENT_GRANT }o--o| REFERRAL : "unlocked"
    PERSON ||--o{ PARTICIPATION_EPISODE : "active, paused, out"

    PERSON ||--o{ RAW_REPORT : "about"
    RAW_REPORT ||--o{ OBSERVATION : "extracted into"
    OBSERVATION }o--|| SIGNAL_TYPE : "is of"
    SIGNAL_TYPE }o--|| CHANNEL : "arrives on"

    PERSON ||--o{ BASELINE_METRIC : "normal for"
    OBSERVATION }o--o| BASELINE_METRIC : "compared against"

    PERSON ||--o{ CASE : "subject of"
    CASE ||--o{ SCORING_RUN : "scored by"
    SCORING_RUN ||--o{ CASE_SIGNAL : "ranked list"
    CASE_SIGNAL }o--|| OBSERVATION : "cites"

    CASE ||--o{ REFERRAL : "split into"
    REFERRAL }o--|| ORGANISATION : "sent to"
    ORGANISATION ||--o{ SERVICE_OFFERING : "can do"
    ORGANISATION ||--o{ SERVICE_AREA : "serves"
    SERVICE_AREA }o--|| BLOCK : "covers"
    REFERRAL ||--o{ REFERRAL_TIMER : "chased by"

    PERSON ||--o{ CONTACT_ATTEMPT : "received"
    CONTACT_ATTEMPT ||--o| REPLY : "answered by"
    REPLY ||--|| REPLY_CLASSIFICATION : "classified as"

    PERSON ||--o{ RESPONDER_ASSIGNMENT : "she named them"
    RESPONDER_ASSIGNMENT }o--|| RESPONDER : "of"
    RESPONDER_ASSIGNMENT ||--o{ KNOCK_REQUEST : "asked to knock"
    KNOCK_REQUEST }o--o| REFUSAL : "sent them away"

    PERSON ||--o{ NODE_INSTALL : "has"
    NODE_INSTALL }o--|| NODE : "of"
    NODE }o--|| GATEWAY : "reports via"
    NODE_INSTALL ||--o{ NODE_HEALTH : "monitored by"

    PERSON ||--o{ WITHDRAWAL : "may issue"
    EVENT_LOG }o--o| PERSON : "concerns"
```

### Why each entity is separate from its neighbours

| Entity | Why it is not folded into its neighbour |
|---|---|
| **operator** / **centre** | A centre is where a coordinator sits; an operator is who signs the contract and owns the data. The buyer and the user are different roles (FACTS §8) and the schema should not pretend otherwise. |
| **person** | The cluster, not the record. It is the thing a case attaches to and the thing that survives a merge or an un-merge. It holds almost no attributes of its own — see §3.2. |
| **person_record** | One row per *source system's view* of a human. Separate from `person` because a merge must be reversible: if the operator's spreadsheet and the WhatsApp number turn out to be two different women, we detach a membership row, and both records are still intact and still carry their own attributes. |
| **identifier** | A phone number or NRIC fragment can move between people (reassigned mobile numbers are real). Separate from `person_record` so an identifier can be retired with dates rather than overwritten. |
| **dwelling** | Separate from person because descriptions ("the auntie on the seventh floor") are about *places*, and because a person can move while the sensors stay. §4. |
| **enrolment** | Separate from person because she can enrol, withdraw and enrol again, and each episode has its own disclosure. |
| **threshold_disclosure** | Separate and immutable, because "she was told those exact thresholds" is load-bearing and the thresholds will change over time. Folding it into enrolment as mutable columns destroys the one fact we most need to prove. §5.2. |
| **enrolment_consent** / **consent_domain** | Four rows per enrolment, one per domain. Separate from `enrolment` because four booleans on the enrolment row would make "she declined" and "nobody asked" the same value. §5.3. |
| **consent_grant** / **refusal** | Separate tables, not one with a boolean. They carry different fields, different consequences, and a refusal is recorded *against the tier that asked* — a dimension a yes does not have. §5.4. |
| **participation_episode** | Separate from `person.status` because `paused` has to be answerable *as at a past date* — a baseline window straddling a pause must exclude those days rather than read them as inactivity. §5.6. |
| **responder** / **responder_assignment** | Separate from each other because the person and the pairing are different things: one neighbour may be assigned to more than one senior, and an assignment requires **two** independent yeses that the responder row cannot carry. §9.5. |
| **knock_request** | Separate from `contact_attempt` because a knock is a contact with *a third party acting on our behalf*, has its own cap, and its fourth outcome is a Tier 2 refusal by her rather than a result about her. §9.5. |
| **raw_report** | The thing a human or a channel actually produced, kept verbatim. Separate from observation because extraction is lossy, re-runnable, and sometimes wrong. §6.1. |
| **observation** | One structured fact, extracted. Separate because one report yields several facts ("my knee hurts, I won't take the stairs" = a refusal *and* a mobility observation *and* an explanation of absent attendance — FACTS §4.9), and because the ranked signal list cites facts, not paragraphs. |
| **signal_type** / **channel** | Reference tables carrying reliability weights. Separate because "two independent signal types" (§4.5) needs a definition of independence that lives in data, not in code. §6.3. |
| **baseline_metric** | Separate from observation because a baseline is *her* normal, computed over the two-week learn period and then continuously, and must be queryable at the time a score was computed. |
| **case** | Separate from person because a person has many cases over years, and because the ladder, scoring and referrals all attach to the episode, not the human. |
| **scoring_run** | Separate from case because urgency and confidence change, and the coordinator must be able to see what the score was *when the referral was released*. A column on `case` would be overwritten and the audit would be gone. §8.2. |
| **case_signal** | The ranked list. Separate because it is a many-to-many between a scoring run and the observations that drove it, with an order and a weight. |
| **referral** | Separate from case because a case splits into several, each with its own state and timers, and a case closes only when all of them close (§4.14). This is the single most load-bearing cardinality in the design. |
| **referral_timer** | Separate because the three timers (4h, 12h, 7d) have different triggers and different actions, and a stalled timer needs to be findable by a scheduler without scanning referrals. |
| **contact_attempt** | Separate from referral because contacts go *to her* and referrals go *to organisations*. These are the two escalations that must never be confused (§5 of the architecture file). Separate tables make confusing them a type error. |
| **reply** / **reply_classification** | Separate because the classifier may be re-run with a better model and the original words must not move, and because "the reply doesn't parse" is a classification outcome, not a failure to store. |
| **node_install** | Separate from `node` because hardware is replaced, moved and re-flashed, and an event must resolve to the person who lived there *at that time*, not the person who lives there now. |
| **node_health** | Separate because a dead sensor produces exactly the pattern we are looking for, and the sources never address this. §7.4. |
| **event_log** | One append-only **decision** log for every transition. Separate from everything because it is the only table with no `UPDATE` or `DELETE` grant — and it holds **no content**, only self-contained justifications, so content can be destroyed without orphaning it. §11, §11.1. |

---

## 3. Identity — the hard part

The architecture file names this as a gap: *"no account of how a senior's identity is keyed across the operator's existing records and the sensor stream."* It is also the thing most likely to cause real harm if it is got wrong, because a wrong link puts one woman's decline on another woman's record.

### 3.1 What has to be reconciled

Four kinds of handle on the same human, with nothing in common:

1. **An operator's existing client record** — a name, maybe a partial NRIC, an address, a date of birth, however their spreadsheet or case system spells it.
2. **A sensor stream** — a node ID bound to a door in a flat. It knows a *dwelling*, not a person.
3. **A WhatsApp number** — an E.164 string. Often her daughter's phone, which is the whole problem.
4. **A neighbour's description** — *"the auntie on the seventh floor who used to come to the Tuesday group."* A block, a floor, a fragment of behaviour, no name.

These do not reconcile to each other directly. They reconcile through **the dwelling** and through **a cluster**.

### 3.2 The structure: cluster and membership, never destructive merge

```sql
-- The cluster. Deliberately almost empty: it is an identity, not a record.
CREATE TABLE person (
    person_id        uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    operator_id      uuid NOT NULL REFERENCES operator(operator_id),
    display_name     text,                   -- denormalised from the preferred record, for the dashboard only
    preferred_lang   text,                   -- BCP-47: 'zh-SG','ms-SG','ta-SG','en-SG'
    current_dwelling_id uuid REFERENCES dwelling(dwelling_id),
    status           text NOT NULL DEFAULT 'active'
                     CHECK (status IN ('active','withdrawn','deceased','archived')),
    created_at       timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT person_lang_known CHECK (preferred_lang IS NULL OR length(preferred_lang) BETWEEN 2 AND 12)
);

-- One source system's view of a human. Attributes live HERE, not on person.
CREATE TABLE person_record (
    person_record_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    operator_id      uuid NOT NULL REFERENCES operator(operator_id),
    source_system_id uuid NOT NULL REFERENCES source_system(source_system_id),
    external_ref     text,                   -- the id in their system, if it has one
    name_raw         text,                   -- exactly as given, never cleaned in place
    name_normalised  text GENERATED ALWAYS AS (lower(regexp_replace(name_raw,'[^a-zA-Z ]','','g'))) STORED,
    name_phonetic    text,                   -- dmetaphone(), populated on write
    dob              date,
    dob_precision    text CHECK (dob_precision IN ('day','month','year','decade')),
    sex              text CHECK (sex IN ('F','M','other','unknown')),
    nric_last4       text CHECK (nric_last4 ~ '^[0-9]{3}[A-Z]$'),  -- last 4 only; never the full NRIC
    asserted_dwelling_id uuid REFERENCES dwelling(dwelling_id),
    raw_payload      jsonb,                  -- whatever else their export contained
    ingested_at      timestamptz NOT NULL DEFAULT now(),
    UNIQUE (source_system_id, external_ref)
);

CREATE INDEX person_record_name_trgm ON person_record USING gin (name_normalised gin_trgm_ops);
CREATE INDEX person_record_phonetic  ON person_record (name_phonetic);
CREATE INDEX person_record_dwelling  ON person_record (asserted_dwelling_id);

-- Membership: the reversible join. THIS is what a "merge" writes.
CREATE TABLE person_record_membership (
    membership_id    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    person_id        uuid NOT NULL REFERENCES person(person_id),
    person_record_id uuid NOT NULL REFERENCES person_record(person_record_id),
    linked_at        timestamptz NOT NULL DEFAULT now(),
    linked_by        text NOT NULL,          -- 'matcher:v3' or a user id
    link_method      text NOT NULL CHECK (link_method IN ('deterministic','probabilistic_auto','human_confirmed','human_created')),
    match_score      numeric(5,4),           -- null for deterministic and human_created
    revoked_at       timestamptz,
    revoked_by       text,
    revoke_reason    text,
    -- a record belongs to at most one cluster at a time
    EXCLUDE (person_record_id WITH =) WHERE (revoked_at IS NULL)
);
```

The `EXCLUDE` constraint is doing real work: a source record can sit in exactly one live cluster, but its history of past memberships is preserved as revoked rows. **This is what makes a merge reversible by construction rather than by procedure.** No data is rewritten when two records are linked. Un-merging sets `revoked_at` and creates a new cluster; every attribute, every observation and every log line stays exactly where it was.

```sql
CREATE TABLE merge_event (
    merge_event_id   uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    operator_id      uuid NOT NULL,
    kind             text NOT NULL CHECK (kind IN ('link','unlink','split','cluster_created')),
    surviving_person_id uuid REFERENCES person(person_id),
    absorbed_person_id  uuid REFERENCES person(person_id),
    decided_by       text NOT NULL,
    decided_at       timestamptz NOT NULL DEFAULT now(),
    rationale        text,
    reverses_merge_event_id uuid REFERENCES merge_event(merge_event_id)
);

-- The evidence that justified it, frozen at decision time.
CREATE TABLE merge_evidence (
    merge_evidence_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    merge_event_id    uuid NOT NULL REFERENCES merge_event(merge_event_id),
    feature           text NOT NULL,         -- 'name_trigram','dob_exact','dwelling_exact','phone_exact','nric_last4'
    left_value        text,                  -- values as they were, not as they are now
    right_value       text,
    agreement         numeric(5,4) NOT NULL,
    weight            numeric(6,3) NOT NULL
);
```

`merge_evidence` stores the *values at decision time*, not references to them. If someone later corrects a date of birth, the question "was that merge reasonable on what we knew?" is still answerable. That is what "reversible with its evidence intact" has to mean.

### 3.3 Candidate generation

Full pairwise comparison is not an option at operator scale (a 25-centre operator with 2,000 clients each is 50,000 records; pairwise is 1.25 billion comparisons). So: **blocking keys.** A candidate pair must agree on at least one of these before it is scored at all.

| Blocking key | Why | Index |
|---|---|---|
| Exact postal code (= block) | Singapore postal codes identify a single block. Strongest and cheapest block. | btree on `dwelling.postal_code` |
| Postal code + floor | For descriptions that have no name at all | composite btree |
| Normalised phone number (E.164) | Exact, but beware shared and reassigned numbers | btree, unique per live identifier |
| `nric_last4` | Last 4 of NRIC is widely quoted in Singapore records and is a strong partial key | btree |
| Name trigram similarity > 0.3 | Catches romanisation variants | GIN `gin_trgm_ops` |
| Double-metaphone of name | Catches *Tan/Tang/Thahn* | btree |

**[ASSUMED]** The trigram threshold of 0.3 and the whole blocking-key list are mine. No source discusses matching at all.

### 3.4 Scoring

A weighted agreement score, in the Fellegi–Sunter tradition: each feature contributes `log(m/u)` when it agrees and a penalty when it disagrees, where *m* is the probability of agreement among true matches and *u* among non-matches.

```sql
CREATE TABLE match_feature_weight (
    feature      text PRIMARY KEY,
    m_prob       numeric(6,5) NOT NULL,    -- P(agree | same person)
    u_prob       numeric(6,5) NOT NULL,    -- P(agree | different people)
    model_version text NOT NULL
);
```

**[ASSUMED]** Starting weights, to be replaced the moment there is real labelled data:

| Feature | Agreement weight | Disagreement penalty | Note |
|---|---|---|---|
| `nric_last4` exact | +8.0 | −6.0 | Nearly decisive both ways |
| `dwelling` exact | +4.5 | −1.0 | Strong, but co-residence and moves exist |
| `dob` exact (day precision) | +4.0 | −5.0 | Disagreement is a strong negative |
| `phone` exact | +3.0 | −0.5 | Often the daughter's phone, so weak disagreement penalty |
| Name trigram ≥ 0.85 | +3.0 | — | |
| Name phonetic match | +1.5 | −1.5 | |
| `sex` | +0.2 | −4.0 | Agreement says nothing; disagreement says a lot |
| Block but not unit | +1.0 | — | |

Normalise to 0–1 via a logistic transform so thresholds are interpretable.

### 3.5 Thresholds: auto-link, queue, discard

| Band | Action |
|---|---|
| score ≥ **0.95** *or* a deterministic key matches (`nric_last4` + `dob` + same block) | **Auto-link.** Write membership with `link_method='probabilistic_auto'`, log it, and surface it on the person's record as reviewable. |
| **0.60 ≤ score < 0.95** | **Queue for a human.** Row in `match_candidate`, shown in the coordinator's review list. Nothing is linked. |
| score < **0.60** | **Discard**, but keep the pair hash for 90 days so the same near-miss is not re-queued daily. |

```sql
CREATE TABLE match_candidate (
    match_candidate_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    operator_id      uuid NOT NULL,
    left_record_id   uuid NOT NULL REFERENCES person_record(person_record_id),
    right_record_id  uuid NOT NULL REFERENCES person_record(person_record_id),
    score            numeric(5,4) NOT NULL,
    model_version    text NOT NULL,
    features         jsonb NOT NULL,        -- per-feature agreement and weight, for the reviewer to read
    state            text NOT NULL DEFAULT 'pending'
                     CHECK (state IN ('pending','accepted','rejected','superseded')),
    decided_by       text,
    decided_at       timestamptz,
    created_at       timestamptz NOT NULL DEFAULT now(),
    CHECK (left_record_id < right_record_id),      -- canonical ordering, one row per pair
    UNIQUE (left_record_id, right_record_id, model_version)
);
```

**[ASSUMED]** 0.95 and 0.60 are my numbers. They encode a deliberate asymmetry: a wrong link is worse than a missed one, because a wrong link merges two women's health trajectories and a missed one merely leaves a duplicate. Both numbers should be tuned on labelled data before anything goes near a real client list, and until then the honest position is that **auto-link should probably be disabled entirely for the pilot** and everything above 0.60 reviewed by a person. **[ASSUMED]**

### 3.6 "The auntie on the seventh floor"

A neighbour's description resolves to nobody. It must still be storable, because discarding it loses a real signal, and it must not create a phantom person.

```sql
CREATE TABLE unresolved_subject (
    unresolved_subject_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    operator_id      uuid NOT NULL,
    raw_report_id    uuid NOT NULL REFERENCES raw_report(raw_report_id),
    block_id         uuid REFERENCES block(block_id),
    floor_low        int,
    floor_high       int,
    descriptors      jsonb,    -- {"sex":"F","apparent_age":"70s","language":"hokkien","attended":"tuesday group"}
    resolved_person_id uuid REFERENCES person(person_id),
    resolved_by      text,
    resolved_at      timestamptz,
    created_at       timestamptz NOT NULL DEFAULT now()
);
```

The resolution query is the first of the two hard queries in §1, and it is in §13.1. Note what the structure refuses to do: an unresolved subject **does not** become a `person` row until a human resolves it. Candidate generation can propose; it cannot create a human being from a rumour.

**[AMBIGUOUS]** The sources rank a neighbour report at near-zero value because nobody installs an app to report a neighbour — but they do not say whether such reports are accepted at all, or through what. If there is no channel, this table is dead weight. If there is one (a coordinator typing what a neighbour said at the void deck, which is the realistic version), it is needed. I have assumed the coordinator-typed version.

---

## 4. Dwellings and places

```sql
CREATE TABLE block (
    block_id     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    postal_code  char(6) NOT NULL UNIQUE,        -- identifies an HDB block exactly
    block_no     text NOT NULL,
    street       text NOT NULL,
    town         text,
    subregion    text,                           -- one of AIC's 85; used for organisation matching
    storeys      int
);

CREATE TABLE dwelling (
    dwelling_id  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    block_id     uuid NOT NULL REFERENCES block(block_id),
    floor        int,
    unit         text,
    flat_type    text,                           -- '1-room','2-room','3-room',... ; relevant to targeting
    UNIQUE (block_id, floor, unit)
);

CREATE TABLE residency (
    residency_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    person_id    uuid NOT NULL REFERENCES person(person_id),
    dwelling_id  uuid NOT NULL REFERENCES dwelling(dwelling_id),
    valid_from   date NOT NULL,
    valid_to     date,
    EXCLUDE USING gist (person_id WITH =, daterange(valid_from, valid_to) WITH &&)
);
```

`residency` is bitemporal on purpose. A node event timestamped last March must resolve to whoever lived there last March. Without this the schema silently attributes one woman's door openings to the next tenant.

**Why dwelling is separate from person:** the sensors are bound to a flat, a neighbour's description is about a floor, an organisation's service area is a list of blocks, and the person can move. Four of the system's inputs are keyed by place, not by human.

---

## 5. Consent as data

> *Consent that lives in prose cannot be enforced; consent in the schema can.* That is the whole point of this section.

### 5.1 Enrolment

```sql
CREATE TABLE enrolment (
    enrolment_id     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    person_id        uuid NOT NULL REFERENCES person(person_id),
    centre_id        uuid NOT NULL REFERENCES centre(centre_id),
    enrolled_at      timestamptz NOT NULL,
    enrolled_by      text NOT NULL,            -- the named staff member who did the 20-minute visit
    language_used    text NOT NULL,            -- what language the explanation was actually given in
    family_contact_id uuid REFERENCES contact_person(contact_person_id),
    baseline_start   date NOT NULL,
    baseline_ends    date NOT NULL,            -- baseline_start + 14 days
    ended_at         timestamptz,
    end_reason       text CHECK (end_reason IN ('withdrawn','deceased','moved_away','operator_ended',NULL)),
    threshold_disclosure_id uuid NOT NULL REFERENCES threshold_disclosure(threshold_disclosure_id),
    CHECK (baseline_ends > baseline_start)
);
```

`language_used` is not decoration. "In her language" appears throughout the design; if the explanation was given in English to a Hokkien speaker, the consent is weaker, and that should be visible rather than inferable.

**[AMBIGUOUS]** The sources never say what she signs, what form it takes, or whether consent is captured on paper, in an app, or as a staff attestation. The schema records *that* she consented and *who says so*; it cannot by itself record a signature. The architecture file names this exact gap. A real deployment needs a `consent_artifact` table pointing at a scan or a recording, and I have not designed one because I would be inventing the enrolment procedure.

### 5.2 The thresholds she was told

```sql
-- Immutable. One row per version of the explanation. Never updated.
CREATE TABLE threshold_disclosure (
    threshold_disclosure_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    version_label    text NOT NULL,
    language         text NOT NULL,
    body_text        text NOT NULL,           -- the exact words used, in that language
    deterioration_days int NOT NULL,          -- condition 1 of the climb-past-a-no gate
    requires_second_signal_type boolean NOT NULL DEFAULT true,
    requires_coordinator_signoff boolean NOT NULL DEFAULT true,
    contact_min_gap_hours int NOT NULL DEFAULT 48,
    contact_max_per_window int NOT NULL DEFAULT 3,
    contact_window_days int NOT NULL DEFAULT 10,
    tier2_recipients_described text NOT NULL,  -- what she was told Tier 2 means
    created_at       timestamptz NOT NULL DEFAULT now()
);
REVOKE UPDATE, DELETE ON threshold_disclosure FROM application_role;
```

This is the most important table in the consent model and it looks trivial. **"Nothing happens that she was not warned about"** is only checkable if the warning is stored as a row with the numbers in it. When the product later tightens `deterioration_days` from 10 to 7, every woman enrolled under the old disclosure is still governed by the old numbers — and the gate check in §8.3 reads her disclosure, not the current configuration.

**[AMBIGUOUS]** No source gives `deterioration_days` a value. Every source says "a set number of days." The schema makes it a per-disclosure parameter so it can be set once and honoured per person, but **somebody still has to pick the number**, and the choice is clinical, not technical.

**[ASSUMED]** That the old disclosure binds rather than the current configuration. Nothing says this. The alternative — re-disclose to everyone on every change — is more honest and far more operationally painful. I chose the binding version because it never contacts her outside what she agreed to. It does mean the system carries several live rule sets at once, which the gate check must handle.

### 5.3 The four enrolment consents

**Settled by `04-operational-procedures.md` §1.4 after this file's first draft. It changes this section.** Enrolment captures **four separate consents**, asked in escalating order, and **three of the four can be declined while she still takes part**:

| # | Domain | What it unlocks | Declinable? |
|---|---|---|---|
| 1 | `sensors` | Two door nodes and the temperature reading | **No — this one is the floor.** Without a non-verbal channel there is nothing here the centre was not already doing |
| 2 | `messages` | WhatsApp check-ins at Tier 1 | **Yes.** Sensors but no messages makes the system a pure prioritiser for staff that never speaks to her |
| 3 | `contact_family` | Her named family circle is told at Tier 2 | **Yes.** She can enrol with no family in the circle at all |
| 4 | `neighbour_responder` | A named neighbour may be asked to knock | **Yes**, and separately from #3 |

```sql
CREATE TABLE consent_domain (
    domain          text PRIMARY KEY
                    CHECK (domain IN ('sensors','messages','contact_family','neighbour_responder')),
    description     text NOT NULL,
    ask_order       int NOT NULL UNIQUE,     -- 1..4; each ask is harder than the last
    is_declinable   boolean NOT NULL,        -- false for 'sensors' only
    blocks_tier     int                      -- which tier is unreachable without it
);

-- Four rows per enrolment, ALWAYS. A decline is recorded as explicitly as a yes.
CREATE TABLE enrolment_consent (
    enrolment_consent_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    enrolment_id     uuid NOT NULL REFERENCES enrolment(enrolment_id),
    domain           text NOT NULL REFERENCES consent_domain(domain),
    decision         text NOT NULL CHECK (decision IN ('granted','declined')),
    decided_at       timestamptz NOT NULL,
    recorded_by      text NOT NULL,          -- the named staff member at the visit
    language_used    text NOT NULL,
    explained_text   text,                   -- what she was told THIS domain meant
    teachback_note   text,                   -- one line of what she said back, not a transcript
    UNIQUE (enrolment_id, domain)
);

-- All four present, or the enrolment is not an enrolment.
CREATE OR REPLACE FUNCTION assert_four_consents() RETURNS trigger AS $$
BEGIN
  IF (SELECT count(*) FROM enrolment_consent WHERE enrolment_id = NEW.enrolment_id) <> 4 THEN
    RAISE EXCEPTION 'enrolment % does not carry all four consent decisions', NEW.enrolment_id;
  END IF;
  IF EXISTS (SELECT 1 FROM enrolment_consent ec JOIN consent_domain cd USING (domain)
             WHERE ec.enrolment_id = NEW.enrolment_id
               AND ec.decision = 'declined' AND NOT cd.is_declinable) THEN
    RAISE EXCEPTION 'enrolment % declines a non-declinable domain', NEW.enrolment_id;
  END IF;
  RETURN NEW;
END $$ LANGUAGE plpgsql;
```

**Why a row per domain rather than four booleans on `enrolment`.** Four booleans make *"she declined the neighbour responder"* and *"nobody asked her about the neighbour responder"* the same value. Those are completely different facts — one is a boundary to honour, the other is an incomplete enrolment. The four-row check makes the second state impossible to persist. The operations document states the requirement as **"it must be impossible to record blanket consent, because then it will be recorded,"** and a `CHECK` on a count is how that becomes true rather than aspirational.

`explained_text` and `teachback_note` per domain exist because each was explained separately. That is what *one yes unlocks one thing* means at enrolment, as opposed to mid-case.

> **This contradicts what I built.** My first draft modelled these as values in a flat `consent_grant.scope` vocabulary (`sensor_install`, `tier1_contact`, `tier2_family`, `tier2_neighbour`). That was compatible in spirit but **could not express a recorded decline at enrolment at all** — a decline would have had to be written as a `refusal`, and `refusal` carries `contact_interval_multiplier`. **Declining the neighbour responder at enrolment must not double her contact interval.** `consent_grant` (§5.4) now covers per-object consents only; the four domains live here. The four scope values above are removed from its vocabulary.

### 5.4 One yes unlocks one thing

```sql
CREATE TABLE consent_grant (
    consent_grant_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    person_id        uuid NOT NULL REFERENCES person(person_id),
    scope            text NOT NULL,           -- see scope table below
    scope_object_id  uuid,                    -- the specific referral/org this yes was about
    granted_at       timestamptz NOT NULL,
    granted_via      text NOT NULL CHECK (granted_via IN ('whatsapp_reply','in_person','phone','family_proxy')),
    source_reply_id  uuid REFERENCES reply(reply_id),   -- the actual words, if any
    expires_at       timestamptz,
    revoked_at       timestamptz,
    CHECK (scope_object_id IS NOT NULL)      -- every grant names the one thing it unlocked
);
```

`scope_object_id` is the enforcement mechanism for *one word in, one word out*. A yes to a cleaning referral is a row naming **that referral**. It cannot be read as a yes to a befriending visit, because nothing in the row refers to one. A system that stored `consent = true` on the person row would have to be *prevented* from over-reading; this one cannot over-read, because there is nothing there to over-read.

**[ASSUMED]** The scope vocabulary. No source enumerates it:

| Scope | What it unlocks |
|---|---|
| `referral:<service>` | One specific referral to one specific organisation |
| `data_share:<org>` | A named organisation may see a named subset |
| `responder_knock:<responder_id>` | One named responder may be asked to knock, this once |

The four enrolment domains are **not** in this vocabulary any more — they are rows in `enrolment_consent` (§5.3). `consent_grant` is now exclusively for *this specific thing, this once*, which is what `scope_object_id` was always for.

### 5.5 A refusal, recorded against the tier that asked

```sql
CREATE TABLE refusal (
    refusal_id       uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    person_id        uuid NOT NULL REFERENCES person(person_id),
    case_id          uuid REFERENCES "case"(case_id),
    tier             int NOT NULL CHECK (tier IN (1,2,3)),  -- the tier that asked
    scope_refused    text NOT NULL,                         -- same vocabulary as consent_grant.scope
    scope_object_id  uuid,
    refused_at       timestamptz NOT NULL,
    source_reply_id  uuid REFERENCES reply(reply_id),
    channel_closed   boolean NOT NULL DEFAULT true,         -- §4.6: it closes genuinely
    contact_interval_multiplier numeric(4,2) NOT NULL DEFAULT 2.0,  -- the doubling
    disclosed_need   boolean NOT NULL DEFAULT false         -- did the refusal contain a need?
);
```

Three fields here carry design commitments rather than data:

- **`tier`** — because *"after a no, the bar for contact goes up"* means the bar at the tier that was refused. A no at Tier 1 is not a no to everything.
- **`contact_interval_multiplier`** — the doubling rule, stored per refusal so it compounds correctly across successive refusals rather than being recomputed from a global constant.
- **`disclosed_need`** — *the refusal usually contains the need.* The flag exists so a coordinator can filter for refusals that said something useful. The *content* of what it disclosed is not here; it is in `observation` rows extracted from the same reply (§6.2). **Refusals are honoured and read at the same time**, and splitting those two across two tables is how the schema does both without one overriding the other.

**[AMBIGUOUS]** Nothing says how long a closed channel stays closed, or whether it ever reopens. `channel_closed` is a boolean with no expiry because the source says it closes *genuinely*, not until next week. If the real answer is "reopens after six months" or "reopens only on a new consent at enrolment", that is a column this table does not have.

### 5.6 Participation state, and why `paused` must be a state

**Settled by `04-operational-procedures.md` §2.2.** Pause is one of four ways out and it is a **distinct state that never auto-resumes**. It exists for a reason the schema has to protect:

> Without a pause option, someone wanting a break simply stops answering — and **that looks, to this system, exactly like deterioration. A missing pause option manufactures false alarms.**

A boolean cannot carry this, and neither can a column on `person`, because the scoring path needs to ask *"was she paused on 4 March?"* when recomputing a baseline over a window that straddles the pause.

```sql
CREATE TABLE participation_episode (
    episode_id       uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    person_id        uuid NOT NULL REFERENCES person(person_id),
    state            text NOT NULL CHECK (state IN
                       ('active','messaging_stopped','paused','withdrawn')),
    started_at       timestamptz NOT NULL,
    ended_at         timestamptz,
    entered_because  text NOT NULL,        -- 'enrolment','she_asked','withdrawal_door_1', ...
    requested_by     text,                 -- she may tell anybody connected to this
    resume_requires  text NOT NULL DEFAULT 'her_explicit_request'
                     CHECK (resume_requires IN ('her_explicit_request','not_resumable','n_a')),
    EXCLUDE USING gist (person_id WITH =, tstzrange(started_at, ended_at) WITH &&)
);
CREATE INDEX participation_current ON participation_episode (person_id) WHERE ended_at IS NULL;
```

**`resume_requires` defaults to `her_explicit_request` and there is deliberately no `resume_at` column.** A scheduled resume date would be the system deciding her boundary expired, and a nullable timestamp invites exactly that. The operations document proposes one exception — after 90 days paused the centre may ask *once* — and that is a single `contact_attempt` initiated by a human, not a state transition the database performs. **[ASSUMED]** Modelling it as an absent column rather than a nullable one is my choice, and it is the kind of thing that gets "helpfully" added back later; the comment above it should say why it is missing.

**What `paused` does to every other part of the schema.** This is the reconciliation work, and it touches four places:

| Where | Behaviour while `paused` |
|---|---|
| `contact_attempt` | No row may be written. Enforced by a trigger, not by application discipline. |
| `sensor_daily` | Rows written with `suppressed_reason = 'paused'` and **`coverage_ratio` set to NULL, not 0** — see below |
| `scoring_run` | No row may be written. No case may be opened from her signals. |
| `baseline_metric` | Paused days are **excluded from the window**, not counted as zero-activity days |

```sql
ALTER TABLE sensor_daily
  ADD COLUMN suppressed_reason text
    CHECK (suppressed_reason IN ('paused','withdrawn','node_silent','node_suspect_detached',NULL)),
  ADD CONSTRAINT coverage_null_iff_suppressed
    CHECK ((suppressed_reason IS NULL) = (coverage_ratio IS NOT NULL));
```

That constraint is the whole point of this subsection. **`coverage_ratio = 0` means "we watched and she did nothing". `coverage_ratio IS NULL` means "we were not watching."** Those must never be the same value, and a `CHECK` is what stops a future contributor defaulting the column to zero for convenience. Pause, a dead node and a withdrawn enrolment all produce NULL — different reasons, identical treatment downstream, which is correct: **in none of those cases did we observe anything.**

Note this subsumes §7.4's dead-node handling under one mechanism rather than two. `node_silent` and `paused` differ only in `suppressed_reason`, and the scoring path reads `coverage_ratio IS NULL` and stops there.

---

## 6. Signals: raw reports vs. observations

### 6.1 Why these are two tables

A raw report is what somebody or something actually produced: a WhatsApp message, a befriender's note, a row in an attendance export, a coordinator's typed account of what a neighbour said. An observation is a structured fact extracted from it.

They separate because:

- One report yields several facts, and sometimes contradictory ones.
- Extraction is a model, models get replaced, and the extraction must be re-runnable against the original words without destroying the first pass.
- The ranked signal list on a case cites *facts*, not paragraphs — "six days no door openings" is an observation; the befriender's note it sits next to is a report.
- The original words are evidence. If a coordinator escalates on an extraction that turns out to be a misreading, the misreading must be visible.

```sql
CREATE TABLE raw_report (
    raw_report_id    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    operator_id      uuid NOT NULL,
    person_id        uuid REFERENCES person(person_id),      -- null if unresolved (§3.6)
    channel_id       uuid NOT NULL REFERENCES channel(channel_id),
    source_system_id uuid REFERENCES source_system(source_system_id),
    reported_at      timestamptz NOT NULL,                   -- when the thing happened
    received_at      timestamptz NOT NULL DEFAULT now(),     -- when we got it
    author_kind      text CHECK (author_kind IN ('senior','family','staff','befriender','neighbour','partner_org','machine')),
    author_ref       text,
    body_text        text,
    body_lang        text,
    media_ref        text,                                   -- object-store key for a voice note
    payload          jsonb,
    CHECK (body_text IS NOT NULL OR media_ref IS NOT NULL OR payload IS NOT NULL)
);
CREATE INDEX raw_report_person_time ON raw_report (person_id, reported_at DESC);

CREATE TABLE observation (
    observation_id   uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    operator_id      uuid NOT NULL,
    person_id        uuid NOT NULL REFERENCES person(person_id),
    signal_type_id   uuid NOT NULL REFERENCES signal_type(signal_type_id),
    raw_report_id    uuid REFERENCES raw_report(raw_report_id),   -- null for sensor-derived
    derived_from     jsonb,                 -- for computed observations: the inputs
    observed_at      timestamptz NOT NULL,
    value_num        numeric,
    value_text       text,
    value_bool       boolean,
    direction        text CHECK (direction IN ('worse','better','neutral')),
    deviation_sigma  numeric(6,3),          -- how far from HER baseline, not a population norm
    baseline_metric_id uuid REFERENCES baseline_metric(baseline_metric_id),
    extractor_version text,
    confidence       numeric(5,4) NOT NULL DEFAULT 1.0,
    superseded_by    uuid REFERENCES observation(observation_id),
    created_at       timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX observation_person_time ON observation (person_id, observed_at DESC);
CREATE INDEX observation_type ON observation (signal_type_id, observed_at DESC);
```

`superseded_by` rather than `UPDATE`: when the extractor is re-run and produces a better reading, the old observation stays and points forward. A case scored last Tuesday still cites what it actually cited.

### 6.2 The refusal that contains a need, as data

*"I've just been lazy, my knee hurts, I won't take the stairs"* produces, from one `raw_report`:

| Row | Table | Content |
|---|---|---|
| 1 | `reply` + `reply_classification` | outcome = `declines` |
| 2 | `refusal` | tier 1, `disclosed_need = true`, multiplier 2.0 |
| 3 | `observation` | signal_type `self_reported_pain`, value_text 'knee', direction `worse` |
| 4 | `observation` | signal_type `mobility_barrier`, value_text 'stairs', direction `worse` |
| 5 | `observation` | signal_type `attendance_explanation`, links the absence to row 4 |

Five rows, three tables, one sentence. The refusal is honoured by row 2 and the need is kept by rows 3–5. **No table has to compromise.**

### 6.3 Channels, signal types, and what "independent" means

Five channels, matching the architecture's five input kinds:

```sql
CREATE TABLE channel (
    channel_id      uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    code            text NOT NULL UNIQUE,
    reliability     numeric(4,3) NOT NULL,     -- how much we trust a reading from here
    generation_rate numeric(4,3) NOT NULL,     -- how likely it is to ever arrive at all
    is_verbal       boolean NOT NULL,          -- she can say anything; she cannot appear at the Tuesday group
    CHECK (reliability BETWEEN 0 AND 1 AND generation_rate BETWEEN 0 AND 1)
);
```

**[ASSUMED]** Values, derived from the signal ranking in architecture §4.11 — which gives an *order*, not numbers:

| code | reliability | generation_rate | is_verbal | Rationale from source |
|---|---|---|---|---|
| `centre_attendance` | 0.85 | 0.95 | false | "the best signal available" — recorded, free, non-verbal, early |
| `staff_visit_note` | 0.90 | 0.45 | false | "the best human observation", but only where she is enrolled and someone visited |
| `sensor_node` | 0.70 | 0.98 | false | Always generated; reliability capped by the dead-node problem (§7.4) |
| `self_report` | 0.35 | 0.60 | **true** | *"I'm fine" is data, not a conclusion* |
| `neighbour_report` | 0.50 | 0.05 | false | Reliability is not the issue; nobody generates it |

**Signal value = reliability × generation_rate** is a generated column, so the ranking is a property of the data rather than a constant in code.

```sql
CREATE TABLE signal_type (
    signal_type_id   uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    code             text NOT NULL UNIQUE,   -- 'door_open_count','attendance_gap','self_reported_pain',...
    channel_id       uuid NOT NULL REFERENCES channel(channel_id),
    independence_class text NOT NULL,        -- see below
    unit             text,
    higher_is_worse  boolean
);
```

**`independence_class` is the answer to a named gap.** Condition 2 of the climb-past-a-no gate requires "a second *independent* signal type", and the sources say the taxonomy is not written down anywhere. My proposal **[ASSUMED]**: two observations count as independent if their signal types have **different `independence_class` values**, where the classes are chosen so that a single failure cannot produce two of them:

| `independence_class` | Signal types in it | Single failure that would fake it |
|---|---|---|
| `in_home_movement` | door_open_count, toilet_door_count, mmwave_presence | A dead gateway, a flat power cut |
| `in_home_environment` | temperature, humidity | The same |
| `out_of_home_presence` | attendance_gap, meal_delivery_refused, door_unanswered | A centre closure, a public holiday |
| `human_observation` | staff_visit_note, befriender_note, neighbour_report | One person's judgement |
| `her_own_words` | self_report, reply_incoherence, disclosure | Her phone |

Note that `in_home_movement` and `in_home_environment` are **separate classes but share a failure mode** — they ride the same gateway. The gate check must therefore also require that the two signal types do not share a `gateway_id`, which is a condition `independence_class` alone does not express. **[AMBIGUOUS]** — whether the design intends "two independent signal types" to mean *different kind of thing* or *could not both be wrong for the same reason* is not settled anywhere, and those give different answers here.

### 6.4 Baseline

```sql
CREATE TABLE baseline_metric (
    baseline_metric_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    person_id        uuid NOT NULL REFERENCES person(person_id),
    signal_type_id   uuid NOT NULL REFERENCES signal_type(signal_type_id),
    window_start     date NOT NULL,
    window_end       date NOT NULL,
    n_observations   int NOT NULL,
    centre           numeric NOT NULL,        -- median, not mean
    spread           numeric NOT NULL,        -- MAD, not stdev
    day_of_week_profile jsonb,                -- a Tuesday-group attender is not a daily attender
    is_provisional   boolean NOT NULL DEFAULT true,   -- true during the 14-day learn period
    computed_at      timestamptz NOT NULL DEFAULT now(),
    method_version   text NOT NULL
);
```

Median and MAD rather than mean and standard deviation **[ASSUMED]**, because the learn window is 14 days — far too short for a mean to be robust against one hospital stay.

**[AMBIGUOUS]** The baseline algorithm is a named gap in the architecture file: *"what is measured, what statistic represents normal, and what counts as a departure from it are all unspecified."* This table makes a space for the answer and does not supply one. `day_of_week_profile` as `jsonb` is deliberate hedging — until the statistic is chosen, the shape is not knowable.

---

## 7. Sensor data, which is different

### 7.1 Do node events live in the same store?

**No, and the reasoning is volume against value.** Two nodes at two messages a day each is ~1,500 events per home per year — trivially small. But the design must tolerate chattier nodes, retries on an unprotected shared band, gateway heartbeats and duplicate deliveries. Call it 10–50× that in practice. At 10,000 homes that is 150M–750M rows a year of data whose individual value is near zero and whose aggregate value is a handful of daily counts.

Those rows would otherwise sit in the same table space as cases and consent records — the rows that must never be slow and must never be lost. So:

- **Hot event store:** TimescaleDB hypertable (same Postgres instance and SQL, separate storage and compression), or ClickHouse if the volume justifies it.
- **Rollups into the main store:** a small daily row per person per signal type, which is what everything downstream actually reads.

**[ASSUMED]** The split, the technology and all the volume figures. No source discusses storage at all.

```sql
-- In the time-series store.
CREATE TABLE node_event (
    node_id        uuid NOT NULL,
    event_time     timestamptz NOT NULL,       -- as reported by the node
    received_time  timestamptz NOT NULL,       -- as received by the gateway
    gateway_id     uuid NOT NULL,
    event_kind     smallint NOT NULL,          -- 1=door_open 2=door_close 3=temp_humidity 4=presence 5=heartbeat
    value_a        real,                       -- temp °C, or presence state
    value_b        real,                       -- %RH
    battery_mv     smallint,
    rssi           smallint,
    seq            int,                        -- node's own counter; detects loss and replay
    PRIMARY KEY (node_id, event_time, seq)
);
SELECT create_hypertable('node_event','event_time', chunk_time_interval => INTERVAL '7 days');
```

`seq` and the composite key make ingestion idempotent — a duplicate delivery over an unprotected shared band is a no-op rather than a double count. Two timestamps, because a node that has been offline will deliver old events late and the gap between the two is itself a diagnostic.

### 7.2 Binding events to people

A node knows a door. Resolving an event to a person goes `node → node_install → dwelling → residency(at event_time) → person`.

```sql
CREATE TABLE node (
    node_id      uuid PRIMARY KEY,
    hw_serial    text UNIQUE NOT NULL,
    node_role    text NOT NULL CHECK (node_role IN ('A_front_door','B_toilet_door','C_mmwave')),
    gateway_id   uuid REFERENCES gateway(gateway_id)
);

CREATE TABLE node_install (
    node_install_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    node_id      uuid NOT NULL REFERENCES node(node_id),
    dwelling_id  uuid NOT NULL REFERENCES dwelling(dwelling_id),
    mounted_on   text,                  -- 'front_door','toilet_door','living_room_wall'
    installed_at timestamptz NOT NULL,
    installed_by text NOT NULL,
    removed_at   timestamptz,
    EXCLUDE USING gist (node_id WITH =, tstzrange(installed_at, removed_at) WITH &&)
);
```

Install periods cannot overlap for the same node. A node moved from one flat to another cannot retroactively contaminate the first flat's history.

### 7.3 Aggregation and retention

```sql
-- In the main store. One row per person, per signal type, per day.
CREATE TABLE sensor_daily (
    person_id      uuid NOT NULL REFERENCES person(person_id),
    signal_type_id uuid NOT NULL REFERENCES signal_type(signal_type_id),
    day            date NOT NULL,
    n_events       int NOT NULL,
    first_event_at timestamptz,
    last_event_at  timestamptz,
    longest_gap_minutes int,
    value_min      numeric,
    value_max      numeric,
    value_median   numeric,
    coverage_ratio numeric(4,3),            -- fraction of the day the node was reporting;
                                            -- NULL means we were not watching at all (§5.6)
    PRIMARY KEY (person_id, signal_type_id, day)
);
```

`coverage_ratio` is the field that stops the schema lying. Zero door openings with coverage 1.0 is a signal. Zero door openings with coverage 0.1 is a broken sensor. A plain count cannot tell those apart, and **the whole system's credibility rests on not confusing them.**

**[ASSUMED]** Retention, because nothing is written anywhere:

| Tier | Kept | Reason |
|---|---|---|
| `node_event` raw | **30 days** | Needed only for debugging and for re-deriving a rollup after a bug |
| `sensor_hourly` | **13 months** | Year-on-year comparison, seasonal heat and humidity |
| `sensor_daily` | **Life of enrolment + 24 months** | This is what baselines and cases read |
| `node_health` | 13 months | |

Thirty days of raw is a deliberate choice: the raw stream is the most intimate data the system holds — a minute-by-minute record of when a woman used her own toilet — and it has almost no analytical value beyond the day count. **The strongest privacy improvement available to this project is throwing the raw stream away quickly, and it costs nothing.**

### 7.4 The dead node, which the sources never address

> *"A door sensor whose magnet falls off, or whose cell dies, produces exactly the pattern the system is looking for."* — the architecture file names this gap and does not fill it.

```sql
CREATE TABLE node_health (
    node_health_id  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    node_install_id uuid NOT NULL REFERENCES node_install(node_install_id),
    assessed_at     timestamptz NOT NULL,
    state           text NOT NULL CHECK (state IN ('ok','degraded','silent','battery_low','suspect_detached')),
    battery_mv      smallint,
    last_heartbeat_at timestamptz,
    missed_heartbeats int,
    reason          text
);
```

Three structural consequences, all mine **[ASSUMED]**:

1. A node in state `silent` or `suspect_detached` **must not contribute** observations of absent activity. Its `coverage_ratio` goes to **NULL** (with `suppressed_reason` saying which) and absence becomes unmeasured rather than measured-as-zero. This is the same mechanism pause uses — see §5.6, which unifies the two.
2. `suspect_detached` is distinguishable from `silent` because a detached magnet still heartbeats. A dead cell does not. The heartbeat exists for exactly this and costs battery, which is a real trade the hardware record should be told about.
3. **Node health is itself a case-worthy signal**, but of a different kind: it generates a *maintenance* task, not a welfare case. Conflating "her sensor is broken" with "she has not moved in six days" is the single most likely way this system embarrasses itself in a pilot.

---

## 8. Cases, scoring and the ranked explanation

```sql
CREATE TABLE "case" (
    case_id        uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    operator_id    uuid NOT NULL,
    person_id      uuid NOT NULL REFERENCES person(person_id),
    centre_id      uuid NOT NULL REFERENCES centre(centre_id),
    opened_at      timestamptz NOT NULL DEFAULT now(),
    opened_by      text NOT NULL,           -- 'system:triage' or a user id
    current_tier   int NOT NULL DEFAULT 0 CHECK (current_tier BETWEEN 0 AND 3),
    state          text NOT NULL DEFAULT 'open'
                   CHECK (state IN ('open','awaiting_her','verifying','routing','in_progress','closed','abandoned')),
    closed_at      timestamptz,
    close_reason   text,
    assigned_to    text,
    CHECK ((state = 'closed') = (closed_at IS NOT NULL))
);
```

### 8.1 Why urgency and confidence are not columns here

**Two axes, never one number** — and they move. If urgency and confidence were columns on `case`, each rescore would overwrite them, and the question *"what did the coordinator see when they released that referral?"* would be unanswerable. Since the whole climb-past-a-no gate depends on proving what was known at a moment, that is fatal.

```sql
CREATE TABLE scoring_run (
    scoring_run_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id        uuid NOT NULL REFERENCES "case"(case_id),
    scored_at      timestamptz NOT NULL DEFAULT now(),
    model_version  text NOT NULL,
    urgency        numeric(5,2) NOT NULL CHECK (urgency BETWEEN 0 AND 100),
    confidence     numeric(5,2) NOT NULL CHECK (confidence BETWEEN 0 AND 100),
    urgency_band   text GENERATED ALWAYS AS
                   (CASE WHEN urgency >= 70 THEN 'high' WHEN urgency >= 40 THEN 'medium' ELSE 'low' END) STORED,
    confidence_band text GENERATED ALWAYS AS
                   (CASE WHEN confidence >= 70 THEN 'high' WHEN confidence >= 40 THEN 'medium' ELSE 'low' END) STORED,
    recommended_action text NOT NULL
                   CHECK (recommended_action IN ('monitor','verify','ask_her','escalate_tier2','route_tier3','human_now')),
    distinct_independence_classes int NOT NULL,   -- feeds the gate check
    explanation    text                            -- human-readable, generated
);

-- The ranked list of contributing signals. The reason verb 3 says "show why, not just a score".
CREATE TABLE case_signal (
    case_signal_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    scoring_run_id uuid NOT NULL REFERENCES scoring_run(scoring_run_id),
    observation_id uuid NOT NULL REFERENCES observation(observation_id),
    rank           int NOT NULL,
    weight         numeric(6,3) NOT NULL,
    contribution_to_urgency numeric(6,3) NOT NULL,
    contribution_to_confidence numeric(6,3) NOT NULL,
    phrase         text NOT NULL,        -- 'six days no door openings'
    UNIQUE (scoring_run_id, rank)
);
```

**`case_signal` is a hard constraint on the scoring model, not a convenience.** Any model whose output is only a number cannot populate this table, and therefore cannot be used. That is the architecture file's inference made structural.

**[AMBIGUOUS]** The 0–100 scale and the 40/70 band cuts are mine **[ASSUMED]**. The sources define urgency and confidence in words and say nothing about scale, computation, or how contributions are apportioned. The schema stores a decomposition; it does not supply one.

### 8.2 The decisive cell

*High urgency with low confidence buys verification, not dispatch.* In the schema this is `recommended_action = 'verify'` where `urgency_band='high' AND confidence_band='low'` — stored, not computed at read time, so a coordinator looking at a case from last month sees the recommendation that was actually made.

### 8.3 The climb-past-a-no gate

```sql
CREATE TABLE escalation_gate_check (
    gate_check_id    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id          uuid NOT NULL REFERENCES "case"(case_id),
    refusal_id       uuid NOT NULL REFERENCES refusal(refusal_id),
    threshold_disclosure_id uuid NOT NULL REFERENCES threshold_disclosure(threshold_disclosure_id),
    checked_at       timestamptz NOT NULL DEFAULT now(),
    cond1_deterioration_days int NOT NULL,
    cond1_required_days      int NOT NULL,     -- copied from her disclosure, not from config
    cond1_met        boolean GENERATED ALWAYS AS (cond1_deterioration_days >= cond1_required_days) STORED,
    cond2_independence_classes text[] NOT NULL,
    cond2_met        boolean GENERATED ALWAYS AS (cardinality(cond2_independence_classes) >= 2) STORED,
    cond3_signed_off_by text,
    cond3_signed_off_at timestamptz,
    cond3_met        boolean GENERATED ALWAYS AS (cond3_signed_off_by IS NOT NULL) STORED,
    all_met          boolean GENERATED ALWAYS AS
                     (cond1_deterioration_days >= cond1_required_days
                      AND cardinality(cond2_independence_classes) >= 2
                      AND cond3_signed_off_by IS NOT NULL) STORED,
    scoring_run_id   uuid REFERENCES scoring_run(scoring_run_id)
);
```

One row per attempt to climb past a refusal, whether or not it succeeded, with the three conditions as separate generated columns and `cond1_required_days` **copied from her own disclosure**. The failed attempts matter as much as the successful ones: a case that tried to escalate three times and was blocked each time is a case somebody should look at by hand.

### 8.4 Case closure

```sql
CREATE OR REPLACE FUNCTION assert_case_closable() RETURNS trigger AS $$
BEGIN
  IF NEW.state = 'closed' AND EXISTS (
       SELECT 1 FROM referral r
       WHERE r.case_id = NEW.case_id
         AND r.state NOT IN ('resolved','cancelled')
  ) THEN
    RAISE EXCEPTION 'case % has unresolved referrals', NEW.case_id;
  END IF;
  RETURN NEW;
END $$ LANGUAGE plpgsql;

CREATE TRIGGER case_closure_guard BEFORE UPDATE ON "case"
  FOR EACH ROW EXECUTE FUNCTION assert_case_closable();
```

> *A cleaned flat with the water still off must never read as resolved.*

This is the one place the architecture explicitly asks for a data-model constraint rather than a process convention, so it is a trigger rather than application logic. A second rule from §4.11 — **a reassuring self-report can never close a case** — belongs here too:

```sql
ALTER TABLE "case" ADD CONSTRAINT case_not_closed_by_self_report
  CHECK (state <> 'closed' OR close_reason <> 'she_said_she_was_fine');
```

A check constraint on a string is a weak enforcement of a strong rule. **[AMBIGUOUS]** — what *does* legitimately close a case is only half specified: the sources say closure is on confirmation that a person actually arrived, which covers referrals, but not what closes a case that never produced a referral because she was genuinely fine. There is no vocabulary for a benign close.

---

## 9. Contact budget and the reply classifier

```sql
CREATE TABLE contact_attempt (
    contact_attempt_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    person_id      uuid NOT NULL REFERENCES person(person_id),
    case_id        uuid REFERENCES "case"(case_id),
    tier           int NOT NULL CHECK (tier IN (1,2,3)),
    recipient_kind text NOT NULL CHECK (recipient_kind IN ('senior','family','neighbour','organisation')),
    channel        text NOT NULL CHECK (channel IN ('whatsapp','sms','voice','in_person')),
    template_id    uuid REFERENCES message_template(message_template_id),
    language       text NOT NULL,
    body_sent      text NOT NULL,            -- exactly what went out
    sent_at        timestamptz NOT NULL,
    sent_by        text NOT NULL,
    delivery_state text NOT NULL DEFAULT 'queued'
                   CHECK (delivery_state IN ('queued','sent','delivered','read','failed')),
    delivery_updated_at timestamptz,
    counts_against_budget boolean NOT NULL DEFAULT true
);
CREATE INDEX contact_attempt_budget ON contact_attempt (person_id, sent_at DESC)
  WHERE recipient_kind = 'senior' AND counts_against_budget;
```

`body_sent` stores the words, not just a template id, because templates change. *"Nothing happens that she was not warned about"* extends to being able to show what she was actually sent.

The budget is **computed, not stored as counters**:

```sql
CREATE VIEW contact_budget_state AS
SELECT
  p.person_id,
  max(ca.sent_at) FILTER (WHERE ca.recipient_kind='senior')            AS last_contact_at,
  count(*) FILTER (WHERE ca.recipient_kind='senior'
                     AND ca.sent_at > now() - interval '10 days')      AS sent_in_window,
  count(*) FILTER (WHERE ca.recipient_kind='senior'
                     AND ca.sent_at > now() - interval '10 days'
                     AND NOT EXISTS (SELECT 1 FROM reply r WHERE r.contact_attempt_id = ca.contact_attempt_id))
                                                                        AS unanswered_streak,
  coalesce((SELECT exp(sum(ln(rf.contact_interval_multiplier)))
            FROM refusal rf WHERE rf.person_id = p.person_id), 1.0)     AS interval_multiplier
FROM person p LEFT JOIN contact_attempt ca ON ca.person_id = p.person_id
GROUP BY p.person_id;
```

Counters drift; a view over an append-only record cannot. The four budget rules interlock (48h floor × multiplier, 3 per 10 days, doubling, three strikes) and a stored counter makes it possible for them to disagree with each other.

**[AMBIGUOUS]** `unanswered_streak` as written counts unanswered messages inside the 10-day window, but "stop asking after three unanswered" probably means three consecutive, regardless of window. The sources state four numbers and no window semantics for the third rule. Written as a 10-day count here; **this is a guess and it changes behaviour materially.**

```sql
CREATE TABLE reply (
    reply_id       uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    contact_attempt_id uuid REFERENCES contact_attempt(contact_attempt_id),
    person_id      uuid NOT NULL REFERENCES person(person_id),
    received_at    timestamptz NOT NULL,
    body_text      text,
    body_lang      text,
    media_ref      text,                     -- voice note
    raw_report_id  uuid REFERENCES raw_report(raw_report_id)
);

CREATE TABLE reply_classification (
    reply_classification_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    reply_id       uuid NOT NULL REFERENCES reply(reply_id),
    outcome        text NOT NULL CHECK (outcome IN
                     ('asks_for_help','says_fine','does_not_parse','no_reply','discloses_serious')),
    confidence     numeric(5,4) NOT NULL,
    model_version  text NOT NULL,
    classified_at  timestamptz NOT NULL DEFAULT now(),
    routed_to_human boolean NOT NULL DEFAULT false,
    bypassed_all_tiers boolean NOT NULL DEFAULT false,
    coherence_score numeric(5,4),
    superseded_by  uuid REFERENCES reply_classification(reply_classification_id)
);
```

Five outcomes as a `CHECK`, so a two-outcome classifier is a constraint violation rather than a silent regression. **`no_reply` is an outcome with no `reply` row**, which is a modelling wrinkle worth naming: silence is classified by a scheduled job writing a classification against the `contact_attempt`, not the reply. **[ASSUMED]** — I have made `reply_id` the FK and would, on reflection, make the classifier point at `contact_attempt_id` instead, with `reply_id` nullable. Flagging rather than silently fixing, because it is the kind of thing that should be decided once.

`coherence_score` exists because *low coherence is a signal, not an error*. It is stored as a number alongside the outcome so that a reply which parses but barely can still register a trend.

### 9.5 The neighbour responder

**I declined to invent this entity in the first draft and flagged it as ambiguity 16. `04-operational-procedures.md` §4 now specifies the role end to end, so it gets tables.**

The role, in one line from that document: **a neighbour responder knocks on a door and tells us whether anyone answered.** They never enter, never lift, hold no keys, and are **never asked to knock on a suspected fall.** Architecturally they are **the verification mechanism** — the cheap, fast, human way that *high urgency with low confidence buys verification, not dispatch* actually gets carried out.

```sql
CREATE TABLE responder (
    responder_id     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    operator_id      uuid NOT NULL,
    centre_id        uuid NOT NULL REFERENCES centre(centre_id),
    name             text NOT NULL,
    phone            text,
    dwelling_id      uuid REFERENCES dwelling(dwelling_id),   -- must be close enough to knock
    recruited_via    text NOT NULL CHECK (recruited_via IN ('she_named_them','centre_knew_them','grassroots')),
    vetted_at        timestamptz,
    vetted_by        text,
    briefing_done_at timestamptz,      -- the fifteen-minute conversation, not a form
    active           boolean NOT NULL DEFAULT true,
    stood_down_at    timestamptz,
    stood_down_reason text
);

-- The pairing. She agreed to THIS person and they agreed to her. Separately.
CREATE TABLE responder_assignment (
    responder_assignment_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    responder_id     uuid NOT NULL REFERENCES responder(responder_id),
    person_id        uuid NOT NULL REFERENCES person(person_id),
    she_consented_at   timestamptz NOT NULL,
    she_named_them     boolean NOT NULL,
    responder_consented_at timestamptz NOT NULL,
    told_her_name      boolean NOT NULL DEFAULT true,
    told_her_unit      boolean NOT NULL DEFAULT true,
    told_what_she_agreed_to boolean NOT NULL DEFAULT true,
    told_reason        boolean NOT NULL DEFAULT false,   -- must stay false; see below
    ended_at         timestamptz,
    ended_by         text CHECK (ended_by IN ('she_removed_them','responder_withdrew','centre_stood_down','withdrawal',NULL)),
    ended_reason_shared_with_responder boolean NOT NULL DEFAULT false,
    CONSTRAINT responder_never_told_why CHECK (told_reason = false),
    CONSTRAINT responder_needs_both_yeses
      CHECK (she_consented_at IS NOT NULL AND responder_consented_at IS NOT NULL),
    EXCLUDE USING gist (responder_id WITH =, person_id WITH =,
                        tstzrange(she_consented_at, ended_at) WITH &&)
);
```

**Four constraints here are the operations document's hard rules made structural:**

- **`responder_needs_both_yeses`** — *"no block has a responder unless both she and the responder agreed, separately."* There is no proximity fallback and no default neighbour, so there is **no way to create an assignment without two timestamps.** A nullable column here would be the hole through which "nearest enrolled resident" eventually arrives.
- **`responder_never_told_why`** — a `CHECK` pinning a column to `false` is unusual and deliberate. *"She consented to being knocked on, not to her neighbour knowing why,"* and a neighbour who knows why behaves differently at the door in a way she can read. The column exists rather than being omitted so that the rule is **visible in the schema and fails loudly if anyone tries to relax it.**
- **`she_named_them`** — recorded because *"a neighbour she chose is a neighbour she will open the door to; a neighbour we chose is a stranger with a mandate."*
- **`ended_reason_shared_with_responder`** defaults false because *she can remove them at any time, without reason, and without them being told it was her.*

```sql
CREATE TABLE knock_request (
    knock_request_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    responder_assignment_id uuid NOT NULL REFERENCES responder_assignment(responder_assignment_id),
    case_id          uuid REFERENCES "case"(case_id),
    scoring_run_id   uuid REFERENCES scoring_run(scoring_run_id),
    requested_at     timestamptz NOT NULL,
    requested_by     text NOT NULL,                  -- a named human at the centre
    daytime_window   boolean NOT NULL DEFAULT true,
    declined_by_responder_at timestamptz,            -- they may say no to any single request
    outcome          text CHECK (outcome IN
                       ('answered_seemed_alright','no_answer','something_wrong','she_sent_them_away')),
    outcome_at       timestamptz,
    outcome_note     text,
    refusal_id       uuid REFERENCES refusal(refusal_id),   -- set iff outcome = 'she_sent_them_away'
    followed_up_with_responder_at timestamptz,       -- required after 'something_wrong'
    CONSTRAINT knock_outcome_four_only
      CHECK (outcome IS NULL OR outcome IN
        ('answered_seemed_alright','no_answer','something_wrong','she_sent_them_away')),
    CONSTRAINT knock_refusal_linked
      CHECK ((outcome = 'she_sent_them_away') = (refusal_id IS NOT NULL))
);
```

**`knock_refusal_linked` is the important one, and it is the thing most easily got wrong.**

> *"I knocked and she told me to go away"* is **her refusing at Tier 2** — honoured at the tier that asked — **not a failed check.**

The biconditional forces that outcome to produce a `refusal` row at `tier = 2`, which means it inherits everything a refusal carries: the channel closes, the contact interval doubles, and the bar goes up. A schema that recorded this as `no_answer` or as a failed `contact_attempt` would **silently convert her boundary into evidence against her**, and that is the single worst thing this data model could do. It is a check constraint rather than a code path for exactly that reason.

The other three outcomes map onto the existing reply semantics: `answered_seemed_alright` is verification achieved and drops the case back; `no_answer` **escalates nothing on its own** (the same rule as an unanswered message — a woman out visiting her sister and a woman on the floor look identical from outside a closed door); `something_wrong` goes straight to a named human, skipping every tier and timer, like a serious disclosure.

**The responder's own contact cap** — *"the contact budget protects her from the system; the responder needs one too"*:

```sql
CREATE VIEW responder_budget_state AS
SELECT r.responder_id,
       max(k.requested_at)                                              AS last_request_at,
       count(*) FILTER (WHERE k.requested_at > now() - interval '14 days') AS requests_in_fortnight,
       (SELECT count(*) FROM knock_request k2
         JOIN responder_assignment ra2 USING (responder_assignment_id)
        WHERE ra2.responder_id = r.responder_id
          AND k2.declined_by_responder_at IS NOT NULL
          AND k2.requested_at > (SELECT coalesce(max(k3.requested_at), '-infinity'::timestamptz)
                                 FROM knock_request k3 JOIN responder_assignment ra3 USING (responder_assignment_id)
                                 WHERE ra3.responder_id = r.responder_id
                                   AND k3.declined_by_responder_at IS NULL)) AS consecutive_declines
FROM responder r
LEFT JOIN responder_assignment ra ON ra.responder_id = r.responder_id
LEFT JOIN knock_request k ON k.responder_assignment_id = ra.responder_assignment_id
GROUP BY r.responder_id;
```

Cap: **one request a fortnight, hard stop at three consecutive declines**, at which point the centre has a conversation rather than sending another request. Note `consecutive_declines` here *is* computed as consecutive, unlike `unanswered_streak` in `contact_budget_state` above — which is ambiguity 6 in the collected list, and the inconsistency between the two is now visible rather than hidden. **[AMBIGUOUS]** They should probably both be consecutive; nobody has said.

**Two rules from the operations document that this schema does *not* yet enforce, flagged rather than papered over:**

1. **"The system never asks a responder to knock on a case where the suspicion is a fall or a collapse."** Enforcing it needs the scoring model to expose *what kind* of concern a case represents, and `scoring_run` has no such column — it has urgency, confidence and a recommended action, none of which distinguishes "she has not been out in six days" from "we think she is on the floor". **This needs a `suspicion_kind` on `scoring_run` and I have not added one, because inventing the taxonomy of suspicions is the scoring model's job, not the schema's.** Until it exists, the rule lives in application code, which is exactly where the operations document says it must not live. **This is the most important gap this section leaves open.**
2. **The fallback chain** (she named one → family only → named centre staff → never an unagreed neighbour) is a resolution order over `responder_assignment`, `contact_person` and centre staff. It is expressible as a query but there is no table asserting *which rung a given person is on*, and **"if Tier 2 has no willing human in it, the tier is empty and the case waits at Tier 1"** needs that to be inspectable rather than inferred. **[ASSUMED]** a view would do; I have not written it because rung 3 depends on a staff-assignment table this file does not have.

---

## 10. Organisations, matching and referrals

```sql
CREATE TABLE organisation (
    organisation_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name           text NOT NULL,
    org_kind       text NOT NULL,    -- 'aac','fsc','cleaning_charity','home_care','town_council',...
    is_recipient_only boolean NOT NULL DEFAULT true   -- recipients are not customers
);

CREATE TABLE service_offering (
    service_offering_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    organisation_id uuid NOT NULL REFERENCES organisation(organisation_id),
    service_code   text NOT NULL,    -- 'deep_clean','befriending','financial_aid','utilities_restore','home_therapy'
    eligibility_rules jsonb,         -- evaluated by match-before-you-ask
    capacity_per_week int,
    accepting      boolean NOT NULL DEFAULT true,
    UNIQUE (organisation_id, service_code)
);

CREATE TABLE service_area (
    service_area_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    organisation_id uuid NOT NULL REFERENCES organisation(organisation_id),
    block_id       uuid REFERENCES block(block_id),
    subregion      text,
    CHECK (block_id IS NOT NULL OR subregion IS NOT NULL)
);

CREATE TABLE org_contact (
    org_contact_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    organisation_id uuid NOT NULL REFERENCES organisation(organisation_id),
    role           text NOT NULL CHECK (role IN ('primary','supervisor')),   -- the 12h timer needs 'supervisor'
    name           text,
    email          text,
    phone          text
);
```

`service_area` + `service_offering` + `accepting` together are what *match before you ask* reads. **The schema's job here is to make it impossible to offer her something nobody can deliver**, by requiring that the offer is constructed from a row that says somebody serves her block and can do that job today.

```sql
CREATE TABLE referral (
    referral_id    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id        uuid NOT NULL REFERENCES "case"(case_id),
    organisation_id uuid NOT NULL REFERENCES organisation(organisation_id),
    service_code   text NOT NULL,
    state          text NOT NULL DEFAULT 'drafted'
                   CHECK (state IN ('drafted','sent','acknowledged','in_progress','resolved','cancelled')),
    consent_grant_id uuid REFERENCES consent_grant(consent_grant_id),
    drafted_at     timestamptz NOT NULL DEFAULT now(),
    released_by    text,                    -- THE human-in-the-loop gate
    released_at    timestamptz,
    acknowledged_at timestamptz,
    acknowledged_by_contact uuid REFERENCES org_contact(org_contact_id),
    in_progress_at timestamptz,
    resolved_at    timestamptz,
    resolution_note text,
    arrival_confirmed_at timestamptz,       -- closes on someone turning up, not on the referral being sent
    ack_token      text UNIQUE,             -- the no-account link
    ack_token_expires_at timestamptz,
    reassigned_from_referral_id uuid REFERENCES referral(referral_id),
    CONSTRAINT referral_sent_needs_release
      CHECK (state = 'drafted' OR released_by IS NOT NULL),
    CONSTRAINT referral_resolved_needs_arrival
      CHECK (state <> 'resolved' OR arrival_confirmed_at IS NOT NULL)
);
```

Two check constraints carry the design:

- **`referral_sent_needs_release`** makes the human gate structural. A referral cannot leave `drafted` without a named human in `released_by`. The answer to *"is this thing sending messages about seniors on its own?"* is enforced by the database, not by a code path somebody can forget.
- **`referral_resolved_needs_arrival`** makes *"a case is not done until somebody has been"* true at the row level.

`ack_token` is the whole relationship with a recipient organisation: a random opaque token, an expiry, no account, no password. **[ASSUMED]** that tokens expire; nothing says so, but an immortal link to a vulnerable person's case details is not defensible. **[AMBIGUOUS]** — the expiry period, and whether the token survives reassignment, are unspecified.

```sql
CREATE TABLE referral_timer (
    referral_timer_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    referral_id    uuid NOT NULL REFERENCES referral(referral_id),
    timer_kind     text NOT NULL CHECK (timer_kind IN ('ack_4h','ack_12h','stall_7d')),
    armed_at       timestamptz NOT NULL,
    due_at         timestamptz NOT NULL,
    fired_at       timestamptz,
    outcome        text CHECK (outcome IN ('reping_sent','supervisor_notified','reassigned','cancelled_state_changed')),
    UNIQUE (referral_id, timer_kind, armed_at)
);
CREATE INDEX referral_timer_due ON referral_timer (due_at) WHERE fired_at IS NULL;
```

The partial index on unfired timers is the scheduler's entire query. It is small no matter how large the system grows, which is the right property for the one job that must never be late.

**The three timers are not one ladder.** `ack_4h` and `ack_12h` arm on `released_at`; `stall_7d` arms on `in_progress_at`. Separate `timer_kind` values rather than an escalation level, because the third applies to a state the first two have already been passed.

---

## 11. The append-only log

```sql
CREATE TABLE event_log (
    event_id       bigserial PRIMARY KEY,
    operator_id    uuid NOT NULL,
    occurred_at    timestamptz NOT NULL DEFAULT now(),
    actor          text NOT NULL,              -- 'system:triage', 'user:3f2a', 'org_contact:9b1c'
    actor_kind     text NOT NULL CHECK (actor_kind IN ('system','staff','senior','family','org_contact','scheduler')),
    entity_type    text NOT NULL,              -- 'case','referral','consent_grant','person','membership',...
    entity_id      uuid NOT NULL,
    person_id      uuid,                       -- denormalised, nullable: makes withdrawal tractable (§12)
    case_id        uuid,
    verb           text NOT NULL,              -- 'created','state_changed','released','acknowledged','refused','linked','unlinked'
    from_state     text,
    to_state       text,
    payload        jsonb,
    prev_hash      bytea,
    row_hash       bytea NOT NULL              -- sha256(prev_hash || canonical(row)); a tamper-evident chain
);

REVOKE UPDATE, DELETE, TRUNCATE ON event_log FROM application_role;
CREATE INDEX event_log_person ON event_log (person_id, occurred_at DESC);
CREATE INDEX event_log_case   ON event_log (case_id, occurred_at DESC);
CREATE INDEX event_log_entity ON event_log (entity_type, entity_id, occurred_at DESC);
```

Append-only is enforced by **grants**, not convention. The application role has `INSERT` and `SELECT` and nothing else.

`prev_hash`/`row_hash` make it tamper-evident as well as append-only. **[ASSUMED]** — not asked for anywhere. The justification: the log is the evidence that a named human signed off before climbing past a refusal, and evidence that a database administrator could quietly rewrite is weak evidence. The cost is one hash per insert.

`person_id` is denormalised onto every row even though it is derivable, for one reason only: **withdrawal**. Finding every log row concerning one woman must not require joining through six tables, because the one time you need to do it is the time you are under a legal obligation and a clock.

### 11.1 Why this table is a *decision* log and holds no content

`04-operational-procedures.md` §3.4 reaches the same conflict I describe in §12 and states the principle more sharply than I did:

> **The log remembers that a decision was made and why it was justified. It does not remember what she said.**

That sentence is the acceptance criterion for this table, and it has a structural consequence I had only stated as discipline ("content never lives in `event_log.payload`"). Discipline is not a schema. **A decision-log row must stay meaningful and defensible after the content it refers to has been deleted** — if deleting the content orphans the justification, the split has failed.

So the justification is **denormalised into the log row at write time**, as non-personal facts, and the references to content are **non-enforcing and nullable**:

```sql
-- Added to event_log. These columns are what survive content deletion.
ALTER TABLE event_log
  -- The justification, self-contained. Signal TYPES and counts, never readings.
  ADD COLUMN signal_types_cited    text[],        -- {'attendance_gap','door_open_count'}
  ADD COLUMN independence_classes  text[],        -- {'out_of_home_presence','in_home_movement'}
  ADD COLUMN rule_satisfied        text,          -- 'climb_past_no_gate_v1'
  ADD COLUMN rule_parameters       jsonb,         -- {"required_days":10,"observed_days":12}
  ADD COLUMN signed_off_by         text,          -- the named human
  ADD COLUMN urgency_at_decision   numeric(5,2),
  ADD COLUMN confidence_at_decision numeric(5,2),
  -- The references. Deliberately weak.
  ADD COLUMN content_refs          jsonb,         -- {"observation":["uuid",...],"reply":["uuid"]}
  ADD COLUMN content_state         text NOT NULL DEFAULT 'present'
      CHECK (content_state IN ('present','deleted_per_retention','deleted_on_withdrawal')),
  ADD COLUMN content_deleted_at    timestamptz;
```

**There is no foreign key from `event_log` to `observation`, `reply` or `raw_report`, and that is the design.** Three reasons, in order of force:

1. **A real FK makes content undeletable.** `ON DELETE RESTRICT` blocks the deletion the law requires. `ON DELETE CASCADE` deletes log rows, which destroys the audit trail. `ON DELETE SET NULL` works but silently erases *which* content was cited, so the row can no longer say "two independent signal types were present" with any specificity.
2. **The references are in `jsonb` as a record of what was cited**, surviving as identifiers after the rows are gone. An identifier pointing at a deleted row is not a dangling pointer here — it is a true statement that something was cited and has since been destroyed.
3. **`content_state` makes the deletion visible rather than inferable.** A row reading `content_state = 'deleted_on_withdrawal'` with `signal_types_cited` intact is exactly the operations document's *"check-in sent, replied, content deleted on [date] per retention policy."*

**What an auditor gets after every piece of content is gone.** Asking *"on what exact evidence did you override her refusal?"*, the answer reconstructs from the log row alone:

> On 14 March, `user:3f2a` signed off rule `climb_past_no_gate_v1` on case `9b1c`. Required 10 days of continued deterioration; 12 observed. Two independent signal types cited — `attendance_gap` (class `out_of_home_presence`) and `door_open_count` (class `in_home_movement`). Urgency 78, confidence 41. The underlying observations were deleted on 2 July per retention policy.

That is a defensible account of a decision with **no personal content in it whatsoever** — no words of hers, no readings, no times. It names a staff member, a rule, two signal types and two numbers. **It is also, deliberately, not enough to reconstruct her situation**, which is the correct trade: an audit trail should prove the process was followed, not preserve the person's life for inspection forever.

**The honest limit.** An auditor who wants to re-examine whether the evidence *actually supported* the decision cannot do so once the content is gone — they can only verify that evidence of the stated kind existed and that a named human acted on it. **[AMBIGUOUS]** Whether that satisfies a regulator is a question neither this file nor the operations document can answer, and both say so. It is the strongest available resolution, not a verified one.

---

## 12. Retention and withdrawal

> *"An append-only log of a person's door-opening patterns is sensitive. Nothing says how long it is kept, who may read it, or what happens to it if she withdraws."* — the architecture file, naming the gap. **Everything in this section is mine. [ASSUMED]**

### 12.1 The contradiction, stated plainly

Two commitments collide:

- **Every state transition is written to an append-only log. Entries are added, never edited or deleted.**
- **A "no" puts her exactly back where she was before we existed** — and under Singapore's PDPA, personal data must not be retained once the purpose has lapsed.

An append-only log and a right to erasure cannot both be satisfied literally. Pretending otherwise is how projects discover the problem in a compliance review.

### 12.2 The resolution: separate the content from the shape

The log has two kinds of payload, and only one of them is personal:

| | Example | On withdrawal |
|---|---|---|
| **Structural** | "referral 9b1c moved sent → acknowledged at 14:02, released by user 3f2a" | **Kept.** Needed to prove the system behaved lawfully, and it describes the *system*, not her. |
| **Content** | Her words, a staff member's note, a temperature reading, a door event, her name | **Destroyed.** |

So: content never lives in `event_log.payload` in the first place. The payload carries references. Content lives in `raw_report`, `observation`, `reply`, `sensor_daily` and `person_record` — all of which can be deleted or crypto-shredded without touching the chain.

**This is the design decision that makes both commitments true.** It constrains every other table: anything written into a log payload must be safe to keep forever.

### 12.3 Crypto-shredding

```sql
CREATE TABLE person_crypto_key (
    person_id      uuid PRIMARY KEY REFERENCES person(person_id),
    key_ref        text NOT NULL,          -- handle in the KMS; never the key itself
    created_at     timestamptz NOT NULL DEFAULT now(),
    destroyed_at   timestamptz,
    destroyed_by   text
);
```

Free-text and media fields (`raw_report.body_text`, `raw_report.media_ref`, `reply.body_text`, `person_record.name_raw`, `person_record.raw_payload`) are encrypted at rest under a per-person key. Destroying the key renders every one of them unrecoverable in a single irreversible operation, including anything already written to a backup tape — which hard deletion does not achieve.

```sql
CREATE TABLE withdrawal (
    withdrawal_id  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    person_id      uuid NOT NULL REFERENCES person(person_id),
    requested_at   timestamptz NOT NULL,
    requested_by   text NOT NULL,
    request_channel text NOT NULL,
    door           text NOT NULL CHECK (door IN
                     ('stop_messaging','exclude_person','pause','full_exit')),
    excluded_contact_id uuid REFERENCES contact_person(contact_person_id),  -- door 2 only
    excluded_responder_id uuid REFERENCES responder(responder_id),          -- door 2 only
    participation_episode_id uuid REFERENCES participation_episode(episode_id),
    reason_volunteered text,       -- recorded if she offers one; NEVER asked for
    grace_ends_at  timestamptz,
    executed_at    timestamptz,
    key_destroyed_at timestamptz,
    rows_pseudonymised int,
    rows_retained  int,
    retention_basis text          -- why anything was kept
);
```

### 12.4 Four doors, not one

**Settled by `04-operational-procedures.md` §2.2, and it replaces the three-value `scope` I had.** Honouring *a refusal is honoured at the tier that asked* means withdrawal is not one door:

| Door | What it writes | What keeps running |
|---|---|---|
| **1. Stop messaging me** | `participation_episode` → `messaging_stopped`; a trigger forbids further `contact_attempt` rows where `recipient_kind='senior'` | Sensors, the coordinator's view, Tiers 2 and 3 if their conditions are met |
| **2. Don't tell [person]** | `responder_assignment.ended_at` or the family `contact_person` leaves the circle, named in `excluded_contact_id` / `excluded_responder_id` | Everything else |
| **3. Pause** | `participation_episode` → `paused`. Nodes stay on the wall, **reporting stops**, no scoring, no case. §5.6 | **Nothing of ours** |
| **4. Out** | Full withdrawal, below | Nothing of ours. The centre's own relationship with her continues exactly as before |

**Only door 4 runs the deletion sequence.** Doors 1–3 delete nothing, which is why `grace_ends_at` is now nullable — a grace period only means something where something irreversible follows.

**Door 2 is the one most likely to be implemented wrongly.** Removing a person from the circle is `ended_at` on the assignment plus `ended_reason_shared_with_responder = false`: they are told the arrangement has ended **and told nothing about why**, and in particular not that it was her decision.

**Door 3's trap, restated because it is load-bearing:** a paused senior must never read as a deteriorating one. The `coverage_null_iff_suppressed` constraint in §5.6 is what makes that true at the storage layer rather than in a scoring heuristic that can be refactored away.

**[AMBIGUOUS]** Doors 1 and 2 are permanent in the operations document ("permanently, not for a fortnight"), but nothing says whether door 3 can be *entered from* door 1, or what a senior who paused and then asked to stop messaging has actually asked for. The `EXCLUDE` constraint on `participation_episode` forbids overlapping states, so the schema currently forces these to be sequential and mutually exclusive. **That may be wrong — `messaging_stopped` is arguably an attribute rather than a state**, since sensors keep running under it. If a centre says the two can coexist, `messaging_stopped` should move out of the state enum and become a separate durable flag.

### 12.5 What full exit does

| Step | Action |
|---|---|
| 1 | `person.status = 'withdrawn'`; every consent grant revoked; all open cases set to `abandoned` unless a referral is live |
| 2 | Contact stops immediately. No farewell message — a goodbye is a contact. |
| 3 | Nodes scheduled for removal; `node_install.removed_at` set |
| 4 | **Grace period [ASSUMED] 7 days**, so an accidental or coerced withdrawal is recoverable |
| 5 | Per-person key destroyed. Content fields become ciphertext nobody can read. |
| 6 | `person.display_name` → `'[withdrawn]'`; identifiers tombstoned, not deleted, so a reassigned phone number is never re-matched to her |
| 7 | `event_log` rows **kept**, with `person_id` rewritten to a one-way pseudonym — the only write ever permitted against the log, performed by a privileged migration role, and itself logged |
| 8 | Raw node events dropped; `sensor_daily` deleted; aggregate counts that mention no person retained |

**[AMBIGUOUS]** Step 7 is the sharpest unresolved point. Rewriting `person_id` in an append-only table is a contradiction however it is dressed up. Three options, and nobody has chosen:

1. **Pseudonymise in place** — one controlled exception, breaking the "never edited" rule explicitly and documenting it. *(What I have written above.)*
2. **Never store `person_id` in the log at all**, only an opaque per-person pseudonym from the start, resolvable through a mapping table that can be deleted. Cleaner, slower to query, and means the log alone can never answer "what happened to her?" even when you legitimately need to.
3. **Keep the log intact and argue the legal basis** for retaining it — safeguarding records, as a care provider would for clinical notes.

Option 2 is probably correct and option 1 is what I have specified, because option 2 complicates every query in §13 and should be chosen deliberately rather than adopted by a subagent. **This needs a decision from someone who can speak to the obligation, not just to the schema. It is deliberately left open — do not let a later contributor close it by picking whichever is convenient.**

One thing does narrow it, though it does not settle it. Once the per-person key is destroyed (step 5), **`person_id` resolves to nothing**: every table mapping it to a name, a number or an address holds ciphertext. The identifier is then arguably already pseudonymous without any rewrite, which would make option 1's log mutation unnecessary. **[ASSUMED]** — whether a regulator accepts "the key is gone" as equivalent to pseudonymisation is precisely the question I cannot answer, so this is offered as an argument for option 3, not as a resolution.

### 12.5a An open case at the moment she withdraws

`04-operational-procedures.md` §2.4 settles four rules the schema has to be able to express. Three are easy and the fourth is not:

| Rule | Schema |
|---|---|
| Anything not yet sent is discarded | `referral` in `drafted` → `cancelled` |
| **Anything she consented to and still wants, continues** | The `consent_grant` is **not** revoked. *That yes was hers and it was about cleaning, not about us.* |
| Anything already sent that she no longer wants is withdrawn with her | `referral` → `cancelled`; the organisation is told it is withdrawn **and nothing more** |
| **A passed climb-past-a-no gate is not retracted by withdrawal** | `escalation_gate_check` rows are **never** deleted or cancelled |

The second rule is the one that breaks a naive implementation, and it is worth being explicit: **"revoke all consents on withdrawal" is wrong.** A blanket revoke would cancel her cleaner, and the cleaner was never ours to cancel. Withdrawal revokes the four `enrolment_consent` domains and leaves `consent_grant` rows for services she still wants standing. The schema keeps these in two tables, so the distinction is expressible — but **nothing in the schema prevents a careless `UPDATE consent_grant SET revoked_at = now()`**, and this is the place to warn about it rather than assume it.

The fourth rule has no schema consequence beyond *do not delete*, and the operations document is right that it should be written in plain words rather than smoothed over: our data goes with her; a coordinator's own professional knowledge does not, and never ran through our software in the first place.

### 12.6 Retention outside withdrawal

**[ASSUMED]** throughout — no source addresses any of it:

| Data | Kept while enrolled | After enrolment ends |
|---|---|---|
| `raw_report` free text | Life of enrolment | **90 days**, then crypto-shredded |
| `observation` | Life of enrolment | **24 months** (trend history has care value) |
| `sensor_daily` | Life of enrolment | **24 months** |
| `node_event` raw | **30 days** rolling | — |
| `case`, `referral` | Indefinite | **7 years** — aligning with health-record convention **[ASSUMED]** |
| `event_log` structural | Indefinite | Indefinite, pseudonymised |
| `consent_grant`, `refusal`, `threshold_disclosure` | Indefinite | **Indefinite.** These are the proof the system behaved properly and are the last things to delete. |

**Where this disagrees with `04-operational-procedures.md` §3.3**, which was written in parallel and invented its own periods:

| Data | Mine | Theirs | Resolution |
|---|---|---|---|
| Raw sensor events | 30 days | 90 days | **Take 30.** Raw events have no analytical value past the daily rollup, and they are the most intimate data the system holds. 90 days is three times the exposure for no gain. **I may be missing a debugging need the operations document knows about** — if the rollup is ever recomputed from raw at a 60-day lag, 30 is too short. |
| Her messages and replies | 90 days post-enrolment | 12 months live | **Take theirs.** A care context plausibly needs to re-read what she said within the year, and my 90 days was anchored to nothing. |
| Daily summaries | 24 months | 2 years, then anonymised | Same number. **But their "anonymised" is unsafe as written and they say so:** a year of one household's door-opening times is close to unique and re-identifiable by anyone who knows her address. Their own caveat — anonymisation must mean *aggregated across many households, not relabelled with a number* — is the correct rule, and in schema terms it means **`sensor_daily` rows are deleted, not relabelled.** There is no "anonymised" state for a single-household time series. |
| Case records | 7 years | 6 years, deferring to the operator's policy | **Take theirs.** Deferring to the operator's own care-records policy is right; our number was invented and theirs at least knows it is a placeholder. |

**[AMBIGUOUS]** None of these periods is sourced from anything. Two documents independently inventing retention schedules and landing close together is **not** corroboration — it is the same guess made twice. The only row I would defend on its merits is the 30-day raw window.

---

## 13. The two queries this schema exists to serve

§1 claimed the two hardest operations are both queries. Here they are, because a schema that cannot express them is wrong whatever else it does.

### 13.1 Candidate people matching a fuzzy description near a block

> *"The auntie on the seventh floor who used to come to the Tuesday group."*

```sql
SELECT p.person_id, p.display_name, d.floor, d.unit,
       similarity(pr.name_normalised, :name_hint)            AS name_sim,
       max(sd.day) FILTER (WHERE sd.signal_type_id = :attendance) AS last_attended
FROM person p
JOIN residency res  ON res.person_id = p.person_id AND res.valid_to IS NULL
JOIN dwelling d     ON d.dwelling_id = res.dwelling_id
JOIN block b        ON b.block_id = d.block_id
JOIN person_record_membership m ON m.person_id = p.person_id AND m.revoked_at IS NULL
JOIN person_record pr ON pr.person_record_id = m.person_record_id
LEFT JOIN sensor_daily sd ON sd.person_id = p.person_id
WHERE b.postal_code = :postal_code
  AND (:floor IS NULL OR d.floor BETWEEN :floor - 1 AND :floor + 1)
  AND (:name_hint IS NULL OR pr.name_normalised % :name_hint
                          OR pr.name_phonetic = dmetaphone(:name_hint))
GROUP BY p.person_id, p.display_name, d.floor, d.unit, pr.name_normalised
ORDER BY name_sim DESC NULLS LAST, last_attended ASC NULLS FIRST
LIMIT 20;
```

Postal code narrows to one block (hundreds of rows at most), then trigram and phonetic matching rank within it. The floor tolerance of ±1 **[ASSUMED]** exists because neighbours miscount floors.

### 13.2 Every open case with who is holding it up

```sql
SELECT c.case_id, p.display_name, s.urgency, s.confidence, s.recommended_action,
       r.referral_id, o.name AS blocking_org, r.state AS referral_state,
       now() - coalesce(r.in_progress_at, r.released_at, r.drafted_at) AS stalled_for,
       t.timer_kind AS next_timer, t.due_at
FROM "case" c
JOIN person p ON p.person_id = c.person_id
JOIN LATERAL (SELECT * FROM scoring_run sr WHERE sr.case_id = c.case_id
              ORDER BY sr.scored_at DESC LIMIT 1) s ON true
LEFT JOIN referral r ON r.case_id = c.case_id AND r.state NOT IN ('resolved','cancelled')
LEFT JOIN organisation o ON o.organisation_id = r.organisation_id
LEFT JOIN LATERAL (SELECT * FROM referral_timer rt WHERE rt.referral_id = r.referral_id
                   AND rt.fired_at IS NULL ORDER BY rt.due_at LIMIT 1) t ON true
WHERE c.state <> 'closed' AND c.operator_id = :operator_id
ORDER BY s.urgency DESC, stalled_for DESC;
```

Two lateral joins — latest score, next timer — and the whole coordinator dashboard falls out of one statement. *This is why it is a relational store.* The same view over nested case documents is a scan and a reduce.

---

## 14. Every ambiguity, collected

The places where the behaviour documents do not say what must be stored. Each is a decision somebody has to make, and naming them is more useful than guessing.

### The one recommendation to act on before anything else

> **Auto-linking should be disabled entirely for the pilot.** Every candidate pair scoring above 0.60 goes to a human, and nothing links automatically.
>
> The reason is asymmetry, not caution for its own sake. **A wrong link merges two women's health trajectories** — one woman's decline is recorded against another, and the system then reasons confidently from a fiction about a person who may be genuinely unwell. A missed link merely leaves a duplicate, which a coordinator will spot and which costs nothing but a review. The two errors are not comparable, and until there is labelled data to tune the thresholds on, **any automatic threshold is a guess with the worse error on the wrong side of it.** The machinery in §3.4–3.5 should be built and should run in shadow mode, scoring and queueing without acting.

### On the retention conflict: two documents, two resolutions

`04-operational-procedures.md` §3.4 reaches the same append-only-versus-PDPA conflict and resolves it by **splitting the log** into a decision log kept forever and a content store deleted on schedule. This file resolves it by **crypto-shredding** — content never enters the log payload, and content tables sit under a per-person key whose destruction is irreversible.

**These are not competing answers. They are a structure and a mechanism, and they compose.** The split says *where content may live*; crypto-shredding says *how it is destroyed*, including on backup media that a `DELETE` never reaches. §11.1 implements the split's acceptance criterion — a decision-log row that stays defensible after its content is gone — and §12.3 supplies the destruction. **A future reader should not conclude the two documents disagree; they were written in parallel and arrived at complementary halves.** Where they genuinely diverge is on retention *periods*, reconciled in §12.6.

| # | Ambiguity | Where | Consequence of guessing wrong |
|---|---|---|---|
| 1 | **`deterioration_days` has no value** in any source | §5.2 | The climb-past-a-no gate cannot be implemented. Column exists, value does not. |
| 2 | **"Independent signal type" is undefined** | §6.3 | My `independence_class` taxonomy is invented. If independence means "cannot share a failure mode" rather than "different kind", the classes are wrong — and the two in-home classes share a gateway. |
| 3 | **Urgency and confidence have no scale or formula** | §8.1 | Schema stores a decomposition it cannot populate. |
| 4 | **How weight is apportioned to each contributing signal** | §8.1 | `case_signal.contribution_to_*` has no defined semantics. |
| 5 | **The baseline statistic** | §6.4 | Median/MAD is my choice. A 14-day window may not support any statistic. |
| 6 | **"Stop after three unanswered" — consecutive, or within a window?** | §9, §9.5 | Materially changes how often a silent person is contacted. **Now visibly inconsistent in this file:** `responder_budget_state` counts consecutive declines, `contact_budget_state` counts within a window. They should probably match. |
| 7 | **Does a closed channel ever reopen?** | §5.5 | No expiry column exists. If it reopens, this is a missing field, not a missing value. |
| 8 | **What she signs at enrolment, and in what form** | §5.1 | No `consent_artifact` table. Consent is a staff attestation plus `teachback_note`. The operations document decided against recording audio or video, which closes the question of *what not to store* but not what she is given. |
| 9 | **Whether an old threshold disclosure binds after the product changes** | §5.2 | I assumed yes. Means several live rule sets at once. |
| 10 | **What legitimately closes a case with no referral** | §8.4 | No vocabulary for a benign close. |
| 11 | **Pseudonymising the decision log on withdrawal** | §12.4 | Three options, none chosen, and the choice shapes every query. **Still the most consequential open item here, and deliberately left open on instruction.** Destroying the per-person key weakens the case for option 1 but does not settle it. |
| 12 | **All retention periods** | §7.3, §12.6 | Entirely invented — twice, independently, which is not corroboration. Needs someone who knows the PDPA obligation and sector convention. |
| 13 | **Is there a neighbour-report channel at all?** | §3.6 | `unresolved_subject` is either necessary or dead weight. |
| 14 | **Auto-link thresholds** | §3.5 | 0.95/0.60 invented. **See the recommendation above: disable auto-link for the pilot.** |
| 15 | **Ack-token expiry, and whether it survives reassignment** | §10 | Currently an invented expiry on an undefined period. |
| 16 | ~~Tier 2 neighbour responder undefined~~ — **resolved.** | §9.5 | Now specified in `04-operational-procedures.md` §4 and modelled as `responder`, `responder_assignment`, `knock_request`. |
| 17 | **Single tenant or many** | §1.4 | RLS vs. separate databases. Cheap now, expensive later. |
| 18 | **Whether `no_reply` classifications hang off the reply or the contact attempt** | §9 | A modelling wrinkle I have flagged rather than silently fixed. |
| 19 | **What the gateway stores and what happens to readings while it is offline** | §7 | Named as the largest hole in the architecture. The two timestamps on `node_event` assume late delivery is possible and ordered; nothing confirms that. |
| 20 | **Tier 3 escalation sign-off** | §8.3 | The ladder does not say whether Tier 2→3 has its own sign-off beyond the one-click release. `escalation_gate_check` covers the climb past a refusal only. |
| 21 | **Which of the four enrolment consents is mandatory** | §5.3 | `04-operational-procedures.md` makes `sensors` the floor and flags its own reasoning as arguable; a "messages only, no sensors" enrolment is coherent and might be worth offering. The schema carries `is_declinable` as data so this is one row to change, not a migration. |
| 22 | **A case's *kind of suspicion* is not modelled** | §9.5 | **The rule "never ask a responder to knock on a suspected fall" cannot be enforced**, because `scoring_run` records urgency and confidence but not what kind of thing is feared. Needs a `suspicion_kind`, which is the scoring model's taxonomy to define. **The most important new gap.** |
| 23 | **Can `messaging_stopped` and `paused` coexist?** | §12.4 | The `EXCLUDE` constraint forces participation states to be sequential. If they can overlap, `messaging_stopped` is an attribute, not a state. |
| 24 | **The Tier 2 fallback chain is a query with no table** | §9.5 | "If Tier 2 has no willing human in it, the tier is empty and the case waits at Tier 1" should be inspectable, not inferred. Rung 3 needs a staff-assignment table this file does not have. |
| 25 | **"Anonymised" has no safe meaning for a single household's time series** | §12.6 | Both documents use the word; a year of one flat's door times is re-identifiable from the address. In schema terms there is no anonymised state — the rows are deleted or they are personal data. |

---

## What is not designed here

- **The gateway's data handling.** Named as the largest hole in the architecture and not closed by this file.
- **The scoring model itself.** This schema constrains it — it must emit a ranked, attributable decomposition — and does not specify it.
- **The baseline algorithm.** A table shape, not a method.
- **Authentication, roles and the dashboard's permission model.** Only `operator_id` scoping and the grants on `event_log` are specified. **`04-operational-procedures.md` §3.5 goes further than this file does** — every view of a record logged including the coordinator's, named individuals never shared logins, and a flag to the data protection officer when staff read a senior they are not responsible for. That needs an `access_log` table and a staff-responsibility table, neither of which exists here. **It is a real gap, not a deferral:** an access rule that is not in the schema is a rule a shared centre login quietly defeats.
- **`suspicion_kind` on `scoring_run`**, without which the rule "never ask a responder to knock on a suspected fall" cannot be enforced in data. Ambiguity 22.
- **Migrations, indexing under real load, and partitioning of `event_log`.** Premature before anything is built.
