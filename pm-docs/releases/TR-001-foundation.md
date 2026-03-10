# Release Test Plan: Foundation

**ID:** TR-001
**Release:** R-001
**Project:** focker
**Created:** 2026-03-04
**Updated:** 2026-03-04
**Version:** 1.0

---

## Release Goal

Validate that a new Lender can go from zero to a live item catalog: create an account, set their neighborhood, photograph and AI-identify items, review a borrowability score, publish listings, manage their inventory, and toggle availability — before browse or borrowing is enabled.

## Coverage Summary

| Story | Title | Test Plan | P1 | P2 | P3 | Gap |
|-------|-------|-----------|----|----|----|----|
| S-001-001 | Neighbor Onboarding | T-001-001 ✓ | 5 | 3 | 1 | — |
| S-001-007 | Log In (Returning User) | T-001-007 ✓ | 4 | 2 | 1 | — |
| S-001-002 | Photo Item Identification | T-001-002 ✓ | 4 | 7 | 0 | — |
| S-001-003 | Borrowability Score | T-001-003 ✓ | 3 | 4 | 0 | — |
| S-001-004 | Review, Edit, and Publish | T-001-004 ✓ | 5 | 4 | 0 | — |
| S-001-005 | Mark Item Unavailable | T-001-005 ✓ | 3 | 2 | 1 | 2 cases require E-003 (deferred) |
| S-001-006 | Manage Listed Items | T-001-006 ✓ | 4 | 2 | 1 | 2 cases require E-003 (deferred) |

**Total:** 28 P1 cases, 24 P2 cases, 4 P3 cases across 7 stories (56 test cases).

**Deferred coverage (4 cases):** TC-001-005-004, TC-001-005-005, TC-001-006-004, TC-001-006-007 require an active borrow/loan state that depends on E-003 (Borrow & Return Management). These cannot be executed until E-003 stories are Done. See Known Gaps.

---

## Integration Test Cases

Cross-story E2E scenarios that validate the full Lender journey end-to-end. These can only be executed once all stories in the dependency chain are Done and deployed to staging together.

> Integration test case IDs: `ITC-{releaseNum}-{caseNum}` — globally unique and traceable to source release.

### ITC-001-001: New user → first published listing (core Lender MVP path)

**Stories Covered:** S-001-001, S-001-002, S-001-003, S-001-004
**Priority:** P1

**Preconditions:**
- All four stories are Done and deployed to staging together
- Fresh test device with no existing session
- Unregistered phone number
- SMS service available (or mocked with fixed OTP)
- At least one Borrower test account exists in the same neighborhood to verify publish appearance

**Steps:**
1. Open the app on a fresh install
2. Tap "Create account" and enter an unregistered phone number
3. Complete SMS verification
4. Enter display name and upload a profile photo
5. Enter a home address and confirm neighborhood (default 0.5-mile radius)
6. Land on the Home Feed — confirm it loads without error
7. Navigate to "List an item"
8. Take or upload a clear photo of a recognizable item (e.g., a power drill)
9. Wait for AI identification to complete (must be ≤5 seconds)
10. Confirm draft shows: name, description (2–4 sentences), category, condition, and borrowability score (1–10 with four factors)
11. Edit the description to a unique, identifiable string (e.g., "ITC-001-001 QA test listing")
12. Set availability to "Available now"
13. Tap "Publish"
14. Start a timer — switch to Borrower test account within 60 seconds
15. Open neighborhood browse and confirm the listing appears with the correct name, photo, and description

**Expected Result:**
A brand-new user completes account creation, neighborhood setup, AI photo identification, and publishing in a single uninterrupted session. The listing appears in Borrower browse within 60 seconds of publishing with the edited description — not the original AI version.

**Failure Indicators:**
Any step fails to advance; the listing does not appear in browse within 60 seconds; the AI-original description is shown instead of the edited one; the borrowability score is missing; the neighborhood is not set correctly; the listing appears for Borrowers outside the Lender's radius.

---

### ITC-001-002: Returning user with expired session → re-authenticates → accesses existing catalog

**Stories Covered:** S-001-001 (account source), S-001-007, S-001-006
**Priority:** P1

**Preconditions:**
- All three stories are Done and deployed to staging
- A test account exists with at least two published listings
- Session for this account has been expired (staging flag or app data cleared)
- Session is confirmed absent before starting

**Steps:**
1. Open the app — confirm the Log In screen appears (not Home Feed)
2. Enter the registered phone number
3. Request and receive SMS code (use fixed staging OTP)
4. Enter the correct code
5. Confirm landing on the Home Feed
6. Navigate to item management
7. Confirm all previously published items appear with correct status, thumbnail, score, and times lent

**Expected Result:**
Re-authentication succeeds via SMS. The user lands on the Home Feed. Item management shows the full, intact catalog from before the session expired — no items are missing, no data is lost, and statuses are correct.

**Failure Indicators:**
User is sent to the Create Account flow; Home Feed is not reached after correct OTP; management screen shows empty or partial catalog; previously published items are missing; item data (status, score) is corrupted.

---

### ITC-001-003: Draft interruption → resume via management → publish

**Stories Covered:** S-001-002, S-001-003, S-001-004, S-001-006
**Priority:** P1

**Preconditions:**
- All four stories are Done and deployed to staging
- Lender has a verified account
- A photo of a recognizable item is ready

**Steps:**
1. Navigate to "List an item"
2. Take or upload the test photo — wait for AI identification
3. On the review/edit screen, edit the item name to "Draft Resume Test Item"
4. Exit the app or navigate away without tapping Publish (back button or home)
5. Navigate to item management
6. Locate the draft item — confirm it appears with status indicator (Draft or similar)
7. Tap on the draft item to resume editing
8. Confirm the edited name "Draft Resume Test Item" is still present
9. Tap "Publish"
10. Confirm the item appears in the management view as published (Available)

