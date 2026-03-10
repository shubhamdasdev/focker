# Story: View Active Borrows

**ID:** S-003-005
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

As a **Borrower**, I want to **see all my active and past borrows in one place**, so that **I know what I currently have borrowed, when it's due back, and my full lending history**.

## Goal

A borrower-side activity screen showing current borrows (with due dates) and completed borrow history.

## Why / Rationale

Borrowers need a way to track what they have out, when to return it, and where to go in the app to close the loop. Without this, items stay out too long, lenders get frustrated, and the trust layer breaks down. This screen is also how borrowers see pending requests they've sent.

## Functional Requirements

- Activity screen is accessible from the bottom navigation
- Screen is divided into two sections: Active (pending requests + current borrows) and History (completed borrows)
- Active section shows: item name, photo thumbnail, lender name, status (Pending Approval / Out on Loan), borrow dates, and days until due
- Items overdue (past end date, not yet returned) are highlighted with a visual indicator
- History section shows: item name, photo, lender name, borrow dates, and return date
- Tapping any borrow opens the borrow detail view (checkout photos, return photos, status timeline)

## Prerequisites

- S-003-001 — Borrower must have submitted at least one request

## Acceptance Criteria

- [ ] Given I have a pending request, when I open my activity screen, then I see the item with status "Pending Approval" and the requested dates
- [ ] Given I have an active borrow, when I open my activity screen, then I see the item with status "Out on Loan", the due date, and how many days remain
- [ ] Given a borrow is overdue, when displayed in my activity screen, then it is visually highlighted (e.g., red label) to prompt return

## Negative Scenarios

- Borrower has no borrows or requests → show empty state: "You haven't borrowed anything yet — browse items nearby to get started"
- Borrow was cancelled (request declined or expired) → show in history with status "Not Approved" or "Expired", not in active

## Edge Cases

- Borrower has 20+ past borrows → history section is scrollable; most recent shown first
- Borrow is active but checkout was never completed by lender → show status as "Awaiting Handoff" rather than "Out on Loan"

## Dependencies

- S-003-001, S-003-002, S-003-003

## Future Scope

- Reminder notifications as due date approaches (e.g., "Your borrow of [item] is due tomorrow")
- In-app messaging between borrower and lender on a specific borrow
- Export borrow history

## Do Not Do

- Do not mix borrow requests and active borrows into a single undifferentiated list — status must be clearly distinct
- Do not show cancelled or declined requests in the Active section — move to history with appropriate status

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
