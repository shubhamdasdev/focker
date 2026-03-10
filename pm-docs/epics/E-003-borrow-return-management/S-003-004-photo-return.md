# Story: Photo Return / Check-In

**ID:** S-003-004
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

As a **Lender**, I want to **photograph the item when it's returned**, so that **I can document its condition at check-in and close the loan with a shared visual record**.

## Goal

A photo check-in step that closes the loan, creates a condition record, and gives both parties a timestamped comparison to the checkout photos.

## Why / Rationale

Return is the highest-risk moment in the lending transaction. If there's damage, it needs to be documented immediately. The check-in photo, paired with the checkout photo, gives both parties a clear before/after comparison — making damage claims objective rather than he-said/she-said.

## Functional Requirements

- When a borrow's end date arrives, lender receives a "Complete Return" prompt
- Lender takes 1–3 photos of the item on return using the in-app camera
- Return photos are timestamped and stored alongside the checkout photos in the borrow detail view
- After completing photo check-in, lender can mark the return as "Returned in Good Condition" or "Issue — Item Damaged or Missing"
- On "Returned in Good Condition": loan is closed, item status returns to "Available", both parties are prompted to leave a rating
- On "Issue": loan is flagged, item temporarily stays "Unavailable" pending lender follow-up; a structured issue report is created
- Borrower receives a notification when check-in is completed and loan is closed

## Prerequisites

- S-003-003 — Checkout must have been completed

## Acceptance Criteria

- [ ] Given a borrow is active and the end date has arrived, when I photograph the returned item and tap "Returned in Good Condition", then the loan closes and both parties are prompted to rate each other
- [ ] Given I tap "Issue — Item Damaged", when I confirm, then the loan is flagged, the item stays unavailable, and a damage report is initiated
- [ ] Given check-in is complete, when the borrower views the borrow detail, then they can see both checkout and return photos with timestamps

## Negative Scenarios

- Lender tries to complete check-in without a photo → block with "Please take at least one photo to complete return"
- Borrower hasn't returned the item by the end date → lender receives overdue notification; loan remains open; borrower is reminded

## Edge Cases

- Item is returned early → lender can complete check-in before the end date; loan closes at actual return time
- Lender claims damage on an item that was already marked "Well-worn" at checkout → damage flag still created, but checkout condition is visible for context in any dispute resolution

## Dependencies

- S-003-003

## Future Scope

- AI comparison between checkout and return photos to auto-detect damage
- Borrower-initiated return (borrower marks item as returned, lender confirms)
- Dispute resolution workflow between lender and borrower

## Do Not Do

- Do not auto-close a loan without a check-in photo — condition documentation is mandatory to protect both parties
- In this story, do not allow the borrower to unilaterally close a return — the lender must always take an explicit check-in action. A borrower-initiated return with lender confirmation is deferred to Future Scope.

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
| 2026-03-01 | — | — | Softened absolute Do Not Do language to V1 scope; referenced Future Scope |
