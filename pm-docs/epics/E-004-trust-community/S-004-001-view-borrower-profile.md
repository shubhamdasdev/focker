# Story: View Borrower Profile Before Approving

**ID:** S-004-001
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

As a **Lender**, I want to **see a borrower's profile before approving their request**, so that **I have enough context about who they are to feel comfortable saying yes**.

## Goal

A borrower profile visible during request review that gives the lender enough trust signals to make a confident approval decision.

## Why / Rationale

The approval decision is the central trust moment in the product. A lender who knows nothing about a borrower will hesitate or decline out of caution. Showing the borrower's name, photo, neighborhood, and any completed loan history — even just one prior return — meaningfully increases confidence. The goal is simple recognition: "I know this person" or "this person has used the app responsibly before."

## Functional Requirements

- Borrower profile is accessible from the request detail screen (linked from borrower name/photo)
- Profile displays: first name, profile photo (or initials avatar), neighborhood, member since date, number of completed borrows, and average rating (if any ratings exist)
- If borrower has no ratings yet, show "No ratings yet — first-time borrower" rather than hiding the section
- Profile does not display the borrower's last name, email, phone, or address
- Ratings shown are item-level ratings left by other lenders — not a single composite score in V1

## Prerequisites

- S-003-002 — Lender must be reviewing an incoming borrow request

## Acceptance Criteria

- [ ] Given I am reviewing a borrow request, when I tap the borrower's name or photo, then I see their profile with neighborhood, completed borrow count, and ratings
- [ ] Given the borrower has completed prior borrows with ratings, when I view their profile, then I see those ratings displayed
- [ ] Given the borrower is new and has no ratings, when I view their profile, then I see "No ratings yet — first-time borrower" instead of an empty ratings section

## Negative Scenarios

- Borrower's profile photo fails to load → show initials avatar as fallback
- Profile data temporarily unavailable → show skeleton state with retry rather than blank screen

## Edge Cases

- Borrower has completed many borrows but has mixed ratings → show all ratings, not just positive; no filtering
- Lender views the same borrower profile multiple times for different requests → no special behavior; profile is always current state

## Dependencies

- S-003-002

## Future Scope

- Mutual connections: "2 lenders you know have lent to this borrower"
- Detailed rating history with item names and dates
- Verification badges (e.g., phone verified, address verified)

## Do Not Do

- Do not show the borrower's last name, email, phone number, or full address — first name, profile photo, neighborhood, and app history only
- Do not prevent approval if the borrower has no ratings — new users need their first opportunity

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
