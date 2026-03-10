# Test Plan: Neighbor Onboarding

**ID:** T-001-001
**Story:** S-001-001
**Epic:** E-001
**Project:** focker
**Created:** 2026-03-04
**Updated:** 2026-03-04
**Version:** 1.0

---

## Scope

A new user can create an account via phone number verification, provide a display name and profile photo, enter a home address to set their neighborhood, and land on the home screen showing nearby items. Covers the complete onboarding path including SMS verification, address geocoding, and neighborhood radius configuration.

## Prerequisites

- Test device with a valid SIM card capable of receiving SMS
- Staging environment with SMS provider connected
- Geocoder service available
- Test phone numbers not previously registered (use staging-reserved numbers)

## AC Coverage Map

| AC | Test Cases | Coverage |
|----|-----------|----------|
| AC-001 (signup + phone verification → verified account + neighborhood prompt) | TC-001-001-001 | ✓ |
| AC-002 (address confirmed → neighborhood set + home screen with nearby items) | TC-001-001-002 | ✓ |
| AC-003 (phone already registered → told to log in) | TC-001-001-003 | ✓ |

---

## Test Cases

> Test case IDs: `TC-{epicNum}-{storyNum}-{caseNum}` — globally unique and traceable to source story.

### TC-001-001-001: New user completes phone verification and reaches neighborhood setup

**Type:** E2E
**Priority:** P1
**AC Covered:** AC-001
**Dependencies:** None

**Preconditions:**
- Phone number has no existing account in staging
- SMS service is reachable

**Steps:**
1. Open the app on a fresh install (no existing session)
2. Tap "Create account"
3. Enter a valid, unregistered phone number
4. Tap "Send code"
5. Receive SMS and enter the 6-digit code
6. Enter a display name (e.g., "Test User")
7. Upload or take a profile photo
8. Tap "Continue"

**Expected Result:**
Account is created and verified. User is prompted to set their neighborhood — the onboarding flow advances to the address entry screen. No home feed is shown yet.

**Failure Indicators:**
Verification code is not accepted; user lands on home feed before neighborhood is set; display name or photo is not saved; error is shown with no actionable message.

---

### TC-001-001-002: User enters home address and lands on home screen with nearby items

**Type:** E2E
**Priority:** P1
**AC Covered:** AC-002
**Dependencies:** None

**Preconditions:**
- User has completed phone verification (TC-001-001-001)
- Geocoder service is available
- At least one listed item exists within 0.5 miles of the test address

**Steps:**
1. On the neighborhood setup screen, enter a valid street address (e.g., a known address in the staging seed area)
2. Tap "Confirm address"
3. Observe that neighborhood is set and radius defaults to 0.5 miles
4. Tap "Done" / "Go to home"

**Expected Result:**
Neighborhood is set to the area derived from the address. User lands on the Home Feed screen displaying items listed within the 0.5-mile radius. Address is not displayed anywhere publicly.

**Failure Indicators:**
User is stuck on address screen with no confirmation; neighborhood is not set; home feed shows items from outside the neighborhood; the exact address is visible on any public screen.

---

### TC-001-001-003: Phone number already registered — user directed to log in

**Type:** Negative
**Priority:** P1
**AC Covered:** AC-003
**Dependencies:** None

**Preconditions:**
- A verified account already exists for the test phone number in staging

**Steps:**
1. Open the app on a fresh install
2. Tap "Create account"
3. Enter the phone number of the already-registered account
4. Tap "Send code"

**Expected Result:**
An inline error appears on the phone number entry screen: something like "This number is already registered — log in instead." No SMS is sent. No new account is created.

**Failure Indicators:**
SMS code is sent; a duplicate account is created; no error is shown; user is allowed to proceed through onboarding with the existing number.

---

### TC-001-001-004: SMS code not received — resend and lockout behavior

**Type:** Negative
**Priority:** P1
**AC Covered:** None (FR coverage — SMS retry policy)
**Dependencies:** None

**Preconditions:**
- Unregistered phone number
- Test environment allows simulating delayed SMS delivery

**Steps:**
1. Initiate account creation with a valid unregistered number
2. Do not enter any SMS code — wait 30 seconds
3. Observe that a "Resend code" option becomes available
4. Tap "Resend code" and verify a new code arrives
5. Enter an incorrect code → repeat until 3 failed attempts total

**Expected Result:**
Resend option appears after 30 seconds. After 3 incorrect attempts, the user is locked out with a message to try again later. No further codes are sent automatically.

**Failure Indicators:**
Resend appears before 30 seconds; resend never appears; lockout doesn't trigger after 3 attempts; user can continue attempting codes after lockout.

---

### TC-001-001-005: Profile photo and display name are both required to complete onboarding

**Type:** Negative
**Priority:** P1
**AC Covered:** None (FR coverage — required fields)
**Dependencies:** None

**Preconditions:**
- Phone number verified (post-AC-001 state)

