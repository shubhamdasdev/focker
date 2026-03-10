# User Flow: Onboarding

**ID:** UF-001
**Project:** focker
**Epic:** E-001
**Persona:** Lender or Borrower
**Status:** Draft
**Stage:** Draft
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.0

---

## Overview

Covers two related paths sharing the Welcome screen as entry point:

1. **Sign Up** — new user creates a verified account, sets display name and photo, and anchors to a neighborhood
2. **Log In** — returning user re-authenticates via phone number; if the session is still valid the app skips straight to Home Feed

## Entry Point

App launch (any user); Welcome screen for users without an active session.

## Stories Covered

- S-001-001 — Onboarding — Create Account & Set Neighborhood
- S-001-007 — Log In (Returning User)

## Flow

```mermaid
flowchart TD
    Start([Entry: App launch — session valid]) --> Exit0([Exit: Home Feed — session restored])

    Start2([Entry: App launch — no session]) --> A["Screen: Welcome"]
    A -->|"Tap Sign Up"| B["Screen: Phone Number Entry"]
    A -->|"Tap Log In"| B

    B -->|"Sign Up: new number"| C["Screen: SMS Verification"]
    B -->|"Log In: registered number"| C
    B -->|"Sign Up: number already registered"| Exit1([Exit: Prompt to Log In instead])
    B -->|"Log In: number not found"| Exit4([Exit: Prompt to Sign Up instead])

    C -->|"Incorrect code"| Retry{Attempts < 3?}
    Retry -->|"Yes — retry"| C
    Retry -->|"No — locked out"| Exit2([Exit: Lockout — try again later])
    C -->|"Correct code — new account"| D["Screen: Display Name & Photo"]
    C -->|"Correct code — existing account"| F["Screen: Home Feed"]

    D -->|"Name and photo submitted"| E["Screen: Neighborhood Setup"]
    E -->|"Address not recognised"| E
    E -->|"Address confirmed"| F
    F --> Exit3([Exit: Success])
```

## Screens

### Screen: Welcome

- **Purpose:** Orient the user and give them a path into sign-up or log-in
- **Key content:** App name, one-line value proposition, Sign Up and Log In CTAs
- **Primary action:** Tap Sign Up or Log In
- **Transitions:**
  - `Tap Sign Up` → Screen: Phone Number Entry
  - `Tap Log In` → Screen: Phone Number Entry
- **Stories:** S-001-001, S-001-007

### Screen: Phone Number Entry

- **Purpose:** Capture the user's phone number — used for both account creation and re-authentication
- **Key content:** Phone number input field, country code selector, Submit CTA; screen context (Sign Up vs Log In) adjusts inline error messaging
- **Primary action:** Submit phone number
- **Transitions:**
  - `Submit (Sign Up, new number)` → Screen: SMS Verification
  - `Submit (Log In, registered number)` → Screen: SMS Verification
  - `Submit (Sign Up, number already registered)` → Exit: Prompt to Log In instead
  - `Submit (Log In, number not found)` → Exit: Prompt to Sign Up instead
- **Stories:** S-001-001, S-001-007

### Screen: SMS Verification

- **Purpose:** Verify ownership of the phone number via one-time SMS code
- **Key content:** 6-digit code input, "Resend code" link (visible after 30 seconds), attempt count
- **Primary action:** Enter code
- **Transitions:**
  - `Correct code — new account` → Screen: Display Name & Photo
  - `Correct code — existing account` → Screen: Home Feed
  - `Incorrect / expired` → retry inline (up to 3 attempts), then Exit: Lockout
- **Stories:** S-001-001, S-001-007

### Screen: Display Name & Photo

- **Purpose:** Collect the user's display identity — both fields are required
- **Key content:** Display name text field, profile photo upload/camera prompt, Continue CTA
- **Primary action:** Submit name and photo
- **Transitions:**
  - `Submit` → Screen: Neighborhood Setup
- **Stories:** S-001-001

### Screen: Neighborhood Setup

- **Purpose:** Anchor the user to a geographic neighborhood so the app can show relevant inventory
- **Key content:** Address input, map preview showing neighborhood radius, adjustable radius slider (0.25–2 mi), Confirm CTA
- **Primary action:** Confirm address
- **Transitions:**
  - `Address not recognised` → inline error, re-prompt
  - `Confirm` → Screen: Home Feed
- **Stories:** S-001-001

### Screen: Home Feed

- **Purpose:** Land the user in the core browse experience — the destination for both new sign-ups (post-setup) and returning users (post-login)
- **Key content:** Available items grid, neighborhood label, search bar, category chips
- **Primary action:** Browse or search items
- **Transitions:**
  - `Continue browsing` → Exit: Success
- **Stories:** S-001-001, S-001-007

---

## Exit Points

- **Success (Sign Up):** User lands on Home Feed with neighborhood set and account verified
- **Success (Log In — session valid):** App opens directly to Home Feed, no auth prompt
- **Success (Log In — session expired):** User verifies via SMS and lands on Home Feed
- **Abandon / Error:** Lockout after 3 failed SMS attempts (prompted to retry later); number already registered during Sign Up redirects to Log In; number not found during Log In redirects to Sign Up

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
| 2026-02-28 | — | — | Added Log In path (S-001-007); updated diagram, screen descriptions, and exit points |
