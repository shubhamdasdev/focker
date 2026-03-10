# Story: Request to Borrow

**ID:** S-003-001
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

As a **Borrower**, I want to **send a request to borrow an item**, so that **the lender knows I want it and we can arrange the handoff**.

## Goal

A lightweight borrow request that gives the lender enough context to say yes or no quickly.

## Why / Rationale

The request is the moment the transaction begins. If it's too formal or requires too much information upfront, borrowers won't send it. If it's too sparse, lenders won't know what to do with it. The goal is a quick, low-friction message that tells the lender who wants it and approximately when.

## Functional Requirements

- Borrower can send a borrow request from the item detail screen
- Request form captures: intended use dates (start date, optional end date), and an optional message to the lender (max 200 characters)
- Dates are required; end date defaults to same day as start date if not changed
- Request cannot be sent for a date in the past
- Lender receives a push notification when a request is received
- Borrower sees request status (Pending, Approved, Declined) in their active borrows screen
- Only one pending request per item per borrower at a time

## Prerequisites

- S-002-004 — Borrower must have viewed item details and tapped "Request to Borrow"

## Acceptance Criteria

- [ ] Given I tap "Request to Borrow" on an available item, when I submit dates and optional message, then the request is sent and I see "Request Sent" confirmation
- [ ] Given I submit a request, when confirmed, then the lender receives a push notification with my name, the item name, and the requested dates
- [ ] Given I already have a pending request for an item, when I view the item detail, then "Request to Borrow" is replaced with "Request Pending"

## Negative Scenarios

- Borrower selects a start date in the past → show inline validation "Start date must be today or later"
- Request send fails (network error) → show error with retry option; do not duplicate the request
- Item becomes unavailable between viewing detail and submitting request → show "This item is no longer available" and cancel the request flow

## Edge Cases

- Borrower requests an item that is already out on loan for those exact dates → in V1, allow the request (lender can decline); overlapping loan detection is future scope
- Borrower has no active payment method → not applicable in V1 (lending is free)

## Dependencies

- S-002-004

## Future Scope

- Suggested borrow durations based on item type
- Borrower reputation score shown to lender on request notification
- Date conflict detection (lender sees if another loan overlaps)

## Do Not Do

- Do not require borrowers to provide a detailed justification — keep the message optional and low-friction
- Do not auto-approve requests — lender must explicitly approve

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