**Expected Result:**
The draft persists through navigation away. Item management shows the draft. Resuming the edit restores all edits. Publishing succeeds and the item appears in the catalog as available.

**Failure Indicators:**
Draft is not saved on exit; management screen does not show the draft; edits are lost on resume; the item publishes automatically without explicit Publish tap; publishing the resumed draft fails.

---

### ITC-001-004: Full availability lifecycle — publish → pause → re-enable

**Stories Covered:** S-001-004, S-001-005, S-001-006
**Priority:** P2

**Preconditions:**
- All three stories are Done and deployed to staging
- A Borrower test account exists in the same neighborhood
- A published, available item exists

**Steps:**
1. Confirm item is visible in Borrower browse (note the item)
2. As Lender, navigate to item management and toggle the item to "Unavailable"
3. Start timer — switch to Borrower account within 5 seconds and refresh browse
4. Confirm item is no longer visible to Borrower
5. Confirm item management shows the item labeled "Unavailable"
6. As Lender, toggle the item back to "Available"
7. Start timer — switch to Borrower account within 5 seconds and refresh browse
8. Confirm item reappears in browse

**Expected Result:**
The item correctly disappears from Borrower browse within 5 seconds of being marked unavailable. It correctly reappears within 5 seconds of being re-enabled. At all times, the item remains visible in the Lender's management view with the correct status label.

**Failure Indicators:**
Item remains in browse after being marked unavailable; item does not reappear after re-enabling; status label in management is wrong or absent; either transition takes longer than 5 seconds; management view hides the item during unavailability.

---

### ITC-001-005: Multi-item catalog — list two items, edit one, delete one

**Stories Covered:** S-001-002, S-001-003, S-001-004, S-001-006
**Priority:** P2

**Preconditions:**
- All four stories are Done and deployed to staging
- Lender has a verified account
- Two distinct test photos prepared (e.g., a drill and a ladder)
- A Borrower test account in the same neighborhood

**Steps:**
1. List and publish Item A (drill) — confirm it appears in Borrower browse
2. List and publish Item B (ladder) — confirm it appears in Borrower browse
3. Navigate to item management — confirm both items appear
4. Tap Edit on Item A — change the name to "Edited Drill Name" — save
5. Confirm Item A's new name is visible in management and in Borrower browse
6. Tap Delete on Item B — confirm dialog appears — confirm deletion
7. Confirm Item B no longer appears in management or Borrower browse
8. Confirm Item A is still present and unchanged (aside from the edit in step 4)

**Expected Result:**
Both items are listed and published successfully. Editing Item A updates its name in both the management view and Borrower browse. Deleting Item B permanently removes it from both views. Item A is unaffected by Item B's deletion.

**Failure Indicators:**
Items don't appear in browse after publishing; editing one item affects another; Item B reappears after deletion; Item A's edits don't propagate to Borrower browse; management shows incorrect count after deletion.

---

## Go / No-Go Criteria

All of the following must be true before R-001 ships to production:

- [ ] All 28 P1 test cases pass across all 7 story test plans
- [ ] ITC-001-001, ITC-001-002, and ITC-001-003 pass (P1 integration paths)
- [ ] No open P1 defects
- [ ] No open P2 defects without an accepted, documented workaround
- [ ] All 7 stories are `Stage: Ready` and `Status: Done`
- [ ] AI identification SLA verified: p95 of identification requests complete within 5 seconds under staging load
- [ ] Publish appearance SLA verified: items consistently appear in Borrower browse within 60 seconds
- [ ] Availability toggle SLA verified: items disappear/reappear within 5 seconds across both directions

## Risk Register

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|-----------|
| AI identification service latency or downtime | Medium | High | Staging tests use a mocked AI service with fixed responses; real service tested in manual pre-release check |
| SMS delivery reliability in staging | Medium | Medium | Use fixed OTP in automated tests; reserve real SMS testing for manual regression only |
| 60-second publish appearance SLA flakiness in CI | Medium | Medium | Use a staging flag to force immediate search index refresh in automated runs; verify manually in staging |
| 5-second availability toggle SLA flakiness in CI | Low | Medium | Poll at 2-second intervals up to 10 seconds rather than a single point-in-time check |
| 4 test cases blocked on E-003 (borrow/loan state) | Certain | Low | Explicitly deferred to E-003 release test plan; document as known gap, not a blocker for R-001 |
| Geocoder returns inconsistent neighborhood boundaries | Low | High | Pin a test address known to geocode cleanly in staging; boundary-address test is P2 and manual only |

## Known Gaps

- **TC-001-005-004** (pending request cancellation when item marked unavailable) — requires E-003 borrow request flow. Deferred to TR-002 or the first release containing E-003 stories.
- **TC-001-005-005** (toggle blocked when item is on active loan) — requires E-003 active loan state. Same deferral.
- **TC-001-006-004** (Delete disabled for on-loan item) — requires E-003 active loan. Same deferral.
- **TC-001-006-007** (times lent count accuracy) — requires completed lending transactions from E-003. Same deferral.
- **No Borrower-side coverage in this release** — E-002 (Browse & Search) stories are not in R-001. Borrower experience is limited to verifying item visibility in integration test cases; full Borrower-side testing deferred to E-002's release test plan.
- **Load / performance testing** — not covered in this plan. The 5-second AI SLA and 60-second publish SLA are verified functionally; sustained load testing (concurrent users, peak listing volume) is deferred to pre-launch.

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-03-04 | 1.0 | — | Created |
| 2026-03-04 | — | — | Added missing Status field |
