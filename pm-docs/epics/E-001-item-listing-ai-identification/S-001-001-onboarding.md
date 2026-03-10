# Story: Neighbor Onboarding

**ID:** S-001-001
**Epic:** E-001
**Project:** focker
**Status:** Backlog
**Stage:** Ready
**Priority:** P1
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.0

---

## Story

As a **Lender or Borrower**, I want to **create an account and set my neighborhood**, so that **I can start listing items or browsing what's available nearby**.

## Goal

Get set up on the platform with a verified identity and a geographic context so that the app knows what neighborhood inventory to show and who is lending or borrowing.

## Why / Rationale

Every other epic depends on a user having an account and a neighborhood set. Without identity, there is no trust context. Without a neighborhood, there is no relevant inventory. This story is the entry point to everything else.

## Functional Requirements

- Account creation via phone number verification (SMS code) only — no social login
- User must provide a display name and a profile photo — both are required to complete onboarding
- Neighborhood defined by home address — address is used to determine neighborhood boundary but is never displayed publicly
- Neighborhood radius defaults to 0.5 miles; user can adjust between 0.25 and 2 miles
- Each account is tied to one neighborhood at a time

## Prerequisites

- None — this is the first action a new user takes

## Acceptance Criteria

- [ ] Given I am a new user, when I complete signup with phone verification, then I have a verified account and am prompted to set my neighborhood
- [ ] Given I enter my address, when confirmed, then my neighborhood is set and I land on the home screen showing items nearby
- [ ] Given my phone number is already registered, when I attempt signup, then I am told to log in instead

## Negative Scenarios

- Phone number already registered → prompt to log in, not create a new account
- SMS code not received → resend option after 30 seconds, max 3 attempts before lockout
- Address not recognized by geocoder → prompt to adjust or enter manually

## Edge Cases

- Address is on the boundary between two neighborhoods → assign to nearest neighborhood center and allow manual adjustment
- User moves and updates address → neighborhood resets, existing listings remain but are flagged for review

## Dependencies

- None

## Future Scope

- Multi-neighborhood support (user belongs to more than one neighborhood)
- Invite-only neighborhood launch mode
- ID verification beyond phone number for higher-trust markets

## Do Not Do

- Do not display the user's exact address anywhere in the app — neighborhood name or general area only
- Do not allow account creation without identity verification — anonymous accounts undermine the trust model
- Do not offer social login (Google, Apple, etc.) — phone number is the sole auth method in V1

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
| 2026-02-28 | — | — | Restricted auth to phone number only; removed social login |
| 2026-02-28 | — | — | Profile photo made required (was optional) |
| 2026-02-28 | — | — | Marked Ready — R-001 Foundation release |
