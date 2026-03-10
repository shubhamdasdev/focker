# Story: Photo Checkout

**ID:** S-003-003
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

As a **Lender**, I want to **take a photo of the item at handoff**, so that **the item's condition is documented at checkout and there's no dispute about how it left my hands**.

## Goal

A lightweight photo checkout step that creates a timestamped visual record of the item's condition at the moment of pickup.

## Why / Rationale

Condition disputes are the primary trust failure in item lending. Without a photo record, "you damaged it" vs. "it was already like that" has no resolution. A checkout photo — taken by the lender at handoff — creates shared evidence that protects both parties.

## Functional Requirements

- After approving a request, lender sees a "Complete Checkout" prompt when the borrow start date arrives
- Lender takes 1–3 photos of the item using the in-app camera before handing off
- Photos are timestamped with date and time of capture (system timestamp, not manually entered)
- Checkout is confirmed with a tap — item status changes from "Pending Pickup" to "Out on Loan"
- Borrower receives notification: "Your borrow has started — [item name] is now with you"
- Checkout photos are stored and visible to both parties in the borrow detail view
- Checkout must be completed within 24 hours of the borrow start date; otherwise the request is flagged for manual review

## Prerequisites

- S-003-002 — Request must have been approved

## Acceptance Criteria

- [ ] Given a request is approved and the start date has arrived, when I take at least one checkout photo and tap "Complete Checkout", then the item status changes to "Out on Loan" and the borrower is notified
- [ ] Given checkout is completed, when the borrower opens the borrow detail, then they can see the checkout photos and timestamp
- [ ] Given 24 hours pass after the borrow start date without checkout, when the system checks, then the borrow is flagged and both parties are notified to complete handoff or cancel

## Negative Scenarios

- Lender tries to complete checkout without taking a photo → block with "Please take at least one photo before completing checkout"
- Photo upload fails (network error) → retain captured photos locally, retry upload; do not block checkout completion once upload succeeds

## Edge Cases

- Lender forgets to do checkout on start date but hands off item anyway → allow retroactive checkout up to 24 hours after start; after that, flag for review
- Item is in multiple pieces (e.g., a tent with poles and stakes) → lender takes photos covering all components; no system enforcement of "all parts" in V1

## Dependencies

- S-003-002

## Future Scope

- AI-powered condition assessment from checkout photos to auto-flag damage on return
- Shared checklist for complex multi-part items (tent, tool kit)

## Do Not Do

- Do not allow the timestamp on checkout photos to be manually edited — must use system time for integrity
- Do not require the borrower to be present or confirm checkout — lender initiates, borrower is notified

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
