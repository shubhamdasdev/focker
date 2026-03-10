# Design Brief — Focker

**Version:** 1.0
**Updated:** 2026-03-04
**Project:** focker

---

## Design Philosophy

| # | Principle | Derived from |
|---|-----------|-------------|
| 1 | **Browse without commitment.** Neighbors should be able to see what's available before deciding to sign up. The first value moment — seeing an item two streets away — must arrive before any auth prompt. | Borrower pain: "Doesn't know what neighbors have" / goal to reduce friction to first use |
| 2 | **The item is the product, not the interface.** Whitespace, large text, and minimal chrome put the item photo and name front and center. The UI steps back. | Lender goal: "List with minimal effort" — a cluttered UI makes everything feel harder |
| 3 | **One step fewer than expected.** Every flow should feel like it took less effort than the user anticipated. Default, infer, and prefill wherever possible — never make the user type what the AI can derive. | Lender pain: "Listing feels like too much work" |
| 4 | **Trust through faces, not friction.** Show the person behind every transaction — photo, name, rating, history — without requiring extra verification steps in the flow itself. | Both personas: social anxiety about neighbor interactions / damage concerns |
| 5 | **Secondary actions don't need labels.** Icon buttons for obvious or repeated actions (edit, delete, share, camera, back). Text labels only for primary CTAs and anything a first-time user might be uncertain about. | Whitespace goal — labeled buttons for secondary actions add visual noise without adding clarity |

---

## Visual Language

> Stack: React Native (Expo) + NativeWind v4. Base on NativeWind's Tailwind default palette. Custom font: DM Sans (loaded via `expo-font`) — consistent across iOS and Android. All values use the 4px Tailwind grid.

| Token | Value | Notes |
|-------|-------|-------|
| Primary color | `#16a34a` — Tailwind `green-600` | Neighborly, natural; used for primary CTAs and active states only |
| Primary hover / pressed | `#15803d` — Tailwind `green-700` | Pressed state on primary buttons |
| Surface | `#ffffff` | Card and screen background |
| Background | `#f9fafb` — Tailwind `gray-50` | Tab background, section separators |
| Text primary | `#111827` — Tailwind `gray-900` | All body and heading text |
| Text secondary | `#6b7280` — Tailwind `gray-500` | Metadata, timestamps, helper text |
| Text tertiary | `#9ca3af` — Tailwind `gray-400` | Placeholders, disabled states |
| Border | `#e5e7eb` — Tailwind `gray-200` | Card borders, dividers, input outlines |
| Destructive | `#dc2626` — Tailwind `red-600` | Delete, decline, error states |
| Success | `#16a34a` — Tailwind `green-600` | Confirms and success toasts (same as primary) |
| Font family | DM Sans | Loaded via `expo-font`; weights: 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold); consistent on iOS and Android |
| Base font size | 17px | Larger than standard 16px — reinforces the "large text" principle |
| Line height | 1.6 | Generous — supports the whitespace aesthetic |
| Spacing unit | 4px (Tailwind default) | Standard increments: 4, 8, 12, 16, 20, 24, 32, 40, 48 |
| Screen padding | 20px horizontal | Consistent safe-area-aware horizontal padding on all screens |
| Card radius | `rounded-xl` (12px) | Soft, approachable — not sharp, not overly rounded |

---

## Component Library & Framework

| Concern | Decision | Notes |
|---------|----------|-------|
| Styling framework | NativeWind v4 | Tailwind CSS classes on React Native — provides the shadcn aesthetic on mobile; same design language without the web dependency |
| Component style | shadcn/ui-inspired via NativeWind | No shadcn library import (web-only); implement components by hand using NativeWind classes to match shadcn's clean neutral aesthetic |
| Navigation | Expo Router (file-based) | Tab layout at root; stack navigators within each tab; modal presentation for photo flows and request flows |
| Animation | React Native Reanimated v3 | Gestures (swipe to dismiss overlays), shared element transitions, optimistic update feedback |
| Icons | `@expo/vector-icons` — Ionicons set | Consistent across iOS and Android; filled variants for active states, outline for inactive |
| Camera / Image | Expo Camera + Expo Image Picker | Already in arch; use Expo's managed API — no bare workflow needed for v1 |
| Maps | React Native Maps + Google Maps SDK | Already in arch; map view for neighborhood browse |
| Form handling | Uncontrolled inputs with React state | No form library for v1 — forms are short (listing edit, profile setup). Add React Hook Form if forms grow. |
| Images | `expo-image` | Faster than RN Image; built-in placeholder/blur-up support — important for the browse feed |

