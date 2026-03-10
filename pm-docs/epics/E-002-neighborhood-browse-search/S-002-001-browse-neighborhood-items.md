# Story: Browse Neighborhood Items

**ID:** S-002-001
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

As a **Borrower**, I want to **browse items available in my neighborhood**, so that **I can discover things I didn't know to search for and find options nearby without knowing in advance what's available**.

## Goal

A browsable home feed of available items sorted by proximity and recency, making discovery feel effortless.

## Why / Rationale

Most borrowers don't know what their neighbors have. A browse experience surfaces serendipitous finds — someone lists a pressure washer and a neighbor who was about to rent one sees it. Browse creates demand from supply, which is critical to getting the flywheel started.

## Functional Requirements

- Home feed shows available items within the borrower's neighborhood (same neighborhood set during onboarding)
- Items displayed as a card grid: photo thumbnail, item name, lender first name, distance (e.g., "0.3 mi"), and borrowability score badge if ≥7
- Default sort: closest items first, then most recently listed
- Only available items are shown — unavailable and out-on-loan items are hidden
- Infinite scroll or pagination for neighborhoods with many items
- Feed refreshes on pull-to-refresh

## Prerequisites

- S-001-001 — Borrower must have a verified account and neighborhood set
- At least one item must be published by a lender in the same neighborhood

## Acceptance Criteria

- [ ] Given I open the app as a Borrower, when the home feed loads, then I see available items from my neighborhood as a card grid sorted by distance
- [ ] Given no items exist in my neighborhood, when I open the feed, then I see an empty state with a message like "No items listed nearby yet — check back soon"
- [ ] Given an item is marked unavailable or out on loan, when I view the browse feed, then it does not appear

## Negative Scenarios

- Borrower's location/neighborhood is not set → redirect to neighborhood setup before showing feed
- All nearby items are unavailable → show empty state rather than unavailable items

## Edge Cases

- Neighborhood has 100+ items → paginate or scroll; first load shows nearest 20
- Two items at identical distance → sort by most recently listed as tiebreaker

## Dependencies

- S-001-001, S-001-004

## Future Scope

- "New near you" section highlighting recently listed items
- Item recommendations based on past borrow history
- Social layer: see what neighbors have borrowed recently

## Do Not Do

- Do not show unavailable or out-on-loan items in the browse feed — borrowers should only see what they can actually request
- Do not require the borrower to set search criteria before seeing items — browse is intentionally passive discovery

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
