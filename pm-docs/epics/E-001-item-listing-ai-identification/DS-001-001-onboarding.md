# Design Spec — Neighbor Onboarding

**ID:** DS-001-001
**Story:** S-001-001
**Epic:** E-001
**Project:** focker
**Created:** 2026-03-04
**Updated:** 2026-03-04

---

## Scope

This spec covers the five screens in the onboarding flow (UF-001) with a focused treatment of the SMS Verification screen. S-001-007 (Log In) shares the Phone Number Entry and SMS Verification screens — implement once, parameterise context.

---

## Screen: Welcome

| Element | Detail |
|---------|--------|
| Layout | Full-screen, centered content, `px-5` horizontal padding |
| App name | `text-3xl font-bold text-gray-900` |
| Value prop | `text-base text-gray-500`, 1–2 lines, below the name |
| CTAs | Two full-width buttons, stacked: primary (Sign Up) `bg-green-600 rounded-xl py-4`, ghost (Log In) `border border-gray-200 rounded-xl py-4` |
| Background | `bg-white` |

**Copy:**
- Headline: app name / logo
- Value prop: "Borrow from neighbors. Lend what you're not using."
- Primary CTA: "Get Started"
- Secondary CTA: "I already have an account"

---

## Screen: Phone Number Entry

| Element | Detail |
|---------|--------|
| Header | Back chevron (top-left, `Ionicons chevron-back`), no title |
| Heading | `text-2xl font-bold text-gray-900`, top of content area |
| Subtext | `text-base text-gray-500` |
| Country code | Small selector prefix `[US +1]` with caret, `text-base font-medium`, left of the input |
| Phone input | Single text field, `keyboardType="phone-pad"`, `text-base`, `border border-gray-200 rounded-xl px-4 py-3` |
| CTA | Full-width `bg-green-600 rounded-xl py-4`, label "Send Code", disabled until 10-digit number entered |
| Inline error | `text-sm text-red-600` below field — shown on submit attempt only |

**Copy:**
- Sign Up heading: "What's your number?"
- Sign Up subtext: "We'll send a one-time code to verify it's really you."
- Log In heading: "Welcome back"
- Log In subtext: "Enter your number and we'll text you a code."
- Error (already registered): "That number already has an account — log in instead."
- Error (not found, Log In): "No account found — sign up instead."

---

## Screen: SMS Verification ⬅ Primary design focus

> **Reference:** `assets/verifyStep.webp` — Zevoa OTP screen (3 states: empty, filling, verified modal)

### Layout

Full-screen, `bg-white`, `px-5` padding. Back chevron top-left returns to Phone Number Entry. No bottom tab bar.

### Components

| Element | Component / Style | Notes |
|---------|-------------------|-------|
| Heading | `text-2xl font-bold text-gray-900` | See copy below |
| Subtext | `text-sm text-gray-500` | Phone number shown in `font-semibold text-gray-900` inline |
| Edit Number link | `text-sm font-semibold text-green-600` with `Ionicons pencil-outline` icon prefix | Taps back to Phone Number Entry, pre-filled; shown directly below subtext |
| OTP input | **6 individual `TextInput` boxes** — not a single field | See OTP Input spec below |
| Continue CTA | Full-width `bg-gray-900 rounded-full py-4 text-white text-base font-semibold` | Dark pill — visually distinct from the green auth action; disabled until all 6 digits entered |
| Resend link | `text-sm text-gray-500` + `font-semibold text-gray-900 "Send Again"` — hidden for first 30 seconds, then fades in | "Didn't receive the code? **Send Again**" |

### OTP Input Spec

Six individual single-character `TextInput` boxes, arranged in a `flex-row gap-3` row, spanning the content width.

| State | Box style |
|-------|-----------|
| Empty / unfocused | `w-12 h-14 border border-gray-200 rounded-xl` |
| Active / focused | `border-2 border-green-600` with blinking green cursor (`|`) |
| Filled | `border border-gray-200` with the digit rendered `text-2xl font-bold text-gray-900 text-center` |
| Error | `border-2 border-red-500` on all boxes after a wrong-code submission; shake animation via Reanimated |

> **Centering:** Each OTP box uses `justifyContent: center` + `alignItems: center` so digits are centered both horizontally and vertically within the box. Follows the project centering rule — see `design.md` → Centering Rule.

Auto-advance focus to next box on digit entry. Backspace on empty box moves focus left. Paste a 6-digit string → fills all boxes. Use a hidden `TextInput` with `maxLength={6}` behind the boxes if native single-char inputs are unreliable across platforms.

### Success State — Verified Modal

After correct code submission, slide up a bottom sheet (not navigation) over the current screen. Do not navigate away until the user taps the CTA.

