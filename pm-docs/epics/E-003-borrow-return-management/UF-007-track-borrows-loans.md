# User Flow: Track Borrows & Loans

**ID:** UF-007
**Project:** focker
**Epic:** E-003
**Persona:** Borrower (active borrows), Lender (lending activity)
**Status:** Draft
**Stage:** Draft
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.0

---

## Overview

Borrower monitors their pending requests and active borrows; Lender tracks items out on loan and pending requests awaiting approval — both from a dedicated activity screen.

## Entry Point

Borrower or Lender taps the Activity tab in the bottom navigation.

## Stories Covered

- S-003-005 — View Active Borrows
- S-003-006 — View Items Out on Loan

## Flow

```mermaid
flowchart TD
    Start([Entry: Borrower taps Activity tab]) --> BorrAuth{Authenticated?}
    BorrAuth -->|"Yes"| A["Screen: Active Borrows"]
    BorrAuth -->|"No — guest"| AuthB["Overlay: Auth Prompt"]
    AuthB -->|"Dismiss"| Exit0([Exit: Return to previous screen])
    AuthB -->|"Authenticated"| A
    A -->|"Tap a borrow row"| B["Screen: Borrow Detail"]
    B -->|"Navigate back"| A
    A --> Exit1([Exit: Borrower monitors status])

    Start2([Entry: Lender taps Lending Activity tab]) --> LendAuth{Authenticated?}
    LendAuth -->|"Yes"| C["Screen: Lending Activity"]
    LendAuth -->|"No — guest"| AuthL["Overlay: Auth Prompt"]
    AuthL -->|"Dismiss"| Exit4([Exit: Return to previous screen])
    AuthL -->|"Authenticated"| C
    C -->|"Tap a loan row"| D["Screen: Loan Detail"]
    C -->|"Tap Approve or Decline on pending request"| Exit2([Exit: Enter UF-004 Approval flow])
    D -->|"Navigate back"| C
    C --> Exit3([Exit: Lender monitors loans])
```

## Screens

### Screen: Active Borrows

- **Purpose:** Let the borrower see all pending requests and active borrows at a glance
- **Key content:** Two sections — Active (pending + out on loan) and History (completed); each row shows thumbnail, item name, lender name, status badge, dates, days until due; overdue items highlighted in red
- **Primary action:** Tap a borrow row
- **Transitions:**
  - `Tap row` → Screen: Borrow Detail
- **Stories:** S-003-005

### Screen: Borrow Detail

- **Purpose:** Show the full record of a specific borrow — photos, timeline, status
- **Key content:** Item name and photo, lender name, borrow dates, current status, checkout photos with timestamp, return photos with timestamp (if returned), status timeline
- **Primary action:** Navigate back
- **Transitions:**
  - `Back` → Screen: Active Borrows
- **Stories:** S-003-005

### Screen: Lending Activity

- **Purpose:** Let the lender see all pending requests and active loans at a glance
- **Key content:** Two sections — Active (pending requests + out on loan) and History; each row shows thumbnail, item name, borrower name, dates, days overdue if applicable; overdue rows highlighted and sorted to top; pending rows show Approve / Decline CTAs
- **Primary action:** Tap a loan row or act on a pending request
- **Transitions:**
  - `Tap row` → Screen: Loan Detail
  - `Approve / Decline` → Exit: Enter UF-004 Approval flow
- **Stories:** S-003-006

### Screen: Loan Detail

- **Purpose:** Show the full record of a specific loan — photos, timeline, borrower
- **Key content:** Item name and photo, borrower name, borrow dates, expected return, checkout photos with timestamp, return photos with timestamp (if returned), status timeline
- **Primary action:** Navigate back
- **Transitions:**
  - `Back` → Screen: Lending Activity
- **Stories:** S-003-006

### Overlay: Auth Prompt

- **Purpose:** Gate the Activity tab for guests — surface sign-in without hiding the tab or redirecting to a login screen
- **Key content:** Brief explanation ("Sign in to track your borrows and loans — it only takes a minute"), phone number entry field, Submit CTA
- **Primary action:** Enter phone number and authenticate
- **Transitions:**
  - `Dismiss` → Exit: Return to previous screen
  - `Authenticated` → Screen: Active Borrows (borrower path) or Screen: Lending Activity (lender path)
- **Stories:** S-003-005, S-003-006

---

## Exit Points

- **Success:** User reviews their activity and navigates back to other screens
- **Abandon / Error:** No borrows/loans → empty state shown with contextual prompt (browse items / list an item); guest dismisses auth prompt — returned to previous screen

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
| 2026-03-04 | — | — | Added guest auth gate: Overlay: Auth Prompt on Activity tab for both borrower and lender paths |
