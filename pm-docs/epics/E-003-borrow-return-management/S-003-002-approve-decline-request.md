# Story: Approve or Decline Borrow Request

**ID:** S-003-002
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

As a **Lender**, I want to **review and approve or decline a borrow request**, so that **I stay in control of who borrows my items and when**.

## Goal

A fast, one-tap decision flow for lenders that gives them the borrower context they need to say yes or no.

## Why / Rationale

Approval is the primary moment of trust. If the lender feels they don't know enough about the borrower, they'll decline or ignore. If the decision flow is buried or unclear, lenders will miss requests and borrowers will be left waiting. A clean, push-driven approval flow with the right borrower info keeps requests moving.

## Functional Requirements

- Lender receives a push notification for each incoming borrow request
- Request detail screen shows: item name and photo, borrower first name and profile photo, requested dates, optional message, and borrower's completed loan count
- Lender can tap Approve or Decline
- On Approve: borrower is notified, item status changes to "Pending Pickup" for the approved dates
- On Decline: lender may optionally add a short decline reason (e.g., "Unavailable those dates", "Item needs repair") — max 100 characters
- Borrower is notified of both approval and decline outcomes
- Lender has 48 hours to respond; if no response, request auto-expires and borrower is notified

## Prerequisites

- S-003-001 — A borrow request must have been submitted

## Acceptance Criteria

- [ ] Given I receive a borrow request, when I tap Approve, then the borrower receives a notification and the item moves to "Pending Pickup" state
- [ ] Given I tap Decline, when I optionally add a reason and confirm, then the borrower receives a notification with the reason if provided
- [ ] Given a request has been pending for 48 hours with no response, when it expires, then the borrower is notified that the request was not accepted

## Negative Scenarios

- Lender taps Approve but connectivity drops → show error, retain request as Pending, allow retry
- Lender tries to approve a request after already approving another request for the same overlapping dates → warn about potential conflict; allow override in V1

## Edge Cases

- Lender has multiple pending requests for the same item → show all requests in a list on the item detail; lender can approve one and decline others
- Borrower cancels request before lender responds → request disappears from lender's queue with a "Request withdrawn" note

## Dependencies

- S-003-001

## Future Scope

- Suggest alternate dates when declining due to scheduling conflict
- Batch approval UI for lenders with many pending requests
- Auto-approve trusted borrowers (repeat borrowers with high ratings)

## Do Not Do

- Do not auto-approve requests in this story — lender consent must always be an explicit tap. Trusted borrower fast-track is deferred to Future Scope.
- Do not expose the borrower's full name, address, or phone number to the lender — first name, profile photo, and stats only

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
| 2026-03-01 | — | — | Softened absolute Do Not Do language to V1 scope; referenced Future Scope |
