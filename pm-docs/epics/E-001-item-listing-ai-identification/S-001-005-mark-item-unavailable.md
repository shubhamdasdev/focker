# Story: Mark Item Unavailable

**ID:** S-001-005
**Epic:** E-001
**Project:** focker
**Status:** Backlog
**Stage:** Ready
**Priority:** P2
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.0

---

## Story

As a **Lender**, I want to **temporarily mark an item as unavailable**, so that **borrowers can't request it while I'm using it or it's unavailable for another reason — without me having to delete the listing**.

## Goal

Pause lending on an item without losing the listing or its history.

## Why / Rationale

Lenders will frequently need their own items back — a weekend project, seasonal use, maintenance. If the only option is delete, they lose the listing and have to re-create it. Unavailable status lets them pause and resume easily, keeping the catalog intact.

## Functional Requirements

- Item status toggles between "Available" and "Unavailable" from the item management screen
- Unavailable items do not appear in browse or search results for borrowers
- Unavailable items remain visible to the lender in their management view with a clear status indicator
- Toggle takes effect immediately (within 5 seconds)
- No expiry — lender controls availability manually

## Prerequisites

- S-001-004 — Item must be published

## Acceptance Criteria

- [ ] Given I have a published item, when I mark it unavailable, then it disappears from browse and search within 5 seconds
- [ ] Given an item is marked unavailable, when I mark it available again, then it reappears in browse and search within 5 seconds
- [ ] Given an item is unavailable, when I view my item management screen, then it is clearly labeled "Unavailable"

## Negative Scenarios

- Item has a pending borrow request when lender marks it unavailable → notify the requesting borrower that the item is no longer available and cancel the request

## Edge Cases

- Item is currently out on loan when lender tries to mark unavailable → prevent toggle with explanation that item must be returned first

## Dependencies

- S-001-004

## Future Scope

- Scheduled availability (set available from / to dates)
- Recurring unavailability (e.g., unavailable every weekend)

## Do Not Do

- Do not auto-expire unavailability after any time period — lender controls this manually
- Do not hide unavailable items from the lender's own view — they need to see and manage them

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
| 2026-02-28 | — | — | Marked Ready — R-001 Foundation release |
