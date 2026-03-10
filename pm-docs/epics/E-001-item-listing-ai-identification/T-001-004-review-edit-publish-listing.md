# Test Plan: Review, Edit, and Publish Listing

**ID:** T-001-004
**Story:** S-001-004
**Epic:** E-001
**Project:** focker
**Created:** 2026-03-04
**Updated:** 2026-03-04
**Version:** 1.0

---

## Scope

After AI identification and borrowability scoring, the Lender reviews the draft listing, edits any fields, sets initial availability, and explicitly publishes. Published items must appear in neighborhood browse within 60 seconds. Exiting mid-edit auto-saves the draft for resumption. Covers the full review→edit→publish path, draft persistence, validation, and network-failure handling.

## Prerequisites

- Lender has a verified account with neighborhood set (S-001-001 Done)
- Item has been photo-identified (S-001-002 Done)
- Borrowability score has been generated (S-001-003 Done)
- Browse is available in staging with at least one Borrower account to verify appearance (or use a second test account)
- Network failure simulation available in staging

## AC Coverage Map

| AC | Test Cases | Coverage |
|----|-----------|----------|
| AC-001 (AI draft → review screen → name, desc, category, condition all editable) | TC-001-004-001 | ✓ |
| AC-002 (edit description → save → borrowers see updated text, not AI original) | TC-001-004-002 | ✓ |
| AC-003 (tap Publish → confirmed → item appears in browse within 60 seconds) | TC-001-004-003 | ✓ |
| AC-004 (exit before publishing → return to mgmt → draft saved and resumable) | TC-001-004-004 | ✓ |

---

## Test Cases

### TC-001-004-001: Review screen shows all AI-generated fields as editable

**Type:** Happy Path
**Priority:** P1
**AC Covered:** AC-001
**Dependencies:** S-001-002, S-001-003 must be Done

**Preconditions:**
- Item has been identified and scored
- User is on the draft listing review screen

**Steps:**
1. Observe the review screen after identification completes
2. Confirm name field is present and tappable
3. Confirm description field is present and tappable
4. Confirm category selector is present and changeable
5. Confirm condition selector (Good / Fair / Well-worn) is present and changeable

**Expected Result:**
All four fields are visible and editable. Tapping each field opens an appropriate input (text field, dropdown, or selector). No field is locked or read-only.

**Failure Indicators:**
Any field is missing or read-only; tapping a field does nothing; the AI-generated values cannot be changed.

---

### TC-001-004-002: Edited description is what borrowers see after publish

**Type:** E2E
**Priority:** P1
**AC Covered:** AC-002
**Dependencies:** S-001-002, S-001-003 must be Done

**Preconditions:**
- Item has been identified (AI generates a description)
- A second Borrower test account is available to verify the borrower-facing view

**Steps:**
1. On the review screen, note the AI-generated description
2. Clear the description field and type a new, distinct description (e.g., "This is a custom test description for QA purposes")
3. Tap "Save" or proceed to publish
4. Tap "Publish"
5. Log in as a Borrower test account
6. Find the listing in neighborhood browse
7. Tap the listing to view the detail

**Expected Result:**
The Borrower sees the custom description entered in step 2 — not the original AI-generated text.

**Failure Indicators:**
The original AI description is shown to the Borrower; the description is blank; the wrong description is shown; the listing is not findable.

---

### TC-001-004-003: Publish makes item appear in neighborhood browse within 60 seconds

**Type:** E2E
**Priority:** P1
**AC Covered:** AC-003
**Dependencies:** S-001-002, S-001-003 must be Done

**Preconditions:**
- Draft listing is ready to publish
- A Borrower test account exists within the Lender's neighborhood radius
- Timer available to measure elapsed time

**Steps:**
1. On the review screen, set availability to "Available now"
2. Tap "Publish"
3. Start timer at tap
4. Switch to the Borrower test account
5. Open or refresh neighborhood browse
6. Look for the newly published item

**Expected Result:**
The item appears in neighborhood browse for the Borrower within 60 seconds of the Publish tap. The listing shows the correct name, photo, and availability status.

**Failure Indicators:**
Item does not appear within 60 seconds; item appears but with wrong data; item appears for Borrowers outside the Lender's neighborhood; item appears before Publish is tapped (auto-publish bug).

---

### TC-001-004-004: Exiting mid-edit auto-saves draft; resumable from item management

**Type:** Happy Path
**Priority:** P1
**AC Covered:** AC-004
**Dependencies:** None

**Preconditions:**
- Draft listing exists (item identified, not yet published)
- Edits have been made (e.g., description changed)

**Steps:**
1. On the review/edit screen, make a change to the description
2. Navigate away without tapping Publish (use back button or home button)
3. Navigate to item management screen
4. Find and tap the draft listing

**Expected Result:**
The draft is present in item management with the edits intact. Tapping it reopens the edit screen with all changes preserved. The listing is not published.

