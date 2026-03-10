# Story: Filter by Category

**ID:** S-002-003
**Epic:** E-002
**Project:** focker
**Status:** Backlog
**Stage:** Draft
**Priority:** P2
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.0

---

## Story

As a **Borrower**, I want to **filter browse results by category**, so that **I can narrow down what I'm looking at when I know the type of item I need but not the exact name**.

## Goal

Category chips or a filter sheet that scopes the browse feed to a single item type.

## Why / Rationale

A borrower who needs "something for the garden" may not know to search for "tiller" or "cultivator." Categories provide a middle ground between browse-everything and keyword search — guided discovery for borrowers with a general need.

## Functional Requirements

- Categories displayed as horizontally scrollable chips above the browse feed (e.g., Tools, Garden, Kitchen, Sports & Outdoors, Event & Party, Home Improvement, Electronics)
- Tapping a category chip filters the feed to items in that category only
- Active category chip is visually highlighted
- Tapping an active chip again deselects it and returns to unfiltered browse
- Filter state is maintained during the session; clears on app restart
- "All" chip at the start resets to unfiltered view

## Prerequisites

- S-002-001 — Browse feed must be functional

## Acceptance Criteria

- [ ] Given I tap the "Tools" category chip, when the feed updates, then I see only available Tools items from my neighborhood
- [ ] Given I tap an active category chip, when deselected, then the feed returns to showing all available items
- [ ] Given I filter to a category with no available items, when displayed, then I see "No [Category] items available nearby" empty state

## Negative Scenarios

- All items in a category are unavailable → show empty state rather than unavailable items
- Category has only 1 item → show it normally (no minimum threshold)

## Edge Cases

- Item spans two categories (e.g., generator categorized as Home Improvement) → it appears only when its primary category is selected
- New category added in future → chips list is driven by category list in system, dynamically rendered

## Dependencies

- S-002-001, S-002-002

## Future Scope

- Multi-select category filter (show Tools AND Garden at once)
- Sub-categories (e.g., Power Tools within Tools)
- Price/condition/distance filters in addition to category

## Do Not Do

- Do not hard-code the category list in UI — drive it from the same category list used by the AI identification and listing flow
- Do not show a category chip with a count badge (e.g., "Tools (12)") in V1 — adds complexity without clear value

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
