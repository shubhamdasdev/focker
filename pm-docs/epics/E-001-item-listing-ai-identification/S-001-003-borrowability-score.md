# Story: Borrowability Score

**ID:** S-001-003
**Epic:** E-001
**Project:** focker
**Status:** Backlog
**Stage:** Ready
**Priority:** P1
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.1

---

## Story

As a **Lender**, I want to **see a borrowability score for my item**, so that **I understand why it's worth sharing and feel confident listing it**.

## Goal

Give the lender a quick, clear signal that their item is a good candidate for lending — and explain why — so they feel validated in listing it.

## Why / Rationale

Lenders may not think of their garage items as lendable. A borrowability score reframes how they see what they own and provides a nudge to list. It also helps surface which items to prioritize listing if a user has many candidates.

## Functional Requirements

- Score displayed as a value from 1–10
- Score is calculated from four factors: durability, infrequency of use, replacement cost, and portability — each shown individually with a one-line explanation
- Score is generated automatically from the identified item category and description; lender cannot manually set it
- Items scoring 7 or above display a "Great for lending" badge
- Score is visible on the lender's item management view and on the listing detail viewed by borrowers

## Prerequisites

- S-001-002 — Item must have been identified via photo

## Acceptance Criteria

- [ ] Given an item has been identified, when the draft listing is shown, then a borrowability score from 1–10 is displayed with the four contributing factors and their individual ratings
- [ ] Given an item scores 7 or above, when displayed, then a "Great for lending" badge appears alongside the score
- [ ] Given an item scores below 4, when displayed, then a note explains why it may be hard to lend (e.g., "Fragile or high-wear items are harder to lend") without blocking the lender from listing

## Negative Scenarios

- Item category is unrecognized → show a neutral score of 5 with a note that scoring is estimated
- Scoring service is unavailable → display listing without score, note "Score unavailable"

## Edge Cases

- Item is very expensive but fragile (e.g., a crystal vase) → low portability and durability should pull score down despite high replacement cost

## Dependencies

- S-001-002

## Future Scope

- Scoring refinement based on actual lending outcomes (items with high return damage rates score lower over time)
- Lender-provided context to improve score (e.g., "I have a case for it")

## Do Not Do

- Do not prevent listing of low-scoring items — the score is informational, not a gate
- Do not allow lenders to manually override the score — it must reflect objective factors to remain trustworthy

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
| 2026-02-28 | — | — | Marked Ready — R-001 Foundation release |
| 2026-03-04 | 1.1 | — | Dependencies field corrected to standard compound ID format (S-001-002) |
