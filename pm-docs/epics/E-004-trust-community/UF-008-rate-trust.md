# User Flow: Rate & Trust

**ID:** UF-008
**Project:** focker
**Epic:** E-004
**Persona:** Lender (rates borrower), Borrower (rates lender)
**Status:** Draft
**Stage:** Draft
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.0

---

## Overview

After a loan closes successfully, both Lender and Borrower are prompted to leave a rating. Ratings appear on the respective profiles and build trust for future transactions.

## Entry Point

Loan closes successfully — both parties receive a prompt (Lender on Return Confirmation screen, Borrower via notification).

## Stories Covered

- S-004-001 — View Borrower Profile Before Approving
- S-004-002 — Rate Borrower After Return
- S-004-003 — Rate Lender After Borrow

## Flow

```mermaid
flowchart TD
    Start([Entry: Loan closed — lender sees Return Confirmation]) --> A["Screen: Rate Borrower"]
    A -->|"Select stars and optional comment, submit"| B["Screen: Rating Confirmation"]
    A -->|"Tap Skip"| Exit1([Exit: No rating recorded])
    B --> Exit2([Exit: Borrower rating published to profile])

    Start2([Entry: Loan closed — borrower receives notification]) --> SessCheck{Session valid?}
    SessCheck -->|"Yes"| C["Screen: Rate Lender"]
    SessCheck -->|"No — expired"| Auth["Overlay: Auth Prompt"]
    Auth -->|"Dismiss"| Exit6([Exit: Return to Home Feed])
    Auth -->|"Re-authenticated"| C
    C -->|"Select stars and optional comment, submit"| D["Screen: Rating Confirmation"]
    C -->|"Tap Skip"| Exit3([Exit: No rating recorded])
    D --> Exit4([Exit: Lender rating published to profile])

    Start3([Entry: Lender reviewing a borrow request]) --> E["Screen: Borrower Profile"]
    E -->|"Return to request"| Exit5([Exit: Back to UF-004 Request Detail])
```

## Screens

### Screen: Rate Borrower

- **Purpose:** Let the lender rate the borrower's trustworthiness and care with the item
- **Key content:** Borrower name and photo, 1–5 star selector (defaults to 5), optional comment field (max 150 characters), Submit CTA, Skip link
- **Primary action:** Submit rating
- **Transitions:**
  - `Submit` → Screen: Rating Confirmation
  - `Skip` → Exit: No rating recorded
- **Stories:** S-004-002

### Screen: Rate Lender

- **Purpose:** Let the borrower rate the lender's responsiveness and accuracy
- **Key content:** Lender name and photo, 1–5 star selector (defaults to 5), optional comment field (max 150 characters), Submit CTA, Skip link
- **Primary action:** Submit rating
- **Transitions:**
  - `Submit` → Screen: Rating Confirmation
  - `Skip` → Exit: No rating recorded
- **Stories:** S-004-003

### Screen: Rating Confirmation

- **Purpose:** Confirm the rating was submitted and set expectation that it's now visible
- **Key content:** "Thanks for your feedback" message, summary of star rating, note that rating is now visible on the recipient's profile
- **Primary action:** Done
- **Transitions:**
  - `Done` → Exit: Rating published
- **Stories:** S-004-002, S-004-003

### Screen: Borrower Profile

- **Purpose:** Surface borrower trust signals to the lender during request review
- **Key content:** Borrower first name, profile photo (or initials avatar), neighborhood, member since date, completed borrow count, ratings from other lenders (or "No ratings yet — first-time borrower")
- **Primary action:** Return to request
- **Transitions:**
  - `Back` → Exit: Return to UF-004 Request Detail
- **Stories:** S-004-001

### Overlay: Auth Prompt

- **Purpose:** Re-authenticate a borrower whose session expired between loan closure and tapping the rate notification
- **Key content:** Brief explanation ("Sign back in to leave your rating — it only takes a second"), phone number entry field, Submit CTA
- **Primary action:** Enter phone number and re-authenticate
- **Transitions:**
  - `Dismiss` → Exit: Return to Home Feed (rating skipped)
  - `Re-authenticated` → Screen: Rate Lender
- **Stories:** S-004-003

---

## Exit Points

- **Success:** Rating submitted — appears on recipient's profile immediately
- **Abandon / Error:** Either party skips — loan remains closed, no rating recorded; rating submission failure retries automatically without re-prompting; borrower session expired on notification tap — auth prompt shown, dismiss returns to Home Feed

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
| 2026-03-04 | — | — | Added session check + Overlay: Auth Prompt on borrower rating path for expired sessions |