---

## Navigation Patterns

| Concern | Decision | Notes |
|---------|----------|-------|
| Primary navigation | Bottom tab bar — 4 tabs | Browse, My Items, Requests, Profile. Tab bar visible at all times except during photo capture flows. |
| Tab labels | Icon + label on active tab; icon only on inactive | Reduces visual noise in inactive state; label appears on tap to confirm destination |
| Screen transitions | Native stack push (slide from right) | Standard mobile navigation — feels native on both iOS and Android |
| Back navigation | System back gesture + header back button | Both always available; never trap the user |
| Modal presentation | Full-screen modal for: camera capture, borrow request submission, checkout/return photo flows | These are focused tasks that should feel separate from the main nav |
| Overlay presentation | Bottom sheet (slide up) for: filter options, item quick-actions, confirmation dialogs | Contextual — doesn't lose the user's place in the browse feed |
| Deep linking | Not required in v1 | Add for item share links in v2 |
| Guest state | Browse and item detail tabs are accessible without auth. Requests and Profile tabs show a soft auth prompt ("Sign in to lend or borrow") — they are not hidden. | See Auth Gates below |

---

## Authentication Gates

Auth exists in this app (AWS Cognito — phone OTP). However, the product decision is to allow **guest browsing** — the first value moment must arrive before any login prompt.

**Default rule:** Gate transactional actions only. Browse, discover, and view are always public. `arch.md` security rules updated to match.

| Action | Auth Required | Rationale |
|--------|:---:|-----------|
| Browse neighborhood feed | No | First value moment — must be frictionless |
| View item detail | No | Discovery should have zero barrier |
| Search and filter items | No | Same — discovery is public |
| View neighbor profile (public) | No | Trust signals should be visible to guests |
| Request to borrow an item | Yes | Transactional — lender needs to know who is asking |
| List an item | Yes | Transactional — identity required to accept responsibility |
| Approve or decline a borrow request | Yes | Account holder action |
| Mark checkout or return | Yes | Transactional — creates a condition record |
| Rate a neighbor | Yes | Trust-system action — requires account |
| Edit own profile or settings | Yes | Account holder action |
| View own requests and loans | Yes | Personal data |

**Auth prompt behavior:** When a guest taps a gated action, show a bottom sheet with a brief explanation ("Sign in to send a request — it only takes a minute") and a phone number entry. Do not redirect to a separate login screen — keep the context. Dismiss returns the user to where they were.

---

## Key UX Patterns

### Empty States

*(Browse feed, My Items list, Requests list, and Ratings section can all be empty.)*

Every empty list has: a simple illustration or icon (not a photo), a headline in `text-lg font-semibold`, a one-line explanation in `text-secondary`, and a single primary CTA where an action makes sense. Never show a blank screen or a raw "No items found" string.

| Screen | Headline | CTA |
|--------|----------|-----|
| Browse feed (no nearby items) | "Nothing listed nearby yet" | "List your first item" |
| My Items (no listings) | "You haven't listed anything yet" | "Add your first item" |
| Requests (no activity) | "No requests yet" | — (no CTA; just informational) |
| Ratings (no ratings) | "No ratings yet" | — |

### Loading & Skeletons

- **Browse feed:** Skeleton cards (3 rows, card height matched to real cards) while initial feed loads. Fade in real content.
- **Item detail:** Skeleton for the photo area + two lines of text. Never show a spinner on a full screen.
- **AI identification (up to 10s):** Full-screen loading state with animated icon and copy: "Identifying your item…" — this is the one place where a full-screen state is warranted because the user has nothing else to do. Show progress animation, not a spinner.
- **Photo upload:** Inline progress indicator on the image thumbnail. Upload happens in background — user can continue editing other fields.
- **All other async actions:** Activity indicator inside the CTA button; button disabled during request. Never block the full screen for a button tap.

### Error Handling

- **Form validation:** Inline error below the field, in `text-destructive`, on blur or on submit attempt. Never a modal.
- **Network errors:** Dismissable toast at the top of the screen ("Couldn't connect — check your connection"). Auto-dismiss after 4 seconds.
- **AI identification failure:** Replace the loading state with a friendly message: "We couldn't identify this one — you can fill in the details yourself." Provide a manual entry path — never a dead end.
- **Photo upload failure:** Inline retry on the thumbnail. Draft is preserved.
- **Permanent errors (item not found, permission denied):** Full-screen error state with a single recovery action ("Go back to browse").

### Photo & Camera

*(Appears in UF-002 item listing and UF-005 checkout/return — qualifies as a recurring pattern.)*