**Failure Indicators:**
Draft is not saved; changes are lost; the listing is marked published when it should still be a draft; the draft does not appear in item management.

---

### TC-001-004-005: Photo management — minimum 1, maximum 5 photos enforced

**Type:** Negative
**Priority:** P2
**AC Covered:** None (FR coverage — photo count)
**Dependencies:** None

**Preconditions:**
- On the review/edit screen with a single photo (from identification)

**Steps:**
1. Attempt to remove the only photo — observe validation
2. Add photos until reaching 5 total
3. Attempt to add a 6th photo

**Expected Result:**
Removing the last photo is blocked with a message like "At least one photo is required." Adding a 6th photo is rejected with a message like "Maximum 5 photos per item."

**Failure Indicators:**
The listing can be published with zero photos; more than 5 photos can be added; no validation message appears for either limit.

---

### TC-001-004-006: Lender sets initial availability before publishing

**Type:** Happy Path
**Priority:** P2
**AC Covered:** None (FR coverage — initial availability)
**Dependencies:** None

**Preconditions:**
- On the review/edit screen, prior to publishing

**Steps:**
1. Observe the availability selector — note default state
2. Set availability to "Available now"
3. Publish and verify item appears in browse
4. Repeat with a second item: set to "Not available yet" → publish
5. Verify the second item does NOT appear in browse immediately

**Expected Result:**
"Available now" items appear in Borrower browse immediately after publishing. "Not available yet" items are published (visible to Lender in management) but do not appear in Borrower browse until the Lender marks them available.

**Failure Indicators:**
"Not available yet" items appear in browse; "Available now" items don't appear; the selector has no effect; the default state is unclear.

---

### TC-001-004-007: Blank description blocked at publish

**Type:** Negative
**Priority:** P1
**AC Covered:** None (Negative Scenario — empty description)
**Dependencies:** None

**Preconditions:**
- On the review/edit screen

**Steps:**
1. Clear the description field completely (delete all text)
2. Tap "Publish"

**Expected Result:**
Publish is blocked. A validation message appears: "Description required" (or equivalent). The listing is not published.

**Failure Indicators:**
The listing publishes with a blank description; no validation message appears; the Publish button is disabled without explanation; only the AI description is cleared while a hidden fallback is used.

---

### TC-001-004-008: Network failure during publish — draft retained, retry possible

**Type:** Negative
**Priority:** P2
**AC Covered:** None (Negative Scenario — network failure)
**Dependencies:** None

**Preconditions:**
- On the review/edit screen, ready to publish
- Network failure simulation available (airplane mode or staging proxy)

**Steps:**
1. Disable network connectivity
2. Tap "Publish"
3. Observe the error handling
4. Re-enable network connectivity
5. Retry publish

**Expected Result:**
An error message appears indicating the publish failed (e.g., "Couldn't publish — check your connection and try again"). The draft is retained with all edits intact. The Lender can retry and the publish succeeds on retry.

**Failure Indicators:**
Draft is lost after a failed publish; no error message is shown; the listing is partially published (visible to some Borrowers but not others); retry is not possible.

---

### TC-001-004-009: Cannot publish an item already out on loan

**Type:** Edge Case
**Priority:** P2
**AC Covered:** None (Edge Case — item re-listed while on loan)
**Dependencies:** S-001-004 must be Done; borrow flow must be available to create an "out on loan" state

**Preconditions:**
- An item is currently out on loan (active borrow)
- The Lender attempts to re-list or re-publish the same item (edge case from re-listing flow)

**Steps:**
1. Navigate to an item that is currently out on loan
2. Attempt to publish or re-publish it

**Expected Result:**
The publish action is prevented with a clear warning such as "This item is currently on loan — it cannot be published again until it is returned."

**Failure Indicators:**
The item can be published while on loan; no warning appears; the listing enters a conflicted state (listed and on loan simultaneously).

---

## Out of Scope

- Auto-publishing after any action — verified as not possible; Publish requires explicit tap (TC-001-004-003)
- Minimum description length beyond "not empty" — not a requirement; verified by TC-001-004-007
- Suggested description improvements — Future Scope
- Listing templates — Future Scope

## Automation Notes

- **Data setup:** Requires two test accounts (Lender + Borrower) within the same neighborhood; staging must support 60-second publish timing verification; network failure simulation via proxy (e.g., Charles Proxy or staging flag)
- **Selector strategy:** Edit fields, Publish button, availability selector, photo add/remove controls, and validation messages should all have `data-testid` attributes
- **Flakiness risks:** TC-001-004-003 timing test (60-second appearance) is sensitive to indexing latency in CI — use a staging flag to force immediate index refresh in automated runs
- **Suggested framework:** Appium/Detox for publish E2E; unit tests for validation (empty description, photo limits); mock network for TC-001-004-008
- **Automation priority:** TC-001-004-001, TC-001-004-003, TC-001-004-004, TC-001-004-007 — P1, highest ROI

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-03-04 | 1.0 | — | Created |
