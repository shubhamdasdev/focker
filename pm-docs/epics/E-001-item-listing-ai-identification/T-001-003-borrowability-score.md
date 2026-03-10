# Test Plan: Borrowability Score

**ID:** T-001-003
**Story:** S-001-003
**Epic:** E-001
**Project:** focker
**Created:** 2026-03-04
**Updated:** 2026-03-04
**Version:** 1.0

---

## Scope

After an item is photo-identified, the Lender sees a borrowability score (1–10) with four contributing factors (durability, infrequency of use, replacement cost, portability), each with an individual rating and one-line explanation. Items scoring 7+ receive a "Great for lending" badge; items scoring below 4 receive an explanatory note. Score cannot be manually overridden.

## Prerequisites

- Lender has a verified account with neighborhood set (S-001-001 Done)
- Item has been photo-identified (S-001-002 Done)
- Scoring service available (or mockable) in staging
- Test items covering score ranges: high (≥7), medium (4–6), low (<4)

## AC Coverage Map

| AC | Test Cases | Coverage |
|----|-----------|----------|
| AC-001 (identified item → score 1–10 + four factors with individual ratings) | TC-001-003-001 | ✓ |
| AC-002 (score ≥7 → "Great for lending" badge) | TC-001-003-002 | ✓ |
| AC-003 (score <4 → explanatory note, listing not blocked) | TC-001-003-003 | ✓ |

---

## Test Cases

### TC-001-003-001: Identified item displays borrowability score with all four factors

**Type:** Happy Path
**Priority:** P1
**AC Covered:** AC-001
**Dependencies:** S-001-002 must be Done

**Preconditions:**
- Logged in as a Lender
- Item has been identified via photo (any item with a recognized category)
- Scoring service is available

**Steps:**
1. Complete photo identification for a recognized item (e.g., a power drill)
2. Observe the draft listing screen

**Expected Result:**
A borrowability score between 1 and 10 is displayed. Below the score, all four factors are shown: durability, infrequency of use, replacement cost, and portability — each with an individual rating and a one-line explanation. No factor is missing.

**Failure Indicators:**
Score is not displayed; fewer than four factors appear; any factor lacks an individual rating or explanation; score is outside the 1–10 range.

---

### TC-001-003-002: Item scoring 7 or above displays "Great for lending" badge

**Type:** Happy Path
**Priority:** P1
**AC Covered:** AC-002
**Dependencies:** S-001-002 must be Done

**Preconditions:**
- A test item known to score ≥7 in staging (e.g., a power drill or ladder — high durability, infrequent use, high replacement cost, portable)
- Scoring service returns a deterministic result in staging

**Steps:**
1. Identify the high-scoring test item via photo
2. Observe the draft listing screen for the badge

**Expected Result:**
A "Great for lending" badge (or equivalent visual indicator) is displayed alongside or near the score. The badge is only shown when score ≥ 7.

**Failure Indicators:**
Badge does not appear for a score ≥7; badge appears for a score <7; badge appears but score is not shown; badge text is different from "Great for lending."

---

### TC-001-003-003: Item scoring below 4 shows explanatory note without blocking listing

**Type:** Negative
**Priority:** P1
**AC Covered:** AC-003
**Dependencies:** S-001-002 must be Done

**Preconditions:**
- A test item known to score <4 in staging (e.g., a china tea set — fragile, high-wear, low portability)
- Scoring service returns a deterministic result

**Steps:**
1. Identify the low-scoring test item via photo
2. Observe the draft listing screen
3. Attempt to proceed to review/publish

**Expected Result:**
A note appears explaining why the item may be hard to lend (e.g., "Fragile or high-wear items are harder to lend"). The listing flow is not blocked — the user can still proceed to publish. No error or gate prevents continuing.

**Failure Indicators:**
No explanatory note appears; the listing is blocked or an error prevents continuation; the note uses language that implies the item cannot be listed.

---

### TC-001-003-004: Unrecognized item category — neutral score of 5 with "estimated" note

