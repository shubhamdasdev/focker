# Test Plan: Manage Listed Items

**ID:** T-001-006
**Story:** S-001-006
**Epic:** E-001
**Project:** focker
**Created:** 2026-03-04
**Updated:** 2026-03-04
**Version:** 1.0

---

## Scope

A Lender can view all their listed items in a single management screen — regardless of status (available, unavailable, out on loan) — with thumbnail, name, status, borrowability score, and times lent shown per item. From this view, the Lender can edit item details, toggle availability, or permanently delete an item (with confirmation). Items out on loan cannot be deleted. Covers the full management view, edit flow, delete flow, empty state, and large-catalog scrolling.

## Prerequisites

- Lender has at least one published item (S-001-004 Done)
- Items in various states exist in staging: available, unavailable, out on loan (may require E-003 for on-loan state)
- A second Borrower test account to verify item no longer appears after deletion

## AC Coverage Map

| AC | Test Cases | Coverage |
|----|-----------|----------|
| AC-001 (management screen → all items with status + thumbnail) | TC-001-006-001 | ✓ |
| AC-002 (tap Edit → edit screen → can update name, desc, photos, category, condition) | TC-001-006-002 | ✓ |
| AC-003 (tap Delete + confirm → permanently removed + no longer visible to Borrowers) | TC-001-006-003 | ✓ |
| AC-004 (item on loan → Delete disabled + explanation) | TC-001-006-004 | ✓ |

---

## Test Cases

### TC-001-006-001: Management screen shows all items with status, thumbnail, score, and times lent

**Type:** Happy Path
**Priority:** P1
**AC Covered:** AC-001
**Dependencies:** S-001-004 must be Done

**Preconditions:**
- Lender has at least 3 items in different states: one available, one unavailable, one out on loan (if E-003 is available)

**Steps:**
1. As Lender, navigate to the item management screen
2. Observe the item list

**Expected Result:**
All items are listed regardless of status. Each item shows: a photo thumbnail, item name, current status (Available / Unavailable / Out on Loan), borrowability score, and number of times lent. All three statuses are visually distinguishable.

**Failure Indicators:**
Any item is missing from the list; a required field (thumbnail, name, status, score, times lent) is absent for any item; unavailable or on-loan items are hidden; statuses look identical.

---

### TC-001-006-002: Edit item — all editable fields update correctly

**Type:** Happy Path
**Priority:** P1
**AC Covered:** AC-002
**Dependencies:** S-001-004 must be Done

**Preconditions:**
- Lender has an available, published item
- A Borrower test account can view the item's detail

**Steps:**
1. On management screen, tap "Edit" on an item
2. Change the item name to a new unique value
3. Change the description to new text
4. Add or swap a photo
5. Change the category to a different valid category
6. Change the condition
7. Save the changes
8. As Borrower, view the item listing detail

**Expected Result:**
The edit screen opens with all five fields editable: name, description, photos, category, condition. After saving, the Borrower-facing listing reflects all changes immediately (or within 60 seconds, consistent with publish timing).

**Failure Indicators:**
Any field is not editable; changes are not persisted after save; the Borrower still sees old data; the edit screen crashes; saving produces an error.

---

### TC-001-006-003: Delete item with confirmation — permanently removed from Borrower view

**Type:** Happy Path
**Priority:** P1
**AC Covered:** AC-003
**Dependencies:** S-001-004 must be Done

**Preconditions:**
- Lender has an available, published item not currently on loan
- A Borrower test account can currently see the item in browse

**Steps:**
1. On management screen, tap "Delete" on the item
2. Observe confirmation dialog
3. Confirm the deletion
4. Check the management screen for the item
5. Switch to Borrower account and search for the deleted item in browse

**Expected Result:**
A confirmation dialog appears before deletion. After confirmation, the item is permanently removed from the management screen. The item no longer appears in Borrower browse or search. The deletion is not reversible.

**Failure Indicators:**
No confirmation dialog appears; item is deleted without confirmation; item still appears on management screen; item is still visible to Borrowers; item can be recovered/undeleted.

---

### TC-001-006-004: Item out on loan — Delete button is disabled with explanation

**Type:** Negative
**Priority:** P1
**AC Covered:** AC-004
**Dependencies:** S-001-004 must be Done; active loan required (E-003)

