# Test Plan: Photo Item Identification

**ID:** T-001-002
**Story:** S-001-002
**Epic:** E-001
**Project:** focker
**Created:** 2026-03-04
**Updated:** 2026-03-04
**Version:** 1.0

---

## Scope

A logged-in Lender can photograph an item and receive an AI-generated draft listing (name, description, category, condition) within 5 seconds. Covers the happy path identification, low-confidence and blurry-photo fallbacks, AI service unavailability, multi-photo support, and edge cases around ambiguous items.

## Prerequisites

- Lender has a verified account with neighborhood set (S-001-001 Done)
- AI identification service is available (or mocked) in staging
- Test device has a camera or can upload photos from a library
- A set of test photos prepared: clear item, blurry item, dark item, multi-item scene, ambiguous/unrecognizable item, item spanning two categories

## AC Coverage Map

| AC | Test Cases | Coverage |
|----|-----------|----------|
| AC-001 (clear photo → name, 2–4 sentence desc, category, condition returned) | TC-001-002-001 | ✓ |
| AC-002 (low confidence → "We're not sure" + prompt for second photo or manual) | TC-001-002-002 | ✓ |
| AC-003 (blurry photo → prompt to retake, not return poor result) | TC-001-002-003 | ✓ |
| AC-004 (after identification, all fields editable) | TC-001-002-004 | ✓ |

---

## Test Cases

### TC-001-002-001: Clear photo of identifiable item returns complete draft listing within 5 seconds

**Type:** E2E
**Priority:** P1
**AC Covered:** AC-001
**Dependencies:** S-001-001 must be Done

**Preconditions:**
- Logged in as a Lender
- AI service is available
- Test photo: clear, well-lit image of a power drill against a plain background

**Steps:**
1. Navigate to "List an item" / "Add item"
2. Take or upload the test photo of a power drill
3. Submit the photo for identification
4. Start a timer at submission
5. Wait for the identification result

**Expected Result:**
Within 5 seconds: item name "Power Drill" (or equivalent), a description of 2–4 sentences, category "Tools", and a suggested condition (Good / Fair / Well-worn) are all displayed on the draft listing screen.

**Failure Indicators:**
Result takes longer than 5 seconds; name, description, category, or condition is missing; description has fewer than 2 or more than 4 sentences; category is outside the supported list.

---

### TC-001-002-002: Low-confidence identification — user prompted for second photo or manual entry

**Type:** Negative
**Priority:** P1
**AC Covered:** AC-002
**Dependencies:** None

**Preconditions:**
- Logged in as a Lender
- AI service is available but returns a low-confidence result
- Test photo: an obscure or ambiguous item (e.g., a specialty kitchen gadget)

**Steps:**
1. Navigate to "List an item"
2. Submit the low-confidence test photo
3. Wait for the result

**Expected Result:**
The app shows a message such as "We're not sure about this one" (or equivalent). The user is offered two options: take another photo or identify the item manually. No definitive (wrong) identification is returned as if it were confident.

**Failure Indicators:**
A confident but incorrect identification is returned; no prompt for a second photo or manual entry appears; the flow advances as if identification succeeded.

---

### TC-001-002-003: Blurry photo — user prompted to retake, not given a poor result

**Type:** Negative
**Priority:** P1
**AC Covered:** AC-003
**Dependencies:** None

**Preconditions:**
- Logged in as a Lender
- Test photo: intentionally blurry or out-of-focus image

**Steps:**
1. Navigate to "List an item"
2. Submit the blurry test photo
3. Observe the response

**Expected Result:**
The app detects that the photo is too blurry and prompts the user to retake it — ideally with a tip (e.g., "Hold your phone steady and ensure good lighting"). No draft listing is generated from the blurry image.

**Failure Indicators:**
A draft listing is generated from the blurry photo (even a poor one); no retake prompt appears; the user is silently advanced to the draft screen with empty or incorrect fields.

---

### TC-001-002-004: All AI-generated fields are editable on the draft screen

**Type:** Happy Path
**Priority:** P1
**AC Covered:** AC-004
**Dependencies:** None

**Preconditions:**
- Logged in as a Lender
- A successful identification has been returned (post-TC-001-002-001 state)

**Steps:**
1. After identification, observe the draft listing screen
2. Tap the item name field and edit it
3. Tap the description field and edit it
4. Change the category via a dropdown or selector
5. Change the condition (Good / Fair / Well-worn)

**Expected Result:**
All four fields (name, description, category, condition) are tappable and editable. Changes are reflected immediately in the UI. The user can proceed to publish with the modified values.

**Failure Indicators:**
Any field is read-only or non-tappable; changes are not saved when advancing; the AI-original values are restored after editing.

---

### TC-001-002-005: Identification completes within 5-second SLA

**Type:** E2E
**Priority:** P2
**AC Covered:** AC-001 (performance dimension)
**Dependencies:** None

**Preconditions:**
- AI service is under normal load in staging
- Clear, high-quality test photo of a common item

**Steps:**
1. Submit a clear photo
2. Measure elapsed time from photo submission to result display (use device timer or test instrumentation)
3. Repeat 5 times across different item types (tool, kitchen item, sports item)

**Expected Result:**
All 5 runs complete within 5 seconds. No run exceeds 5 seconds under normal load.

**Failure Indicators:**
Any run exceeds 5 seconds; the timer starts before photo submission; no loading state is shown while waiting.

---

