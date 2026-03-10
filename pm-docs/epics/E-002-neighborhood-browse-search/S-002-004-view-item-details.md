# Story: View Item Details and Lender Profile

**ID:** S-002-004
**Epic:** E-002
**Project:** focker
**Status:** Backlog
**Stage:** Draft
**Priority:** P1
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.0

---

## Story

As a **Borrower**, I want to **view the full details of a listed item and see who is lending it**, so that **I can decide whether the item meets my need and feel comfortable requesting it from that neighbor**.

## Goal

A detail screen that gives the borrower enough information about both the item and the lender to confidently tap "Request to Borrow."

## Why / Rationale

Browse cards give just enough to spark interest. The detail screen is the moment of decision — if the photos are poor, the description is unclear, or the lender feels like a stranger, the borrower won't request. Getting this screen right directly drives conversion from browse to request.

## Functional Requirements

- Item detail screen shows: all photos (swipeable), item name, description, category, condition, borrowability score with factor breakdown, and lender information
- Lender information shown: first name, profile photo (or initials avatar), neighborhood, number of items listed, number of completed loans, and member since date
- "Request to Borrow" CTA button is prominent and always visible (sticky footer or similar)
- Item availability status clearly shown (Available / Unavailable)
- If item is unavailable, "Request to Borrow" button is disabled with label "Currently Unavailable"

## Prerequisites

- S-002-001 — Borrower must access item from browse or search results

## Acceptance Criteria

- [ ] Given I tap an item card in the browse feed, when the detail screen opens, then I see all photos, the full description, borrowability score, and the lender's name and profile
- [ ] Given the item is available, when I view the detail screen, then "Request to Borrow" is active and tappable
- [ ] Given the item is unavailable, when I view the detail screen, then "Request to Borrow" is disabled with "Currently Unavailable" label

## Negative Scenarios

- Item was deleted between browse and detail view → show "This item is no longer available" with back navigation
- Lender profile photo fails to load → show initials avatar as fallback

## Edge Cases

- Borrower views their own listed item (they are also a lender) → hide "Request to Borrow" button; show "This is your item" note
- Item has no description (edge case from minimal listing) → show "No description provided"

## Dependencies

- S-002-001, S-001-003 (borrowability score displayed here)

## Future Scope

- Q&A between borrower and lender on the item detail screen
- "Save for later" / wishlist functionality
- Availability calendar showing known unavailable dates

## Do Not Do

- Do not show the lender's last name or full address — only first name and neighborhood for privacy
- Do not show lender's phone number or contact info — all communication goes through the app

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
