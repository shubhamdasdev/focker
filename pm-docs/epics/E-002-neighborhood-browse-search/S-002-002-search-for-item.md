# Story: Search for Specific Item

**ID:** S-002-002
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

As a **Borrower**, I want to **search for a specific item by keyword**, so that **I can quickly find what I need without browsing through everything available**.

## Goal

A fast, forgiving keyword search that returns relevant available items from the borrower's neighborhood.

## Why / Rationale

When a borrower has a specific need ("I need a ladder"), they shouldn't have to scroll a feed. Search lets them express intent directly and get results immediately. A poor search experience causes borrowers to give up and go buy or rent instead.

## Functional Requirements

- Search bar is prominently accessible from the browse home screen
- Search queries against item name, description, and category
- Results show only available items in the borrower's neighborhood
- Results sorted by relevance first, then proximity
- Search is triggered on submit (not character-by-character) to avoid premature results
- Search history is stored locally for quick re-access (last 5 searches)
- Minimum query length: 2 characters

## Prerequisites

- S-002-001 — Browse feed must be functional (search is an extension of discovery)

## Acceptance Criteria

- [ ] Given I type "ladder" in the search bar and submit, when results load, then I see only available items matching "ladder" in my neighborhood
- [ ] Given my search returns no results, when displayed, then I see "No items found for '[query]' nearby" with a suggestion to broaden the search or browse by category
- [ ] Given I tap the search bar, when the keyboard opens, then my last 5 searches are shown as quick shortcuts

## Negative Scenarios

- Query is 1 character → show "Enter at least 2 characters to search" inline
- All matching items are unavailable → return empty state ("No available items match '[query]'")
- Search service temporarily unavailable → show error with option to retry, do not crash

## Edge Cases

- Borrower searches with a typo (e.g., "laddar") → fuzzy match or suggest "Did you mean 'ladder'?"
- Item name is in a different language than the search term → match on category and description if possible

## Dependencies

- S-002-001

## Future Scope

- Voice search input
- AI-powered semantic search ("something to clean my deck")
- Search results across all neighborhoods (not just borrower's own)

## Do Not Do

- Do not show unavailable items in search results — same rule as browse
- Do not auto-search on every keystroke — only on explicit submit to avoid noise

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