**Type:** Negative
**Priority:** P2
**AC Covered:** None (Negative Scenario — unrecognized category)
**Dependencies:** S-001-002 must be Done

**Preconditions:**
- An item that was identified but assigned to an unrecognized or missing category (use a staging mock that returns an unknown category)

**Steps:**
1. Identify an item that returns an unrecognized category
2. Observe the borrowability score on the draft listing screen

**Expected Result:**
Score of 5 is displayed. A note indicates that scoring is estimated (e.g., "Score is an estimate — category not fully recognized"). The four factors are still shown, or a graceful fallback is presented.

**Failure Indicators:**
Score is 0 or null; an error is thrown; no note about estimated scoring appears; the draft listing cannot be viewed.

---

### TC-001-003-005: Scoring service unavailable — listing shown without score

**Type:** Negative
**Priority:** P2
**AC Covered:** None (Negative Scenario — service down)
**Dependencies:** None

**Preconditions:**
- Scoring service is unavailable (staging flag to simulate outage)
- Item has been identified via photo

**Steps:**
1. Identify an item while the scoring service is down
2. Observe the draft listing screen

**Expected Result:**
The draft listing is displayed without a score. A message reads "Score unavailable" (or equivalent). The lender can still proceed to review and publish the listing.

**Failure Indicators:**
App crashes or shows an unhandled error; the listing cannot be accessed; no message about the unavailable score is shown; a fake score of 0 is displayed without explanation.

---

### TC-001-003-006: Expensive but fragile item — high replacement cost does not dominate score

**Type:** Edge Case
**Priority:** P2
**AC Covered:** None (Edge Case — crystal vase / fragile high-value item)
**Dependencies:** S-001-002 must be Done

**Preconditions:**
- A test item that is both expensive and fragile (e.g., a crystal vase or fine art print) — staging mock returns high replacement cost, low portability, low durability

**Steps:**
1. Identify the fragile high-value test item
2. Observe the individual factor ratings and overall score

**Expected Result:**
Low portability and low durability factor ratings pull the overall score down, even though replacement cost is high. The final score reflects the balance of all four factors — it should not be inflated purely by replacement cost. Score is expected to be below 5.

**Failure Indicators:**
The score is above 7 (suggesting replacement cost is dominating unfairly); portability and durability ratings are not shown as low; the scoring logic ignores multiple factors.

---

### TC-001-003-007: Score is not manually overridable by lender

**Type:** Negative
**Priority:** P2
**AC Covered:** None (FR coverage — score is read-only)
**Dependencies:** S-001-002 must be Done

**Preconditions:**
- Item has been identified and score displayed

**Steps:**
1. On the draft listing screen, attempt to tap the score or any factor rating
2. Attempt to type a different value into any score-related field

**Expected Result:**
The score and all four factor ratings are read-only. No UI affordance (input, slider, edit icon) allows the lender to change any score value.

**Failure Indicators:**
Any score field or factor rating is editable; a tap on the score opens an edit mode; the score can be changed via any interaction.

---

## Out of Scope

- Preventing listing of low-scoring items — score is informational only; verified in TC-001-003-003
- Scoring refinement based on lending outcomes — Future Scope
- Lender-provided context to improve score — Future Scope
- Score visibility on the borrower-facing listing detail — covered in S-001-004 (publish) test plan context; not re-tested here

## Automation Notes

- **Data setup:** Staging scoring service must support deterministic results keyed by item category or test flag; prepare at least three test item configs (high ≥7, medium 4–6, low <4)
- **Selector strategy:** Score display, badge element, factor rows, and "unavailable" fallback message should have `data-testid` attributes
- **Flakiness risks:** TC-001-003-002 and TC-001-003-003 depend on the scoring service returning consistent results — use fixed mocks in automation, not live AI scoring
- **Suggested framework:** Unit tests for scoring logic and badge threshold; Appium/Detox for display integration; mock scoring service for CI
- **Automation priority:** TC-001-003-001, TC-001-003-002, TC-001-003-003 — P1, highest ROI

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-03-04 | 1.0 | — | Created |