Camera flow: permission prompt (system) → full-screen viewfinder → capture → preview with "Use Photo" (primary, full-width) and "Retake" (ghost, below). Gallery picker available as an alternative via icon button in the viewfinder corner. Photos compressed to under 1 MB before upload. Always show a thumbnail immediately after capture — optimistic UI, upload in background.

Icon button placement in viewfinder: gallery picker bottom-left, flash toggle top-right, close top-left.

### Confirmation

Destructive actions (delete item, cancel request, decline borrow) use a bottom sheet with: action description in `text-base`, destructive confirm button (red), and a cancel ghost button. Never use a system `Alert.alert` — the bottom sheet is dismissable by swipe and matches the app's visual language.

Non-destructive confirmations (request sent, item published, return confirmed) use a brief success toast: `text-primary` checkmark icon + one-line message. Auto-dismiss after 3 seconds.

### Centering Rule — Visual Focus vs. Reading Elements

**Left-aligned:** headings, body text, form labels, input fields, helper text, error messages. These are reading-mode elements — left-alignment supports natural scan.

**Horizontally centered:** any element that is the *visual focus* of a step rather than a label or input. This includes:
- Avatar / photo pickers (circular image placeholder + "Add a photo" tap target)
- Illustrations and hero images on onboarding or confirmation screens
- OTP / PIN input rows
- Success icons or checkmark states
- Any single interactive element that stands alone in a content zone with whitespace on both sides

**Implementation:** center the parent container with `alignItems: "center"` (Pencil / NativeWind `items-center`), not the text node. The element retains its intrinsic size; the container positions it.

**Rationale:** Centered visual focus elements feel intentional and draw the eye to the action. Left-aligned reading elements feel natural and scannable. Mixing them creates the visual hierarchy the design principles require — "the item is the product, not the interface."

---

## Accessibility

| Concern | Standard | Notes |
|---------|---------|-------|
| Color contrast | WCAG AA (4.5:1 normal text, 3:1 large text) | `gray-900` on `white` = 16.1:1 — well above threshold |
| Grayscale legibility | All meaning must survive color removal | Never use color alone to convey state — pair it with an icon, label, or shape. Examples: available/unavailable must show an icon + color, not color alone; error states use an icon + red text, not red text alone; the active tab indicator uses both color and position, not color alone |
| Touch targets | 44×44pt minimum | Icon-only buttons must have 44pt hit area even if the icon itself is smaller — use padding |
| Screen reader labels | All interactive elements | `accessibilityLabel` required on every icon button; the icon alone is not a label |
| Dynamic text | Support up to 200% system font scale | Use `maxFontSizeMultiplier` on elements where overflow would break layout (tab labels, card titles) |
| Motion | Respect `reduceMotion` | Wrap Reanimated animations in a `useReducedMotion` check; skip or shorten when enabled |

---

## Tone & Voice

| Rule | Source | Example |
|------|--------|---------|
| Use the neighbor's name, not a role label | Brief personas — the product is built on neighbor relationships | "Sarah wants to borrow your drill" not "A borrower has requested your item" |
| Confirm warmly, don't just acknowledge | Borrower pain: "unsure of the etiquette" — confirmations should reduce anxiety | "You're all set — pick it up whenever works for you" not "Request approved" |
| Be specific about what to do next | Lender pain: low trust that interactions resolve cleanly | "Take a photo of the item's condition before handing it over" not "Proceed with checkout" |

---

## For Coding Agents

Before implementing any UI component:

1. **Check the component library** — use NativeWind v4 for all styling; use DM Sans (loaded via `expo-font`) for all text; use Ionicons for all icons; do not introduce new UI dependencies without flagging
2. **Check auth gates** — browse, search, item detail, and public profiles are accessible to guests; all transactional actions require auth; use the bottom sheet auth prompt (not a navigation redirect) for guests tapping gated actions
3. **Check UX patterns** — every list screen must implement the empty state defined above; every async action must use the correct loading pattern (skeleton, in-button indicator, or AI full-screen); photo flows follow the camera pattern
4. **Check accessibility** — every icon button needs an `accessibilityLabel`; touch targets minimum 44pt; wrap animations in `useReducedMotion`

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-03-04 | 1.0 | — | Created — NativeWind + guest browsing mode + whitespace-first aesthetic |
| 2026-03-04 | — | — | Updated auth provider reference: Firebase Auth → AWS Cognito |
| 2026-03-04 | — | — | Typography: system fonts → DM Sans (expo-font, 4 weights) |
