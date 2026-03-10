# Analytics Plan — Focker

**Version:** 1.0
**Updated:** 2026-03-04
**Project:** focker

---

## Analytics Platform

| Concern | Decision | Notes |
|---------|---------|-------|
| Event collection | Google Analytics 4 (GA4) | Mobile: `@react-native-firebase/analytics` (same Firebase SDK used for FCM). Server-side transactional events: GA4 Measurement Protocol (HTTP POST). |
| Data warehouse | GA4 → BigQuery | GA4 has a native free daily BigQuery export — enable from the GA4 console when ready. No additional tooling needed at launch. |
| Dashboard tool | GA4 built-in + Looker Studio | GA4 Explorations covers early-stage funnel analysis. Looker Studio for custom dashboards once BigQuery export is active. |
| Client vs. server | Mixed | View-based events (`item_detail_viewed`) fire client-side via the mobile SDK. State-change events (`item_listed`, `borrow_requested`, etc.) fire server-side via Measurement Protocol after DB commit. |

---

## Naming Conventions

- **Events:** past-tense `snake_case` — `account_created`, `item_listed`, `borrow_completed`
- **Properties:** `snake_case` bounded enums or booleans — `category`, `rated_role`, `ai_identified: true | false`. Avoid raw IDs (UUIDs) as event properties — they are unbounded and useless as BI dimensions; use the descriptive attribute instead (e.g. `category` not `item_id`).
- **User traits:** `snake_case` — `neighborhood_id`, `signup_week`
- **No PII** in any event property — no name, phone, email, or exact address

---

## User Dimensions

Set via `analytics.setUserId()` + `analytics.setUserProperties()` at login. GA4 attaches these to all downstream events automatically — do not pass them as event parameters.

| Dimension | Type | Description | Set When | Cardinality note |
|-----------|------|-------------|---------|-----------------|
| `user_id` | string (UUID) | Unique user identifier | Account creation | Identity key — not a grouping dimension |
| `neighborhood_id` | string | The neighborhood this user is assigned to | Onboarding — when address is geocoded and neighborhood is set | Use as a filter or join key; at scale, aggregate at city/region level rather than slicing by individual neighborhood ID |
| `signup_week` | string | ISO week the user signed up — e.g. `"2026-W09"` | Account creation | Pre-bucketed weekly cohort (~52 values/year). Directly groupable. Do not store a raw timestamp — every value would be unique and useless as a dimension. |

**Note on user_role:** Focker users can be both lenders and borrowers — it is not a fixed identity trait. Role context is carried by the events themselves (who fires `item_listed` is a lender; who fires `borrow_requested` is a borrower in that transaction).

---

## Core Funnel

The minimum event sequence that proves Focker works end-to-end.

| Step | Event | Source |
|------|-------|--------|
| 1 | `account_created` | AE-001 |
| 2 | `item_listed` | AE-001 |
| 3 | `item_detail_viewed` | AE-002 |
| 4 | `borrow_requested` | AE-003 |
| 5 | `borrow_approved` | AE-003 |
| 6 | `borrow_completed` | AE-003 |

**Health threshold:** ≥75% of `borrow_requested` events should reach `borrow_completed` within 30 days.

---

## Dashboard Requirements

### System Health

**Purpose:** Is Focker working today? Are transactions flowing?
**Required events:** `account_created`, `item_listed`, `borrow_requested`, `borrow_approved`, `borrow_completed`
**Key signals:** new accounts/day, items listed/day, request → completion funnel, `item_ai_identified` failure rate

### E-001 — Listing & AI Success

**Purpose:** Are lenders listing items, and is AI carrying the load?
**Success metric:** 80% of listings created via photo AI; end-to-end listing time <2 min
**Required events:** `item_ai_identified`, `item_listed`
**Key query:** `count(item_listed where ai_identified=true) / count(item_listed)` = AI adoption rate

### E-002 — Browse Discovery

**Purpose:** Are borrowers finding relevant items quickly?
**Success metric:** 70% of browse sessions view at least one item; <30s to first item
**Required events:** `item_detail_viewed`
**Key query:** sessions with ≥1 `item_detail_viewed` / total sessions = browse success rate
**Slice by:** `source` (browse vs. search), `neighborhood_id`

### E-003 — Transaction Completion

**Purpose:** Are borrows completing end-to-end?
**Success metric:** 75% of requests completed request → return; 90% returns with photo check-in
**Required events:** `borrow_requested`, `borrow_approved`, `borrow_completed`
**Key query:** `count(borrow_completed) / count(borrow_requested)` = completion rate

### E-004 — Trust & Approval Rate

**Purpose:** Are lenders approving requests? Is the rating system being used?
**Success metric:** >80% of borrow requests approved
**Required events:** `borrow_approved`, `borrow_requested`, `rating_submitted`
**Key query:** `count(borrow_approved) / count(borrow_requested)` = approval rate; `count(rating_submitted) / count(borrow_completed)` = rating completion rate

---

## Epic Analytics Docs

| Doc | Epic | Events |
|-----|------|--------|
| AE-001 | E-001 Item Listing & AI Identification | `account_created`, `item_ai_identified`, `item_listed` |
| AE-002 | E-002 Neighborhood Browse & Search | `item_detail_viewed` |
| AE-003 | E-003 Borrow & Return Management | `borrow_requested`, `borrow_approved`, `borrow_completed` |
| AE-004 | E-004 Trust & Community | `rating_submitted` |

---

## For Coding Agents

Before implementing any story, check for required analytics instrumentation:

1. Find your story's parent epic — e.g. `S-001-003` belongs to `E-001`
2. Read `AE-{epicNum}.md` in the same epic folder — e.g. `epics/E-001-item-listing-ai-identification/AE-001.md`
3. Filter the Events table to rows where **Story = your story ID**
4. Implement those events at the described trigger point, using the exact event name and all listed key properties
5. If no row matches your story ID, no instrumentation is required for this story

Do not pass `user_id` or `timestamp` as event parameters — GA4 attaches user identity via `setUserId()` (called once at login) and records timestamps automatically. Only pass the event-specific properties listed in the AE doc. Fire server-side events via the Measurement Protocol after the state change commits to the database. Route all analytics calls through a single `analytics` service module — never inline. Fail silently if GA4 is unavailable.

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-03-04 | 1.0 | — | Created |
| 2026-03-04 | — | — | Added cardinality notes to user dimensions; updated properties naming convention to discourage raw IDs |
| 2026-03-04 | — | — | Replaced account_created_at (raw ISO 8601, unique per user) with signup_week (pre-bucketed ISO week string, ~52 values/year) |
| 2026-03-04 | — | — | Platform: Segment → GA4 + Firebase Analytics SDK. Removed user_id/timestamp from event parameter instructions — GA4 attaches via setUserId() and auto-timestamp |
