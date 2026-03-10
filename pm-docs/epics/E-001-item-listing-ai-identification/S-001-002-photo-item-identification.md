# Story: Photo Item Identification

**ID:** S-001-002
**Epic:** E-001
**Project:** focker
**Status:** Backlog
**Stage:** Ready
**Priority:** P1
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.1

---

## Story

As a **Lender**, I want to **photograph an item**, so that **the app automatically identifies what it is, suggests a name and description, and categorizes it without me having to type anything**.

## Goal

Eliminate the friction of manual item entry by letting the camera do the work — the lender takes a photo and gets a complete draft listing in seconds.

## Why / Rationale

Manual listing is the primary reason people don't list items. If a lender has to write a description, pick a category, and name the item themselves, they won't do it. AI identification from a photo removes that barrier entirely and is the core differentiator of this product.

## Functional Requirements

- AI identification must complete within 5 seconds of photo submission
- Must return: item name, description (2–4 sentences), primary category, and suggested condition (Good / Fair / Well-worn)
- Lender can add up to 5 photos per item; first photo is used for identification
- If identification confidence is low, app must say so and prompt for a second photo rather than returning a poor guess
- Supported categories must include at minimum: Tools, Garden, Kitchen, Sports & Outdoors, Event & Party, Home Improvement, Electronics

## Prerequisites

- S-001-001 — Neighbor must have a verified account and neighborhood set

## Acceptance Criteria

- [ ] Given I take a clear photo of a power drill, when identification completes, then the app shows name "Power Drill", a 2–4 sentence description, category "Tools", and a suggested condition
- [ ] Given identification confidence is low, when the result is returned, then I am told "We're not sure about this one" and prompted to take another photo or identify manually
- [ ] Given I submit a photo that is too blurry, when processed, then I am prompted to retake rather than receiving a poor result
- [ ] Given the item is identified, when the draft is shown, then all fields are editable before I proceed

## Negative Scenarios

- Photo is too dark or blurry → prompt to retake with lighting guidance
- Item is completely unrecognizable (e.g., obscure tool, handmade object) → fall back to manual entry with category prompt
- AI service is unavailable → offer manual entry with a message explaining AI is temporarily down

## Edge Cases

- Multiple items visible in the frame → identify the most prominent item and note "We focused on the [item] — is that right?"
- Item spans multiple categories (e.g., a generator that's both "Home Improvement" and "Electronics") → pick most specific category, allow lender to change

## Dependencies

- S-001-001

## Future Scope

- Multi-item scan mode — photograph a pile and list several items at once
- Video identification for items that are hard to capture in one photo

## Do Not Do

- Do not auto-publish the listing after identification — lender must review and explicitly publish
- Do not reject items that score low on borrowability — identification and borrowability scoring are separate steps

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
| 2026-02-28 | — | — | Marked Ready — R-001 Foundation release |
| 2026-03-04 | 1.1 | — | Dependencies field corrected to standard compound ID format (S-001-001) |