| Element | Detail |
|---------|--------|
| Sheet | `rounded-t-3xl bg-white`, drag handle at top, covers ~65% of screen |
| Heading | `text-2xl font-bold text-gray-900 text-center` |
| Subtext | `text-sm text-gray-500 text-center mt-1` |
| Illustration | Centered image, ~200×200px, rounded blue-tinted background tile (`bg-blue-50 rounded-3xl`); use an on-brand illustration (person + phone + green checkmark) |
| CTA | Full-width `bg-gray-900 rounded-full py-4 text-white text-base font-semibold`, label context-aware (see copy) |

**Copy:**
- Heading: "You're verified!"
- Subtext: "Your number is confirmed — let's finish setting up your account."
- CTA (new account): "Set Up My Profile"
- CTA (returning user / log in): "Let's Go"

> **Design note:** The reference image (verifyStep.webp) uses "Verified!" + "Your phone number Verification has been complete" + "Let's Explore". Focker's tone is warmer and neighbor-specific — adapt copy as above, but keep the illustration-forward modal structure and the dark pill CTA.

### States Summary

| State | What the user sees |
|-------|--------------------|
| Default (arrived) | 6 empty boxes, first box focused with green cursor, Continue disabled |
| Filling | Digits appear in boxes as typed; auto-advance focus; Continue still disabled |
| Complete | All 6 boxes filled; Continue button activates |
| Loading | Spinner inside Continue button; button disabled; boxes frozen |
| Wrong code | All boxes shake (Reanimated); border turns red; inline error below boxes: "That code didn't match — try again." Attempt count shown as `text-xs text-gray-400` ("2 attempts remaining") |
| Locked out | Boxes and button disabled; error: "Too many attempts — try again later." Resend link hidden. |
| Success | Verified bottom sheet slides up |

### Resend Behavior

- Resend link hidden for first 30 seconds after code is sent
- After 30 seconds: fade in with `useReducedMotion`-aware opacity animation
- On tap: "Send Again" replaces link text with "Code sent!" for 3 seconds, then reverts
- Max 3 total sends; after 3rd send the link is permanently hidden and a note shown: "Need help? Contact support."

---

## Screen: Display Name & Photo

| Element | Detail |
|---------|--------|
| Heading | "What should neighbors call you?" |
| Subtext | "Your display name is shown on listings and requests." |
| Display name input | `text-base`, `border border-gray-200 rounded-xl px-4 py-3`, `autoCapitalize="words"` |
| Photo | Circular avatar placeholder, 96×96px, `bg-gray-100 rounded-full`, tap opens camera/gallery picker sheet; upload indicator on the avatar thumbnail |
| Photo CTA text | Below avatar: "Add a photo" → "Change photo" after upload |
| Continue | Full-width `bg-green-600 rounded-xl py-4`, disabled until both fields complete |

> **Centering:** Avatar circle and "Add a photo" text are horizontally centered (`items-center` on the container). Heading, subtext, and name input remain left-aligned. Follows the project centering rule — see `design.md` → Centering Rule.

---

## Screen: Neighborhood Setup

| Element | Detail |
|---------|--------|
| Heading | "Where's your neighborhood?" |
| Subtext | "We use your address to find nearby items. It's never shown publicly." |
| Address input | Full-width text field with `Ionicons location-outline` left icon, autocomplete via Google Places |
| Map preview | `react-native-maps` MapView, ~200px tall, `rounded-xl`, shows a circle overlay for the neighborhood radius; updates live as address resolves |
| Radius slider | `text-sm text-gray-500` label "Neighborhood radius", iOS/Android Slider component, 0.25–2 mi, default 0.5 mi; current value shown as `text-sm font-semibold text-gray-900` |
| Confirm | Full-width `bg-green-600 rounded-xl py-4` |
| Address error | Inline below input: "We couldn't find that address — try adding a city or zip code." |

---

## Accessibility Notes

- OTP boxes: each has `accessibilityLabel="Digit 1 of 6"` (etc.) and `accessibilityRole="text"`
- "Edit Number" link: `accessibilityLabel="Edit phone number"`
- Verified modal: set `accessibilityViewIsModal={true}` on the sheet; focus moves to the heading on mount
- Shake animation: wrapped in `useReducedMotion` — substitute a static red border + haptic feedback if motion is reduced

---

## Assets

| File | Location | Usage |
|------|----------|-------|
| `verifyStep.webp` | `assets/verifyStep.webp` | Design reference — OTP input pattern, success modal structure |

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-03-04 | 1.0 | — | Created — full onboarding spec with SMS verification focus; verifyStep.webp reference added |
