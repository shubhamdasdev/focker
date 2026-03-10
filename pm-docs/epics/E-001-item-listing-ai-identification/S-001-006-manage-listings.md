# Story: Manage Listed Items

**ID:** S-001-006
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

As a **Lender**, I want to **see and manage all my listed items in one place**, so that **I can keep my inventory current and know the status of everything I've listed**.

## Goal

A single view of the lender's full item inventory with status and quick actions.

## Why / Rationale

As lenders add more items, they need a way to maintain their catalog — update descriptions, toggle availability, remove items no longer available. Without a management view, the listing experience becomes a one-way door.

## Functional Requirements

- Displays all items the lender has listed, regardless of status (available, unavailable, out on loan)
- Each item shows: photo thumbnail, name, status, borrowability score, and number of times lent
- Actions available per item: Edit, Toggle availability, Delete
- Deleting an item is permanent and requires confirmation
- Items currently out on loan cannot be deleted until returned

## Prerequisites

- S-001-004 — At least one item must be published

## Acceptance Criteria

- [ ] Given I have listed items, when I open my item management screen, then I see all items with their current status and a thumbnail
- [ ] Given I tap Edit on an item, when the edit screen opens, then I can update name, description, photos, category, and condition
- [ ] Given I tap Delete and confirm, when deleted, then the item is permanently removed and no longer visible to borrowers
- [ ] Given an item is out on loan, when I view it in management, then Delete is disabled with an explanation

## Negative Scenarios

- Lender has no listed items → show empty state with prompt to list their first item

## Edge Cases

- Lender has 50+ items → list is scrollable with search/filter within the management view

## Dependencies

- S-001-004, S-001-005

## Future Scope

- Bulk actions (mark multiple items unavailable at once)
- Item lending statistics (how often lent, avg loan duration)

## Do Not Do

- Do not allow deletion of items currently out on loan — creates ambiguity about active transactions

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
| 2026-02-28 | — | — | Marked Ready — R-001 Foundation release |