**Preconditions:**
- An item is currently out on loan (active confirmed borrow)
- Lender is on the management screen

**Steps:**
1. Locate the on-loan item in management
2. Observe the Delete action for that item
3. Attempt to trigger deletion (tap disabled button, or try any alternate path)

**Expected Result:**
The Delete action is visually disabled (greyed out, hidden, or replaced by an explanatory label). If tapped, a message explains: "This item is currently on loan and cannot be deleted until it is returned." No deletion occurs.

**Failure Indicators:**
Delete button is active and the item can be deleted while on loan; no explanation appears; item is deleted and the active loan enters an undefined state; the app crashes.

---

### TC-001-006-005: Empty state — no listed items — shows prompt to list first item

**Type:** Negative
**Priority:** P2
**AC Covered:** None (Negative Scenario — empty state)
**Dependencies:** None

**Preconditions:**
- Lender has a verified account but has not listed any items (or all items have been deleted)

**Steps:**
1. As Lender, navigate to the item management screen

**Expected Result:**
An empty state is shown with a prompt or CTA encouraging the Lender to list their first item (e.g., "You haven't listed anything yet — add your first item"). No error is shown. The screen does not crash or show a blank page.

**Failure Indicators:**
Blank screen with no message; error displayed; the CTA is missing; the screen shows a loading spinner indefinitely.

---

### TC-001-006-006: 50+ items — list is scrollable with search/filter

**Type:** Edge Case
**Priority:** P2
**AC Covered:** None (Edge Case — large catalog)
**Dependencies:** S-001-004 must be Done; 50+ published items required (staging seed)

**Preconditions:**
- Lender account in staging has at least 50 published items (use a seeded test account)

**Steps:**
1. Navigate to item management screen
2. Scroll through the full list
3. Use the search or filter functionality within the management view to locate a specific item
4. Locate the item successfully

**Expected Result:**
All 50+ items are accessible via scrolling. The view does not crash or significantly lag. Search or filter within the management view allows the Lender to find a specific item by name or status.

**Failure Indicators:**
The screen crashes or freezes with 50+ items; items are missing from the list; search/filter is absent; the Lender cannot locate a specific item efficiently.

---

### TC-001-006-007: Items display correct "times lent" count

**Type:** Happy Path
**Priority:** P3
**AC Covered:** None (FR coverage — times lent field)
**Dependencies:** S-001-004 must be Done; completed loans required (E-003)

**Preconditions:**
- An item has been lent and returned at least twice (completed loans exist in staging)

**Steps:**
1. Navigate to the management screen
2. Locate the item with completed loans
3. Read the "times lent" value

**Expected Result:**
The "times lent" count accurately reflects the number of completed lending transactions for that item (e.g., 2 if lent and returned twice).

**Failure Indicators:**
Count shows 0 for items with completed loans; count is negative; count includes in-progress loans; count is not displayed at all.

---

## Out of Scope

- Deleting items currently out on loan — explicitly excluded per Do Not Do; verified in TC-001-006-004
- Bulk actions (mark multiple items unavailable) — Future Scope
- Item lending statistics (avg duration, revenue) — Future Scope
- Availability toggling from the management screen — covered in T-001-005

## Automation Notes

- **Data setup:** Requires a Lender account with items in multiple states (available, unavailable, on loan); a Borrower account in the same neighborhood; a seeded account with 50+ items for TC-001-006-006
- **Selector strategy:** Management list, each item row (thumbnail, name, status, score, times-lent), Edit button, Delete button, and the disabled Delete state should all have `data-testid` attributes; confirmation dialog confirm/cancel buttons need selectors
- **Flakiness risks:** TC-001-006-002 edit propagation timing — verify Borrower view with a polling approach (check every 5s up to 60s) rather than a fixed sleep; TC-001-006-006 large-list performance is environment-dependent
- **Suggested framework:** Appium/Detox for management view E2E; unit tests for delete confirmation guard and on-loan block logic
- **Automation priority:** TC-001-006-001, TC-001-006-002, TC-001-006-003, TC-001-006-004 — P1, highest ROI; TC-001-006-004 requires E-003

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-03-04 | 1.0 | — | Created |
