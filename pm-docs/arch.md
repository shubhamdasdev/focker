# Technical Architecture: Focker

**Version:** 3.0
**Updated:** 2026-03-04
**Project:** focker

---

## Tech Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Mobile | React Native (Expo) — managed workflow | iOS + Android from one codebase; NativeWind v4 for styling; Expo Camera + Image Picker for photo workflows |
| Auth | Firebase Authentication — phone OTP | SMS one-time password; React Native Firebase SDK handles token management |
| Database | Cloud Firestore | NoSQL document store; GeoPoint fields + geohash strings power neighbourhood radius queries via `geofire-common` |
| Storage | Firebase Storage | Item photos, checkout/return photos; signed upload URLs; served via Google CDN |
| Backend | Firebase Cloud Functions (Node.js/TypeScript) | Serverless functions for AI orchestration, borrow state machine, push dispatch — same Google project, no separate deployment |
| AI — Item ID | Gemini 2.0 Flash (multimodal) | Photo → name, description, category, borrowability score; Vision API called from Cloud Function; stays within Google ecosystem |
| Push Notifications | Firebase Cloud Messaging (FCM) | Native to Firebase; single integration for iOS and Android |
| Maps | Google Maps SDK + Places API | Neighbourhood map view; Places API handles address → lat/lng on setup |

**Vendors: 1 (Google / Firebase) + Expo for mobile tooling.**

---

## System Design

### Component Overview

- **React Native app** — primary client. Uses `@react-native-firebase` SDK for auth, Firestore reads/writes, Storage uploads, and FCM token registration. Camera workflows for listing photos and checkout/return documentation. Map view powered by React Native Maps + Google Maps SDK.
- **Firebase Authentication** — phone OTP. The SDK manages the session token; Firestore Security Rules reference `request.auth.uid` to enforce ownership at the database layer — no custom auth middleware needed.
- **Cloud Firestore** — document store for all structured data. Items stored with a `GeoPoint` field and a geohash string; `geofire-common` generates geohash range queries for neighbourhood radius browse. Security Rules enforce public reads on browse/item-detail and auth-required writes.
- **Firebase Storage** — stores all photos. The app requests a signed upload URL and uploads directly; reads are served via Google's CDN. Storage Security Rules mirror Firestore: public read for item photos, owner-only write.
- **Firebase Cloud Functions** — three functions cover everything that can't run client-side: (1) `identifyItem` — receives photo URL, calls Gemini 2.0 Flash Vision, writes structured metadata to the item draft document; (2) `borrowAction` — validates state transitions (requested → approved → checked out → returned), updates Firestore, and sends FCM push to the counterparty; (3) `geocodeAddress` — converts user address string to lat/lng + geohash on neighbourhood setup.
- **Gemini 2.0 Flash** — called from `identifyItem` via the Vertex AI SDK (or the Gemini Developer API). Returns item name, description, category, condition, and borrowability score as structured JSON; the function writes it to the item draft for user review before publish.
- **Firebase Cloud Messaging** — push notifications dispatched by `borrowAction` on request/approval/checkout/return events. FCM handles routing to APNs (iOS) and the Android delivery layer.

### Architecture Diagram

```mermaid
graph TD
    App["React Native App\n(Expo + React Native Firebase)"]
    FBAuth["Firebase Auth\n(Phone OTP)"]
    FS[("Cloud Firestore\n+ Security Rules")]
    FBStorage["Firebase Storage\n(Google CDN)"]
    Fn["Cloud Functions\n(identifyItem · borrowAction · geocodeAddress)"]
    Gemini["Gemini 2.0 Flash\n(Vision)"]
    FCM["Firebase Cloud Messaging"]
    Maps["Google Maps SDK\n+ Places API"]

    App -->|"Phone OTP"| FBAuth
    App -->|"Reads / writes (Security Rules)"| FS
    App -->|"Direct upload (signed URL)"| FBStorage
    App -->|"Trigger AI ID / state transitions"| Fn
    App -->|"Map + geocode"| Maps
    Fn -->|"Photo URL"| Gemini
    Gemini -->|"Item metadata"| Fn
    Fn -->|"Write metadata / state"| FS
    Fn -->|"Push notification"| FCM
    FCM -->|"Notification (iOS + Android)"| App
    FBStorage -->|"Photo reads (CDN)"| App
```

### What runs client-side vs. server-side

