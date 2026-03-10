# User Flow: Checkout & Return

**ID:** UF-005
**Project:** focker
**Epic:** E-003
**Persona:** Lender
**Status:** Draft
**Stage:** Draft
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.0

---

## Overview

Lender photographs the item at handoff (checkout) and again on return (check-in), documenting condition at both moments and closing the loan.

## Entry Point

Borrow start date arrives — lender receives "Complete Checkout" prompt.

## Stories Covered

- S-003-003 — Photo Checkout
- S-003-004 — Photo Return / Check-In

## Flow

```mermaid
flowchart TD
    Start([Entry: Borrow start date arrives]) --> A["Screen: Complete Checkout Prompt"]
    A -->|"Tap Complete Checkout"| B["Screen: Checkout Photo Capture"]
    B -->|"No photo taken — attempt to confirm"| B
    B -->|"1–3 photos taken, tap Confirm"| C["Screen: Checkout Confirmation"]
    C --> Active([Item is Out on Loan])

    Active2([Entry: Borrow end date arrives]) --> D["Screen: Complete Return Prompt"]
    D -->|"Tap Complete Return"| E["Screen: Return Photo Capture"]
    E -->|"No photo taken — attempt to confirm"| E
    E -->|"1–3 photos taken"| F["Screen: Condition Assessment"]
    F -->|"Returned in Good Condition"| G["Screen: Return Confirmation"]
    F -->|"Issue — Item Damaged or Missing"| H["Screen: Damage Report"]
    G --> Exit1([Exit: Loan closed — enter UF-008 Rating flow])
    H --> Exit2([Exit: Loan flagged — item stays Unavailable])
```

## Screens

### Screen: Complete Checkout Prompt

- **Purpose:** Remind the lender to document the item before handing it off
- **Key content:** Item name and photo, borrower name, borrow dates, "Take checkout photos before handoff" instruction, Complete Checkout CTA
- **Primary action:** Tap Complete Checkout
- **Transitions:**
  - `Tap Complete Checkout` → Screen: Checkout Photo Capture
- **Stories:** S-003-003

### Screen: Checkout Photo Capture

- **Purpose:** Capture 1–3 timestamped photos of the item before handoff
- **Key content:** Camera viewfinder, photo counter (e.g. "1/3"), thumbnails of captured photos, Confirm CTA (disabled until at least 1 photo taken)
- **Primary action:** Take photos and confirm
- **Transitions:**
  - `Confirm (≥1 photo)` → Screen: Checkout Confirmation
  - `Confirm (0 photos)` → inline block: "Please take at least one photo"
- **Stories:** S-003-003

### Screen: Checkout Confirmation

- **Purpose:** Confirm the checkout is recorded and the item is now out on loan
- **Key content:** Success message, checkout photo thumbnails with timestamp, borrower name, expected return date
- **Primary action:** Done
- **Transitions:**
  - `Done` → Item status: Out on Loan
- **Stories:** S-003-003

### Screen: Complete Return Prompt

- **Purpose:** Remind the lender to document the item on return
- **Key content:** Item name, borrower name, return date, "Take return photos before completing check-in" instruction, Complete Return CTA
- **Primary action:** Tap Complete Return
- **Transitions:**
  - `Tap Complete Return` → Screen: Return Photo Capture
- **Stories:** S-003-004

### Screen: Return Photo Capture

- **Purpose:** Capture 1–3 timestamped photos of the item on return for condition comparison
- **Key content:** Camera viewfinder, photo counter, checkout photo thumbnail for reference, Confirm CTA (disabled until ≥1 photo)
- **Primary action:** Take photos and confirm
- **Transitions:**
  - `Confirm (≥1 photo)` → Screen: Condition Assessment
  - `Confirm (0 photos)` → inline block
- **Stories:** S-003-004

### Screen: Condition Assessment

- **Purpose:** Lender declares whether the item came back in acceptable condition
- **Key content:** Return photos side-by-side with checkout photos, "Returned in Good Condition" CTA, "Issue — Item Damaged or Missing" CTA
- **Primary action:** Select condition outcome
- **Transitions:**
  - `Good Condition` → Screen: Return Confirmation
  - `Issue` → Screen: Damage Report
- **Stories:** S-003-004

### Screen: Return Confirmation

- **Purpose:** Confirm the loan is closed and prompt both parties to rate each other
- **Key content:** Success message, item returned, loan summary (dates, duration), "Rate [borrower name]" prompt
- **Primary action:** Rate borrower (or skip)
- **Transitions:**
  - `Rate` → Exit: Enter UF-008 Rating flow
  - `Skip` → Exit: Loan closed, no rating
- **Stories:** S-003-004

### Screen: Damage Report

- **Purpose:** Initiate a structured issue report when the item is returned damaged or with missing parts
- **Key content:** Return photos, damage description text field, Submit Report CTA
- **Primary action:** Submit damage report
- **Transitions:**
  - `Submit` → Exit: Loan flagged, item stays Unavailable pending resolution
- **Stories:** S-003-004

---

## Exit Points

- **Success:** Loan closed in good condition — item returns to Available status, rating flow begins (UF-008)
- **Abandon / Error:** Damage reported — loan flagged, item stays Unavailable; checkout not completed within 24 hours — flagged for manual review

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
