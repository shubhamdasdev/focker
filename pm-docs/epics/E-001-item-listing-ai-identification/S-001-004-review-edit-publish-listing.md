# Story: Review, Edit, and Publish Listing

**ID:** S-001-004
**Epic:** E-001
**Project:** focker
**Status:** Backlog
**Stage:** Ready
**Priority:** P1
**Created:** 2026-02-28
**Updated:** 2026-03-04
**Version:** 1.1

---

## Story

As a **Lender**, I want to **review and edit the AI-generated listing before publishing**, so that **the description accurately represents my item before borrowers can see it**.

## Goal

Give the lender a final review step with full editorial control before the item goes live.

## Why / Rationale

AI identification will sometimes be slightly off — wrong model, imprecise description, wrong category. Letting the lender review and fix before publishing ensures listing quality and prevents borrowers from requesting something different from what's actually being offered.

## Functional Requirements

- All AI-generated fields are editable: name, description, category, condition
- Lender can add or remove photos (minimum 1, maximum 5)
- Lender sets initial availability: "Available now" or "Not available yet"
- Draft is auto-saved if lender exits mid-edit — resumable from item management screen
- Listing only goes live after explicit "Publish" tap — no auto-publish
- Published listings appear in neighborhood browse within 60 seconds

## Prerequisites

- S-001-002 — Item must have been photo-identified
- S-001-003 — Borrowability score must be generated

## Acceptance Criteria

- [ ] Given the AI has generated a draft listing, when I open the review screen, then I can edit name, description, category, and condition before publishing
- [ ] Given I edit the description, when I save, then the updated text is what borrowers see — not the original AI version
- [ ] Given I tap "Publish", when confirmed, then the item appears in neighborhood browse within 60 seconds
- [ ] Given I exit before publishing, when I return to item management, then my draft is saved and I can resume

## Negative Scenarios

- Lender clears the description and leaves it blank → prevent publish with "Description required" validation
- Network fails during publish → show error, retain draft, allow retry

## Edge Cases

- Lender publishes an item already out on loan (edge case from re-listing) → prevent with a clear warning

## Dependencies

- S-001-002, S-001-003

## Future Scope

- Suggested description improvements ("Your description is short — would you like us to expand it?")
- Listing templates for common item types

## Do Not Do

- Do not auto-publish after any action — lender intent must be explicit
- Do not require a minimum description length beyond "not empty" — keep the barrier to listing low

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
| 2026-02-28 | — | — | Marked Ready — R-001 Foundation release |
| 2026-03-04 | 1.1 | — | Pre-flight: Updated date field edited outside agent — Stage reverted to Draft |
| 2026-03-04 | — | — | Marked Ready — R-001 Foundation release |
