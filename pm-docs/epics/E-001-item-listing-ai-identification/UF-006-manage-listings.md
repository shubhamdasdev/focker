# User Flow: Manage Listings

**ID:** UF-006
**Project:** focker
**Epic:** E-001
**Persona:** Lender
**Status:** Draft
**Stage:** Draft
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.0

---

## Overview

Lender views all their listed items, edits details, toggles availability, or permanently deletes an item.

## Entry Point

Lender navigates to "My Items" from the bottom navigation or profile.

## Stories Covered

- S-001-005 — Mark Item Unavailable
- S-001-006 — Manage Listed Items

## Flow

```mermaid
flowchart TD
    Start([Entry: Lender taps My Items]) --> A["Screen: Item Management List"]
    A -->|"Tap Edit on an item"| B["Screen: Edit Item"]
    A -->|"Tap Toggle on an available item"| C{Item out on loan?}
    A -->|"Tap Delete on an item"| D{Item out on loan?}
    A -->|"Tap Resume on a draft"| E["Screen: Review & Edit Listing"]
    B -->|"Save changes"| A
    C -->|"No — toggle to Unavailable"| A
    C -->|"Yes — blocked"| A
    D -->|"No"| F["Screen: Delete Confirmation"]
    D -->|"Yes — blocked with explanation"| A
    F -->|"Confirm delete"| A
    F -->|"Cancel"| A
    E -->|"Publish or save draft"| A
```

## Screens

### Screen: Item Management List

- **Purpose:** Give the lender a single view of their full item inventory with status and quick actions
- **Key content:** List of all items (available, unavailable, out on loan, draft); each row shows thumbnail, name, status badge, borrowability score, times lent; Edit / Toggle / Delete actions per item
- **Primary action:** Tap Edit, Toggle, or Delete on an item
- **Transitions:**
  - `Tap Edit` → Screen: Edit Item
  - `Tap Toggle` (item not on loan) → inline toggle, returns to list
  - `Tap Toggle` (item on loan) → blocked inline with explanation
  - `Tap Delete` (item not on loan) → Screen: Delete Confirmation
  - `Tap Delete` (item on loan) → blocked inline with explanation
  - `Tap Resume` (draft item) → Screen: Review & Edit Listing
- **Stories:** S-001-006

### Screen: Edit Item

- **Purpose:** Let the lender update any field of a published listing
- **Key content:** All editable fields (name, description, category, condition), photo gallery (add/remove, min 1 max 5), Save CTA
- **Primary action:** Save changes
- **Transitions:**
  - `Save` → Screen: Item Management List (updated)
- **Stories:** S-001-006

### Screen: Review & Edit Listing

- **Purpose:** Resume and publish a previously saved draft
- **Key content:** All listing fields pre-filled from draft, Publish CTA, Save Draft option
- **Primary action:** Publish
- **Transitions:**
  - `Publish` → Screen: Item Management List (item now active)
  - `Save Draft` → Screen: Item Management List (still draft)
- **Stories:** S-001-004, S-001-006

### Screen: Delete Confirmation

- **Purpose:** Prevent accidental permanent deletion with an explicit confirmation step
- **Key content:** Item name and thumbnail, "This action cannot be undone" warning, Confirm Delete CTA, Cancel CTA
- **Primary action:** Confirm Delete
- **Transitions:**
  - `Confirm` → Screen: Item Management List (item removed)
  - `Cancel` → Screen: Item Management List (unchanged)
- **Stories:** S-001-006

---

## Exit Points

- **Success:** Lender updates, toggles, or deletes item — Item Management List reflects the change
- **Abandon / Error:** Toggle or delete blocked when item is out on loan — explanation shown inline; lender returns to list without change

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
