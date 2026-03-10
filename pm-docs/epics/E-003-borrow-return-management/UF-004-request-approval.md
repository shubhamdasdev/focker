# User Flow: Request & Approval

**ID:** UF-004
**Project:** focker
**Epic:** E-003, E-004
**Persona:** Borrower (initiates), Lender (approves)
**Status:** Draft
**Stage:** Draft
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.0

---

## Overview

Borrower sends a borrow request with dates; lender reviews the request and borrower's profile, then approves or declines. Approval triggers the checkout flow.

## Entry Point

Borrower taps "Request to Borrow" on an item detail screen (end of UF-003).

## Stories Covered

- S-003-001 — Request to Borrow
- S-003-002 — Approve or Decline Borrow Request
- S-004-001 — View Borrower Profile Before Approving

## Flow

```mermaid
flowchart TD
    Start([Entry: Borrower taps Request to Borrow]) --> AuthCheck{Authenticated?}
    AuthCheck -->|"Yes"| A["Screen: Borrow Request Form"]
    AuthCheck -->|"No — guest"| Auth["Overlay: Auth Prompt"]
    Auth -->|"Dismiss"| Exit0([Exit: Return to Item Detail])
    Auth -->|"Authenticated"| A
    A -->|"Past date selected"| A
    A -->|"Submit request"| B["Screen: Request Sent Confirmation"]
    B --> Exit4([Exit: Borrower waits — request pending])

    Start2([Entry: Lender receives push notification]) --> C["Screen: Request Detail"]
    C -->|"Tap borrower name or photo"| D["Screen: Borrower Profile"]
    D -->|"Return to request"| C
    C -->|"Tap Approve"| E["Screen: Approval Confirmation"]
    C -->|"Tap Decline"| F["Screen: Decline Reason"]
    F -->|"Confirm decline"| Exit1([Exit: Borrower notified — declined])
    E --> Exit2([Exit: Borrower notified — approved, enter UF-005 Checkout])

    Wait2([Entry: Request expires after 48 hours]) --> Exit3([Exit: Borrower notified — request not accepted])
```

## Screens

### Screen: Borrow Request Form

- **Purpose:** Let the borrower specify when they need the item and optionally explain why
- **Key content:** Start date picker (required), end date picker (defaults to start date), optional message field (max 200 characters), Submit CTA
- **Primary action:** Submit request
- **Transitions:**
  - `Submit` → Screen: Request Sent Confirmation
  - `Past date selected` → inline validation error
- **Stories:** S-003-001

### Screen: Request Sent Confirmation

- **Purpose:** Confirm the request was sent and set expectation for lender response
- **Key content:** Success message, item name and photo, requested dates, "You'll be notified when the lender responds" note
- **Primary action:** Done / back to browsing
- **Transitions:**
  - `Done` → Borrower waits (passive)
- **Stories:** S-003-001

### Screen: Request Detail

- **Purpose:** Give the lender the context they need to approve or decline
- **Key content:** Item name and photo, borrower first name and profile photo, requested dates, optional borrower message, borrower's completed loan count, Approve CTA, Decline CTA
- **Primary action:** Tap Approve or Decline
- **Transitions:**
  - `Tap borrower name/photo` → Screen: Borrower Profile
  - `Tap Approve` → Screen: Approval Confirmation
  - `Tap Decline` → Screen: Decline Reason
- **Stories:** S-003-002

### Screen: Borrower Profile

- **Purpose:** Give the lender trust context about the borrower before deciding
- **Key content:** Borrower first name, profile photo, neighborhood, member since date, completed borrow count, ratings from other lenders (or "No ratings yet — first-time borrower")
- **Primary action:** Return to request
- **Transitions:**
  - `Back` → Screen: Request Detail
- **Stories:** S-004-001

### Screen: Decline Reason

- **Purpose:** Allow lender to optionally explain the decline to the borrower
- **Key content:** Optional text field (max 100 characters, e.g. "Unavailable those dates"), Confirm Decline CTA
- **Primary action:** Confirm decline
- **Transitions:**
  - `Confirm` → Exit: Borrower notified with reason if provided
- **Stories:** S-003-002

### Screen: Approval Confirmation

- **Purpose:** Confirm the approval and prompt the lender to prepare for handoff
- **Key content:** Success message, item name, borrower name, borrow dates, "Complete checkout on [start date]" reminder
- **Primary action:** Done
- **Transitions:**
  - `Done` → Exit: Borrower notified, enter Checkout flow on start date
- **Stories:** S-003-002

### Overlay: Auth Prompt

- **Purpose:** Gate the request action for guests — surface sign-in without losing the user's place on the item detail screen
- **Key content:** Brief explanation ("Sign in to send a request — it only takes a minute"), phone number entry field, Submit CTA
- **Primary action:** Enter phone number and authenticate
- **Transitions:**
  - `Dismiss` → Exit: Return to Item Detail (no request sent)
  - `Authenticated` → Screen: Borrow Request Form
- **Stories:** S-003-001

---

## Exit Points

- **Success:** Lender approves — borrower notified, item moves to "Pending Pickup", checkout flow begins on start date (UF-005)
- **Abandon / Error:** Lender declines — borrower notified with optional reason; request auto-expires after 48 hours with borrower notification; guest dismisses auth prompt — returned to Item Detail, no request sent

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
| 2026-03-04 | — | — | Added E-004 to Epic field (covers S-004-001 which belongs to E-004) |
| 2026-03-04 | — | — | Added guest auth gate: Overlay: Auth Prompt before Borrow Request Form; fixed Wait passive node to Exit node |
