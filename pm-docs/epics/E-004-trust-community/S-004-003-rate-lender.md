# Story: Rate Lender After Borrow

**ID:** S-004-003
**Epic:** E-004
**Project:** focker
**Status:** Backlog
**Stage:** Draft
**Priority:** P1
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.0

---

## Story

As a **Borrower**, I want to **rate the lender after returning an item**, so that **other borrowers know what the experience was like, and good lenders are recognized**.

## Goal

A simple post-return borrower rating of the lender that creates a public reputation signal visible to other borrowers.

## Why / Rationale

Borrower ratings of lenders serve two purposes: they reward lenders who make the experience great (responsive, accurate descriptions, easy handoff) and they warn borrowers about lenders who don't. Rating the lender also makes the rating system feel reciprocal and fair — both parties are accountable.

## Functional Requirements

- Rating prompt is shown to the borrower when the lender completes check-in and closes the loan
- Rating is 1–5 stars with an optional short text comment (max 150 characters)
- Borrower can rate the lender and optionally add a comment about the item (separate from the lender rating) — or skip either
- Rating is attributed to the lender and visible on their public profile (item detail screen and lender profile)
- Rating can only be submitted once per loan — no edits after submission
- Borrower can skip both ratings — not required
- The rating UI defaults to 5 stars; the borrower can adjust before submitting.

## Prerequisites

- S-003-004 — Lender must have completed check-in and closed the loan

## Acceptance Criteria

- [ ] Given the lender closes my loan, when I receive a notification, then I am prompted to rate the lender with 1–5 stars and an optional comment
- [ ] Given I submit a rating, when confirmed, then it appears on the lender's profile visible to other borrowers
- [ ] Given I skip the rating, when I dismiss the prompt, then no rating is recorded and the loan is already closed

## Negative Scenarios

- Borrower receives rating prompt but loan was actually flagged for damage → still show rating prompt; the rating is about the lender experience, separate from the damage issue
- Rating submission fails → retry automatically; do not show the prompt again if retry succeeds

## Edge Cases

- Borrower rates the lender 5 stars but adds a comment saying the item was worse than described → no validation on comment vs. star score; take it at face value
- Borrower has multiple loans closing on the same day → each prompts a separate rating flow

## Dependencies

- S-003-004, S-004-001

## Future Scope

- Lender can respond to a borrower's review (public reply visible on profile)
- Aggregate lender rating shown on browse cards (e.g., "⭐ 4.8")
- Borrowers can see the lender's average rating before requesting

## Do Not Do

- Do not require the borrower to rate the lender to access other app features — ratings must be voluntary
- Do not allow ratings to be edited after submission

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
| 2026-02-28 | — | — | Default rating set to 5 stars |
| 2026-03-01 | — | — | Rewrote malformed functional requirement to proper sentence |