### TC-001-002-006: Lender adds up to 5 photos; first photo used for identification

**Type:** Happy Path
**Priority:** P2
**AC Covered:** None (FR coverage — 5-photo limit)
**Dependencies:** None

**Preconditions:**
- Logged in as a Lender
- 6 distinct test photos prepared

**Steps:**
1. Navigate to "List an item"
2. Add a first photo (used for AI identification)
3. Add a second, third, fourth, fifth photo
4. Attempt to add a sixth photo

**Expected Result:**
Up to 5 photos are accepted. The first photo is used for AI identification. The sixth photo is rejected with a message like "Maximum 5 photos per item."

**Failure Indicators:**
Fewer or more than 5 photos are allowed; a photo other than the first is used for identification; no error appears when attempting to add a 6th photo.

---

### TC-001-002-007: All required categories are available for selection

**Type:** Happy Path
**Priority:** P2
**AC Covered:** None (FR coverage — category list)
**Dependencies:** None

**Preconditions:**
- Logged in as a Lender
- On the draft listing or manual entry screen where category is selectable

**Steps:**
1. Open the category selector
2. Verify each required category is present: Tools, Garden, Kitchen, Sports & Outdoors, Event & Party, Home Improvement, Electronics

**Expected Result:**
All 7 categories are listed. They are selectable. No required category is missing.

**Failure Indicators:**
Any of the 7 required categories is absent; categories are listed but not selectable; extra unlisted categories appear without explanation.

---

### TC-001-002-008: Completely unrecognizable item — fall back to manual entry

**Type:** Negative
**Priority:** P2
**AC Covered:** None (Negative Scenario — unrecognizable item)
**Dependencies:** None

**Preconditions:**
- Test photo: a handmade or highly obscure object with no match in the AI model

**Steps:**
1. Submit the unrecognizable item photo
2. Observe the result

**Expected Result:**
The app falls back to manual entry — the user is presented with a blank listing form with a category prompt. A message explains that the item could not be identified. No incorrect identification is offered.

**Failure Indicators:**
A wrong identification is returned as confident; the flow crashes; no manual entry fallback is offered; the user is stuck with no way to proceed.

---

### TC-001-002-009: AI service unavailable — manual entry offered with explanation

**Type:** Negative
**Priority:** P2
**AC Covered:** None (Negative Scenario — AI service down)
**Dependencies:** None

**Preconditions:**
- AI identification service is unavailable (use staging flag to simulate outage)
- Logged in as a Lender

**Steps:**
1. Navigate to "List an item"
2. Submit a clear photo
3. Observe the result when AI service is down

**Expected Result:**
A message appears explaining that AI identification is temporarily unavailable. The user is offered manual entry as an alternative. The app does not crash or freeze.

**Failure Indicators:**
App crashes or shows an unhandled error; the user is stuck with no way to proceed; no explanation is provided; manual entry option is absent.

---

### TC-001-002-010: Multiple items in frame — most prominent item identified with confirmation prompt

**Type:** Edge Case
**Priority:** P2
**AC Covered:** None (Edge Case — multi-item photo)
**Dependencies:** None

**Preconditions:**
- Test photo: multiple items visible (e.g., a drill and a level sitting on a workbench), with one item clearly more prominent

**Steps:**
1. Submit the multi-item photo
2. Observe the identification result

**Expected Result:**
The most prominent item is identified. The UI shows a confirmation note such as "We focused on the [power drill] — is that right?" with an option to re-identify or switch to manual entry. The secondary items are not identified separately.

**Failure Indicators:**
Multiple items are returned as separate listings; the wrong item is identified with no prompt; no confirmation message appears; the flow crashes.

---

### TC-001-002-011: Item spanning multiple categories — most specific category selected, lender can change

**Type:** Edge Case
**Priority:** P2
**AC Covered:** None (Edge Case — dual-category item)
**Dependencies:** None

**Preconditions:**
- Test photo: a portable generator (plausibly "Home Improvement" or "Electronics")

**Steps:**
1. Submit the generator photo
2. Observe the category assigned by AI
3. Tap the category field and verify it is changeable

**Expected Result:**
The AI assigns the most specific applicable category (e.g., "Home Improvement"). The category field is editable so the lender can change it (e.g., to "Electronics"). No error occurs.

**Failure Indicators:**
Two categories are simultaneously assigned; the category field is not editable after AI assignment; the category defaults to a non-applicable category.

---

## Out of Scope

- Auto-publishing after identification — verified as not possible; covered by S-001-004
- Rejecting items that score low on borrowability — identification and scoring are separate steps; covered by S-001-003
- Multi-item scan mode — Future Scope
- Video identification — Future Scope

## Automation Notes

- **Data setup:** Requires a library of test photos (clear, blurry, dark, multi-item, ambiguous) stored in test fixtures; staging AI service must support a fixed-result mode for deterministic testing
- **Selector strategy:** Photo picker, submission button, result fields (name, description, category, condition), and error messages should all have `data-testid` attributes
- **Flakiness risks:** TC-001-002-005 (timing test) is inherently flaky in shared CI environments — run in isolation or use a mock AI service with fixed latency; real AI results vary by model version
- **Suggested framework:** Appium/Detox for camera and photo library interaction; mock AI service for unit/integration tests of the result parsing logic
- **Automation priority:** TC-001-002-001, TC-001-002-002, TC-001-002-003, TC-001-002-004 — all P1 and highest ROI

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-03-04 | 1.0 | — | Created |