**Steps:**
1. After phone verification, attempt to proceed with display name field empty
2. Observe validation
3. Enter a display name, then attempt to proceed without uploading a profile photo
4. Observe validation

**Expected Result:**
The "Continue" button is disabled or validation fires when display name is empty. Similarly, proceeding without a profile photo is blocked. Both fields must be filled before advancing.

**Failure Indicators:**
User can advance with either field empty; no validation message appears; a blank name or no photo is accepted.

---

### TC-001-001-006: Neighborhood radius adjustment during onboarding

**Type:** Happy Path
**Priority:** P2
**AC Covered:** None (FR coverage — radius 0.25–2 miles)
**Dependencies:** None

**Preconditions:**
- User is on the neighborhood setup screen after address entry
- Address has been confirmed by geocoder

**Steps:**
1. Observe default radius is 0.5 miles
2. Adjust the radius slider/input to 0.25 miles
3. Observe that the map or preview updates
4. Adjust to 2 miles
5. Observe that the map or preview updates
6. Attempt to set a value outside the allowed range (e.g., 0.1 miles or 3 miles)
7. Complete setup and land on home feed

**Expected Result:**
Default is 0.5 miles. Slider accepts values from 0.25 to 2.0 miles only. Values outside range are clamped or blocked. Home feed reflects the chosen radius.

**Failure Indicators:**
Default is not 0.5 miles; values outside 0.25–2.0 are accepted; home feed ignores the chosen radius.

---

### TC-001-001-007: Address not recognized by geocoder

**Type:** Negative
**Priority:** P2
**AC Covered:** None (Negative Scenario — unrecognized address)
**Dependencies:** None

**Preconditions:**
- User is on address entry screen
- Geocoder is available but the entered address is not in its database

**Steps:**
1. Enter a clearly invalid or fictional address (e.g., "1 Fake Street, Nowhere City, ZZ 99999")
2. Tap "Confirm address"

**Expected Result:**
An error message appears indicating the address was not recognized. User is given the option to adjust the address or enter a different one. The onboarding flow does not advance.

**Failure Indicators:**
App silently accepts the invalid address; neighborhood is set to a wrong location; the flow advances with no error; no adjustment option is offered.

---

### TC-001-001-008: Address on the boundary between two neighborhoods

**Type:** Edge Case
**Priority:** P2
**AC Covered:** None (Edge Case — boundary address)
**Dependencies:** None

**Preconditions:**
- A test address known to sit on a neighborhood boundary exists in staging data
- Geocoder is available

**Steps:**
1. Enter the boundary address during neighborhood setup
2. Confirm the address
3. Observe which neighborhood is assigned

**Expected Result:**
User is assigned to the nearest neighborhood center. A message or UI affordance allows them to manually adjust if the assignment is incorrect.

**Failure Indicators:**
No neighborhood is assigned; both neighborhoods are assigned simultaneously; no adjustment option is presented; an error crashes the flow.

---

### TC-001-001-009: User updates address after initial setup — existing listings flagged

**Type:** Edge Case
**Priority:** P3
**AC Covered:** None (Edge Case — address change)
**Dependencies:** S-001-004 must be Done (requires a published listing to verify flag behavior)

**Preconditions:**
- User has a verified account with at least one published listing
- User is changing their home address to a different neighborhood

**Steps:**
1. Navigate to account/profile settings
2. Update home address to an address in a different neighborhood
3. Confirm the new address
4. Navigate to item management

**Expected Result:**
Neighborhood resets to the new address. Existing listings remain intact but are flagged for review (e.g., a banner or indicator on each listing noting "Neighborhood changed — review this listing").

**Failure Indicators:**
Existing listings are deleted; neighborhood does not update; listings are not flagged in any way; app crashes during address update.

---

## Out of Scope

- Social login (Google, Apple) — explicitly excluded per Do Not Do
- Multi-neighborhood support — Future Scope
- ID verification beyond phone number — Future Scope
- Invite-only neighborhood launch mode — Future Scope
- Displaying the user's exact address — this is a Do Not Do; verify it is NOT shown but testing it is a security concern, not a functional test in this plan

## Automation Notes

- **Data setup:** Requires staging-reserved phone numbers not previously registered; a geocoder with a known boundary-address test case
- **Selector strategy:** Phone number input, SMS code entry, and address field should have `data-testid` or accessibility labels for reliable targeting
- **Flakiness risks:** TC-001-001-001 and TC-001-001-004 depend on SMS delivery timing — mock the SMS provider in automation; use a fixed OTP in staging mode
- **Suggested framework:** Appium or Detox for mobile E2E; mock geocoder and SMS in unit-level tests for address validation and retry logic
- **Automation priority:** TC-001-001-001, TC-001-001-002, TC-001-001-003 — these are P1 and cover the core onboarding path

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-03-04 | 1.0 | — | Created |
