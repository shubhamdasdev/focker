# Story: Rate Borrower After Return

**ID:** S-004-002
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

As a **Lender**, I want to **rate the borrower after they return my item**, so that **the community has a record of how this borrower treats loaned items, and I feel closure on the transaction**.

## Goal

A simple post-return rating that takes 10 seconds and builds a trust reputation for borrowers over time.

## Why / Rationale

Ratings are the core trust mechanism that enables strangers to lend to each other. A lender who had a good experience wants to signal that to future lenders. A lender who had a bad experience wants to warn others. Without ratings, the only trust signal is the absence of one — which helps no one.

## Functional Requirements

- Rating prompt is shown to the lender immediately after check-in is completed (loan closed successfully)
- Rating is 1–5 stars with an optional short text comment (max 150 characters)
- Rating is attributed to the borrower and visible on their profile to other lenders
- Lender can skip rating — it is not required to close the loan
- Rating can only be submitted once per loan — no edits after submission
- If a damage issue was flagged at check-in, rating prompt is deferred until the issue is resolved

## Prerequisites

- S-003-004 — Check-in must be completed (loan must be closed)

## Acceptance Criteria

- [ ] Given I complete check-in and close a loan successfully, when the confirmation screen appears, then I am prompted to rate the borrower with 1–5 stars and an optional comment
- [ ] Given I submit a rating, when confirmed, then it appears on the borrower's profile visible to other lenders
- [ ] Given I choose to skip the rating, when I dismiss the prompt, then the loan is still closed and no rating is recorded

## Negative Scenarios

- Lender submits the rating and loses connectivity before it saves → retry automatically; do not prompt again if retry succeeds
- Loan was flagged for damage → do not show rating prompt; defer until damage issue is resolved

## Edge Cases

- Lender rates a borrower 1 star with no comment → rating is published as-is; no minimum comment required for negative ratings
- Same borrower has borrowed from this lender multiple times → each loan generates a separate rating; all ratings are visible on borrower profile

## Dependencies

- S-003-004, S-004-001

## Future Scope

- Lender can respond to their own review of a borrower (private follow-up, not public)
- Aggregate rating system (e.g., 4.7/5 from 23 loans) as borrower trust score
- Flag/report a rating as inappropriate

## Do Not Do

- Do not require the lender to leave a rating before the loan is considered closed — loan closure and rating are independent
- Do not allow ratings to be edited after submission — creates gaming risk

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
