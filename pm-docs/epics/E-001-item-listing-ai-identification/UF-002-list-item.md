# User Flow: List an Item

**ID:** UF-002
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

Lender photographs an item, receives an AI-generated draft listing with a borrowability score, reviews and edits it, then publishes it to the neighborhood browse feed.

## Entry Point

Lender taps "+ Add Item" from the Home Feed or Item Management screen.

## Stories Covered

- S-001-002 — Photo Item Identification
- S-001-003 — Borrowability Score
- S-001-004 — Review, Edit, and Publish Listing

## Flow

```mermaid
flowchart TD
    Start([Entry: Lender taps + Add Item]) --> A["Screen: Camera Capture"]
    A -->|"Photo too blurry or dark"| A
    A -->|"Photo submitted"| B{AI confidence?}
    B -->|"High — item identified"| C["Screen: AI Identification Result"]
    B -->|"Low — uncertain"| D["Screen: Low Confidence Prompt"]
    D -->|"Retake photo"| A
    D -->|"Enter manually"| C
    B -->|"AI service unavailable"| D
    C -->|"Proceed to score"| E["Screen: Borrowability Score"]
    E -->|"Continue to review"| F["Screen: Review & Edit Listing"]
    F -->|"Exit without publishing"| Exit1([Exit: Saved as Draft])
    F -->|"Tap Publish"| G["Screen: Publish Confirmation"]
    G --> Exit2([Exit: Success — item live in browse within 60 seconds])
```

## Screens

### Screen: Camera Capture

- **Purpose:** Capture the item photo that drives AI identification
- **Key content:** Camera viewfinder, capture button, retake option, lighting guidance if needed
- **Primary action:** Take photo
- **Transitions:**
  - `Photo submitted` → AI confidence check
  - `Too blurry / dark` → inline retake prompt
- **Stories:** S-001-002

### Screen: AI Identification Result

- **Purpose:** Show the AI-generated name, description, category, and condition for lender confirmation
- **Key content:** Item name, 2–4 sentence description, category badge, condition suggestion (Good / Fair / Well-worn), all fields editable, Continue CTA
- **Primary action:** Review and proceed (or edit inline)
- **Transitions:**
  - `Proceed` → Screen: Borrowability Score
- **Stories:** S-001-002

### Screen: Low Confidence Prompt

- **Purpose:** Surface when AI cannot confidently identify the item — offer retake or manual entry
- **Key content:** Message "We're not sure about this one", Retake Photo CTA, Enter Manually CTA
- **Primary action:** Retake photo
- **Transitions:**
  - `Retake` → Screen: Camera Capture
  - `Enter manually` → Screen: AI Identification Result (fields blank, lender fills in)
- **Stories:** S-001-002

### Screen: Borrowability Score

- **Purpose:** Show the item's borrowability score and the four contributing factors so the lender understands its lending value
- **Key content:** Score (1–10), "Great for lending" badge if ≥7, factor breakdown (durability, infrequency of use, replacement cost, portability) each with a one-line explanation, Continue CTA
- **Primary action:** Continue to review
- **Transitions:**
  - `Continue` → Screen: Review & Edit Listing
- **Stories:** S-001-003

### Screen: Review & Edit Listing

- **Purpose:** Give the lender full editorial control over the listing before publishing
- **Key content:** All editable fields (name, description, category, condition), photo gallery (add/remove, min 1 max 5), availability toggle (Available now / Not yet), Publish CTA, Save Draft option
- **Primary action:** Tap Publish
- **Transitions:**
  - `Publish` → Screen: Publish Confirmation
  - `Exit / back` → Exit: Saved as Draft
- **Stories:** S-001-004

### Screen: Publish Confirmation

- **Purpose:** Confirm the item is live and set the lender's expectation on timing
- **Key content:** Success message, item thumbnail, "Visible in browse within 60 seconds" note, View Item and Done CTAs
- **Primary action:** Done
- **Transitions:**
  - `Done` → Exit: Success
- **Stories:** S-001-004

---

## Exit Points

- **Success:** Item published and visible in neighborhood browse within 60 seconds
- **Abandon / Error:** Draft saved if lender exits before publishing — resumable from Item Management screen; network failure on publish retains draft with retry option

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