| Operation | Where | Why |
|-----------|-------|-----|
| Browse neighbourhood feed | Client → Firestore (geohash range query) | Public read; Security Rules allow unauthenticated |
| View item detail | Client → Firestore | Public read |
| Create / edit item draft | Client → Firestore | Ownership enforced by Security Rules |
| Upload photo | Client → Storage (signed URL) | Direct upload |
| AI item identification | Cloud Function | Gemini API key stays server-side |
| Approve / decline / checkout / return | Cloud Function | State validation + push dispatch |
| Neighbourhood geocoding | Cloud Function | Maps API key stays server-side |
| Rate neighbor | Client → Firestore | Simple write; Security Rules enforce one rating per completed borrow |

### Cloud Functions (3 total)

| Function | Trigger | Action |
|----------|---------|--------|
| `identifyItem` | HTTPS call from app after photo upload | Call Gemini Vision → write name/description/category/score to item draft |
| `borrowAction` | HTTPS call from app (action: approve/decline/checkout/return) | Validate transition → update request document → send FCM push to counterparty |
| `geocodeAddress` | HTTPS call from app on neighbourhood setup | Google Places API → lat/lng + geohash → write to user document |

### Geo Query Pattern

Firestore does not support native radius queries. Standard approach for MVP:

1. Each item document stores `location: GeoPoint` and `geohash: string`
2. On item create/update, the app (or a Firestore trigger) writes the geohash using `geofire-common`
3. Browse query: `geofire-common.geohashQueryBounds(center, radiusM)` returns geohash range pairs; app runs one Firestore query per range and merges results
4. Results include items in a bounding box slightly larger than the radius — client filters to exact circle

This is a known, documented pattern; at MVP scale (< 10,000 items per neighbourhood) it is fast enough.

---

## Non-Functional Requirements

### Performance

- Neighbourhood feed: geohash range queries with Firestore index on `geohash` — p95 < 500ms at MVP scale
- AI identification: Gemini 2.0 Flash p95 ~3–6s (faster than GPT-4o Vision); Cloud Function timeout set to 60s; app shows full-screen loading state
- Photo reads: served via Google CDN from Firebase Storage

### Scalability

- Firestore and Firebase Storage scale automatically — no provisioning
- Cloud Functions scale to zero (no idle cost) and scale out on demand
- Firebase Spark plan (free) covers development; Blaze (pay-as-you-go) required for Cloud Functions in production — cost at MVP scale is minimal

### Security

- **Public reads**: browse and item detail Security Rules allow unauthenticated reads on `items` and `users/{uid}/public`
- **Authenticated writes**: all writes require `request.auth != null` and `request.auth.uid == resource.data.ownerId`
- **API keys**: Gemini and Google Maps API keys live only in Cloud Function environment variables — never in the app bundle
- User location stored as neighbourhood centroid GeoPoint — exact address never stored
- HTTPS enforced on all Firebase endpoints by default

### Reliability

- Firestore offers 99.999% SLA; Firebase Storage on Google Cloud Storage offers 99.9%
- Photo uploads are resumable via Firebase Storage SDK; item draft document created before upload begins
- Borrow state transitions validated in Cloud Function before Firestore write — no partial state

### Compliance

- Account deletion: Firebase Auth user deletion + Firestore cascade delete (Cloud Function triggered on `auth.user().onDelete()`) + Storage folder cleanup
- User location (neighbourhood centroid) included in deletion cascade
- GDPR / CCPA: deletion function required before regulated-market launch

---

## Open Questions

- **Gemini vs. GPT-4o Vision**: Gemini 2.0 Flash is faster and cheaper; quality on item identification should be validated with a batch of test photos before committing.
- **Geohash precision**: `geohash` string length determines bounding box size — precision 6 (~1.2km cells) is a reasonable starting point for neighbourhood radius queries.
- **Firestore vs. Realtime Database**: Firestore chosen for richer querying; Realtime Database has no geohash query support.

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-03-03 | 1.0 | — | Created — AWS-native stack (ECS/Fargate, RDS, Cognito, S3, CloudFront, FCM) |
| 2026-03-04 | 2.0 | — | Rewritten for MVP lightness — Supabase replaces most AWS services |
| 2026-03-04 | 3.0 | — | Rewritten — full Firebase/Google stack: Firestore, Firebase Auth, Firebase Storage, Cloud Functions, Gemini 2.0 Flash, FCM, Google Maps |
