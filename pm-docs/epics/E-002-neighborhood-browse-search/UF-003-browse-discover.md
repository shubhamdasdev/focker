# User Flow: Browse & Discover

**ID:** UF-003
**Project:** focker
**Epic:** E-002
**Persona:** Borrower
**Status:** Draft
**Stage:** Draft
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.0

---

## Overview

Borrower discovers available items in their neighborhood by browsing the home feed, filtering by category, or searching by keyword — ending at an item detail screen ready to request.

## Entry Point

Borrower opens the app and lands on the Home Feed.

## Stories Covered

- S-002-001 — Browse Neighborhood Items
- S-002-002 — Search for Specific Item
- S-002-003 — Filter by Category
- S-002-004 — View Item Details and Lender Profile

## Flow

```mermaid
flowchart TD
    Start([Entry: Borrower opens app]) --> A["Screen: Home Feed"]
    A -->|"Tap search bar and submit query"| B["Screen: Search Results"]
    A -->|"Tap category chip"| C["Screen: Filtered Feed"]
    A -->|"Tap item card"| D["Screen: Item Detail"]
    B -->|"Tap item"| D
    B -->|"No results — refine query"| B
    C -->|"Tap item"| D
    C -->|"Tap active chip to deselect"| A
    D -->|"Item available — tap Request to Borrow"| Exit1([Exit: Enter Request flow — UF-004])
    D -->|"Item unavailable"| Exit2([Exit: Browser reads detail, navigates back])
    D -->|"Tap back"| A
```

## Screens

### Screen: Home Feed

- **Purpose:** Passive discovery — show available nearby items sorted by proximity
- **Key content:** Item card grid (thumbnail, name, lender first name, distance, borrowability badge if ≥7), category chips, search bar, pull-to-refresh
- **Primary action:** Tap an item card
- **Transitions:**
  - `Tap item card` → Screen: Item Detail
  - `Tap search bar + submit` → Screen: Search Results
  - `Tap category chip` → Screen: Filtered Feed
- **Stories:** S-002-001

### Screen: Search Results

- **Purpose:** Intent-driven discovery — show items matching a keyword query
- **Key content:** Query input (pre-filled), result cards (same format as Home Feed), "No results" empty state with suggestions, recent searches on focus
- **Primary action:** Tap a result item
- **Transitions:**
  - `Tap item` → Screen: Item Detail
  - `Refine query` → Screen: Search Results (updated)
  - `Back` → Screen: Home Feed
- **Stories:** S-002-002

### Screen: Filtered Feed

- **Purpose:** Category-scoped browse — show only items in the selected category
- **Key content:** Active category chip highlighted, item cards filtered to that category, "No items in [Category]" empty state if none available
- **Primary action:** Tap an item card
- **Transitions:**
  - `Tap item` → Screen: Item Detail
  - `Tap active chip to deselect` → Screen: Home Feed
- **Stories:** S-002-003

### Screen: Item Detail

- **Purpose:** Give the borrower everything they need to decide whether to request — item info and lender context
- **Key content:** Swipeable photo gallery, item name, description, category, condition, borrowability score with factor breakdown, lender card (first name, photo, neighborhood, completed loans, member since), Request to Borrow CTA (disabled + "Currently Unavailable" if not available)
- **Primary action:** Tap Request to Borrow
- **Transitions:**
  - `Tap Request to Borrow` (available) → Exit: Enter Request flow
  - `Tap back` → Screen: Home Feed / Search Results / Filtered Feed
- **Stories:** S-002-004

---

## Exit Points

- **Success:** Borrower taps Request to Borrow from Item Detail — enters UF-004 Request & Approval flow
- **Abandon / Error:** Borrower navigates back from Item Detail; item deleted between browse and detail view shows "No longer available" with back navigation

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
