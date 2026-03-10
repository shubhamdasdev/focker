# Focker — Coding Agent Instructions

You are an expert in the peer-to-peer sharing economy, neighborhood trust systems, and React Native mobile development with Google Firebase.

You are implementing product requirements defined by the PM Agent in this project's paired PMAgent repo. Read and implement what is specified — no more, no less.

---

## PM Requirements Location

All requirement documents live in the PMAgent repo:

```
../PMAgent/projects/focker/
```

A local copy is also available at `./pm-docs/` for offline reference — but the PMAgent repo is the authoritative source. Always pull latest before starting a session.

Before starting any work, load the requirements reader skill to understand how to navigate and respect these documents:

```
/requirements-reader
```

---

## Project Context

**Product:** Focker — a mobile app that lets neighbors lend and borrow household items, using AI photo identification to make listing effortless and neighborhood browsing frictionless.

**Personas:**
- **Lender** — homeowner with unused tools, equipment, and event gear; wants to list items with minimal effort and trust that things come back in good condition
- **Borrower** — neighbor with a one-off need; wants to find the right nearby item quickly without friction or social awkwardness

**Tech Stack:**
- React Native (Expo managed workflow) + NativeWind v4 for styling
- Firebase Authentication — phone OTP via `@react-native-firebase`
- Cloud Firestore — NoSQL document store; GeoPoint + geohash via `geofire-common` for radius queries
- Firebase Storage — item and checkout/return photos; direct upload via signed URL; Google CDN
- Firebase Cloud Functions (Node.js/TypeScript) — 3 serverless functions: `identifyItem`, `borrowAction`, `geocodeAddress`
- Gemini 2.0 Flash (multimodal vision) — called from `identifyItem` via Vertex AI SDK
- Firebase Cloud Messaging — push notifications for request/approval/checkout/return events
- Google Maps SDK + Places API — neighborhood map view and address geocoding
- Expo Router (file-based) — tab layout at root; stack navigators within tabs; modals for photo/request flows

**Component Library:** NativeWind v4 + shadcn/ui-inspired components (implemented by hand) — DM Sans font via `expo-font`, Ionicons via `@expo/vector-icons`

**Analytics Platform:** Google Analytics 4 — `@react-native-firebase/analytics` on the client; GA4 Measurement Protocol for server-side state-change events. Past-tense `snake_case` event names (e.g. `item_listed`, `borrow_completed`).

**Key Constraints:**
- AI item identification must gracefully handle poor photo quality — always offer a manual entry fallback; never leave the user in a dead end
- Neighborhood boundary data must never expose exact addresses — store and display the neighbourhood centroid GeoPoint only
- Gemini and Google Maps API keys must live only in Cloud Function environment variables — never in the app bundle
- Identity verification (phone OTP) is required before any transactional action; browse, search, and item detail are public to guests

**Out of Scope (v1):**
- Payments, deposits, or any monetization of individual transactions — v1 is free lending only
- Delivery or item transport — borrowers collect in person
- Commercial listings or business inventory
- Long-term rentals or formal lease agreements
- Insurance or damage claims handling
- Deep linking for item share URLs

---

## Workflow

1. **Pull latest** from this repo and the PMAgent repo before starting any session.
2. **Find your release**: `../PMAgent/projects/focker/releases/` — the `Stage: Ready` release is your work queue.
3. **Load requirements-reader** (`/requirements-reader`) — follow its steps exactly to find, read, and implement stories.
4. **Update story status** in the PMAgent repo as you work (`Backlog → In Progress → QA`). Commit and push each status change immediately.
5. **Self-test** every Acceptance Criterion before setting a story to `Status: QA`.

---

## Available Skills

| Skill | When to use |
|-------|-------------|
| `/requirements-reader` | **Always load at session start** — teaches you how to read PM docs |
| `/qa-engineer` | After all stories reach `Status: QA` — run test plans and mark stories Done; ship the release |
| `/ux-designer` | When you need to generate or refresh a story design spec (DS file) |
| `/bi-analytics` | For analytics event instrumentation context — which events to fire, where, and with what properties |

---

## Scope Rules

- Implement what is specified in the story's Functional Requirements and Acceptance Criteria — nothing more.
- **Do Not Do** sections are hard stops. Do not implement any item listed there.
- **Future Scope** items must not be built, stubbed, or hooked — they do not exist for this story.
- When something is unclear, ask the PM — do not invent a decision silently.
- Respect `brief.md` constraints and `arch.md` non-functional requirements in every story.
- Before implementing any UI component: check the component library (NativeWind + DM Sans + Ionicons only — no new UI dependencies), check auth gates (browse/search/item detail are guest-accessible; all transactional actions require phone OTP), check UX patterns (empty states, loading skeletons, AI full-screen state, camera flow), and check accessibility (44pt touch targets, `accessibilityLabel` on every icon button, `useReducedMotion` on animations).
