# Test Plan: Mark Item Unavailable

**ID:** T-001-005
**Story:** S-001-005
**Epic:** E-001
**Project:** focker
**Created:** 2026-03-04
**Updated:** 2026-03-04
**Version:** 1.0

---

## Scope

A Lender with at least one published item can toggle its availability status between "Available" and "Unavailable" from the item management screen. Unavailable items disappear from Borrower browse/search within 5 seconds and reappear within 5 seconds when re-enabled. Covers the happy path toggle, the management view label, the pending-request cancellation edge case, and the on-loan prevention edge case.

## Prerequisites

- Lender has at least one published item (S-001-004 Done)
- A Borrower test account exists within the Lender's neighborhood (to verify browse/search visibility)
- Access to item management screen in staging
- Borrow request flow available (for TC-001-005-004) — this may require E-003 stories to be partially testable

## AC Coverage Map

| AC | Test Cases | Coverage |
|----|-----------|----------|
| AC-001 (published item → mark unavailable → disappears from browse/search within 5s) | TC-001-005-001 | ✓ |
| AC-002 (unavailable item → mark available → reappears in browse/search within 5s) | TC-001-005-002 | ✓ |
| AC-003 (unavailable item → management screen → clearly labeled "Unavailable") | TC-001-005-003 | ✓ |

---

## Test Cases

### TC-001-005-001: Mark available item unavailable — disappears from browse within 5 seconds

**Type:** E2E
**Priority:** P1
**AC Covered:** AC-001
**Dependencies:** S-001-004 must be Done

**Preconditions:**
- Lender has a published, available item
- Borrower test account can see the item in neighborhood browse
- Timer available

**Steps:**
1. Confirm item is visible in Borrower browse (take note of the item)
2. As Lender, navigate to item management screen
3. Find the item and tap "Mark unavailable" (or toggle to Unavailable)
4. Start timer
5. Switch to Borrower test account
6. Refresh neighborhood browse and/or search for the item by name

**Expected Result:**
Within 5 seconds of the toggle, the item no longer appears in Borrower browse or search results.

**Failure Indicators:**
Item still appears after 5 seconds; item disappears immediately with no toggle action (accidental trigger); item reappears after a page refresh; search results still return the item.

---

### TC-001-005-002: Mark unavailable item available — reappears in browse within 5 seconds

**Type:** E2E
**Priority:** P1
**AC Covered:** AC-002
**Dependencies:** S-001-004 must be Done; TC-001-005-001 must have been run to set item to unavailable

**Preconditions:**
- Item is currently marked Unavailable
- Borrower test account confirms item is not visible in browse

**Steps:**
1. As Lender, navigate to item management screen
2. Find the unavailable item and toggle it to "Available"
3. Start timer
4. Switch to Borrower test account
5. Refresh neighborhood browse and/or search for the item

**Expected Result:**
Within 5 seconds, the item reappears in Borrower browse and search results.

**Failure Indicators:**
Item does not reappear after 5 seconds; item reappears in wrong neighborhood; item shows as unavailable to Borrower; search does not return the item.

---

### TC-001-005-003: Unavailable item is clearly labeled in Lender's management view

**Type:** Happy Path
**Priority:** P1
**AC Covered:** AC-003
**Dependencies:** S-001-004 must be Done

**Preconditions:**
- Lender has at least one unavailable item and at least one available item

**Steps:**
1. As Lender, navigate to item management screen
2. Locate the unavailable item in the list

**Expected Result:**
The unavailable item has a clear visual indicator — a label, badge, or status text reading "Unavailable" (or equivalent). It is visually distinguishable from available items. The item is still visible to the Lender (not hidden).

**Failure Indicators:**
The unavailable item is hidden from the Lender's own view; no status label appears; the unavailable item looks identical to available items; the label text is ambiguous.

---

### TC-001-005-004: Pending borrow request exists — marking unavailable cancels request and notifies borrower

**Type:** Negative
**Priority:** P2
**AC Covered:** None (Negative Scenario — pending request)
**Dependencies:** S-001-004 must be Done; E-003 borrow request flow must be testable

**Preconditions:**
- Lender has a published available item
- A Borrower has submitted a borrow request for that item (request is pending, not yet approved)

**Steps:**
1. As Lender, navigate to item management
2. Toggle the item with the pending request to "Unavailable"
3. Observe what happens to the pending request
4. Check the Borrower's notifications or request status

**Expected Result:**
The pending borrow request is cancelled. The Borrower receives a notification that the item is no longer available and the request has been cancelled. The item disappears from Borrower browse within 5 seconds.

**Failure Indicators:**
Pending request remains active after item is marked unavailable; Borrower is not notified; item disappears from browse but the request still shows as pending; the system allows the Borrower to still submit or approve the request.

---

### TC-001-005-005: Item currently on loan — toggle to unavailable is prevented

**Type:** Edge Case
**Priority:** P2
**AC Covered:** None (Edge Case — item on active loan)
**Dependencies:** S-001-004 must be Done; active loan must exist (requires E-003)

**Preconditions:**
- An item is currently out on loan (active, confirmed borrow)
- Lender is on the item management screen

**Steps:**
1. Locate the item that is currently on loan
2. Attempt to toggle its availability to "Unavailable"

**Expected Result:**
The toggle is disabled or the action is blocked. A message appears explaining: "This item is currently out on loan — it cannot be marked unavailable until it is returned."

**Failure Indicators:**
The toggle succeeds and the item is marked unavailable while on loan; no explanation is shown; the Borrower's active loan is disrupted; the app crashes.

---

### TC-001-005-006: No expiry — availability remains manual indefinitely

**Type:** Happy Path
**Priority:** P3
**AC Covered:** None (FR coverage — no auto-expiry)
**Dependencies:** S-001-004 must be Done

**Preconditions:**
- Item has been marked Unavailable
- A configurable amount of time has passed (staging: simulate passage of time, e.g., 7 days)

**Steps:**
1. Mark an item Unavailable
2. In staging, advance time by at least 7 days (or wait / simulate)
3. Check the item status in management

**Expected Result:**
Item remains Unavailable. It has not been automatically re-enabled. No expiry notification has been sent to the Lender.

**Failure Indicators:**
Item auto-reverts to Available after any time period; a scheduled job changes the status without Lender action.

---

## Out of Scope

- Auto-expiry of unavailability — explicitly excluded per Do Not Do; verified in TC-001-005-006
- Hiding unavailable items from Lender's management view — explicitly excluded per Do Not Do; verified in TC-001-005-003
- Scheduled availability (available from/to dates) — Future Scope
- Recurring unavailability — Future Scope

## Automation Notes

- **Data setup:** Requires a published listing; a Borrower account in the same neighborhood; and (for TC-001-005-004/005) a borrow request or active loan — depends on E-003 being testable
- **Selector strategy:** Availability toggle, status badge/label, management list items should have `data-testid` attributes; the disabled toggle state (on-loan case) needs a distinct identifier
- **Flakiness risks:** TC-001-005-001 and TC-001-005-002 have a 5-second timing requirement — use staging with a forced index update or check at 3-second intervals rather than a single point-in-time check
- **Suggested framework:** Appium/Detox for toggle E2E; unit tests for the business rule (on-loan block, pending-request cancellation)
- **Automation priority:** TC-001-005-001, TC-001-005-002, TC-001-005-003 — P1; TC-001-005-004, TC-001-005-005 require E-003 to be in place first

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-03-04 | 1.0 | — | Created |
