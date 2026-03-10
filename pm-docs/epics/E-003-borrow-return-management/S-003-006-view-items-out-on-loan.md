# Story: View Items Out on Loan

**ID:** S-003-006
**Epic:** E-003
**Project:** focker
**Status:** Backlog
**Stage:** Draft
**Priority:** P1
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.0

---

## Story

As a **Lender**, I want to **see which of my items are currently out on loan and which are due back**, so that **I know where my items are and can follow up on overdue returns**.

## Goal

A lender-side lending activity screen that tracks the status of everything they've lent out — current and historical.

## Why / Rationale

As lenders start lending multiple items, they need a clear view of what's out, when it's coming back, and who has it. Without this, lenders lose track of their own inventory and may feel they've lost control — which reduces willingness to lend again.

## Functional Requirements

- Lending activity is accessible from the item management screen or a dedicated activity tab
- Screen shows two sections: Active Loans (items currently out on loan) and Loan History (completed and declined)
- Active loans show: item name, photo, borrower first name, borrow dates, expected return date, and days overdue if applicable
- Overdue loans are visually highlighted and sorted to the top of the active list
- Tapping a loan opens the borrow detail view (checkout photos, timeline, return status)
- Pending requests awaiting approval also appear in the active section with status "Pending" and a prominent approve/decline CTA

## Prerequisites

- S-003-003 — At least one checkout must be completed

## Acceptance Criteria

- [ ] Given I have an item out on loan, when I open my lending activity, then I see the item with the borrower's name, borrow dates, and expected return date
- [ ] Given a loan is overdue, when displayed, then it is highlighted and shown at the top of the active list
- [ ] Given I have a pending borrow request, when I open my lending activity, then I see it with "Pending" status and approve/decline actions

## Negative Scenarios

- Lender has never had a borrow approved → show empty state: "You haven't lent anything yet — your active loans will appear here"
- All loans are returned → active section shows empty state with positive messaging ("All items returned — nothing out on loan")

## Edge Cases

- Lender has 10+ active loans simultaneously → full list is scrollable; overdue items always sorted to top
- Borrower returns item early → actual return date shown vs. planned return date so lender sees both

## Dependencies

- S-003-002, S-003-003, S-003-004

## Future Scope

- Push notification for overdue items (e.g., "Item due back 2 days ago")
- Messaging borrower directly from the loan detail view
- Lending stats summary (total items lent, avg loan duration, total borrow requests)

## Do Not Do

- Do not show pending requests and active loans as the same status — they are distinct states requiring different actions
- Do not require the lender to navigate to each item individually to see loan status — all loans must be visible in one list

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
