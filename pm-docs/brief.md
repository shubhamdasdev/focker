# Product Brief: Focker

**Version:** 1.0
**Updated:** 2026-02-28
**Project:** focker

---

## Problem Statement

Households accumulate tools, specialty equipment, and event goods that sit unused in garages and basements for most of the year. When neighbors need these items they buy them (expensive, adds clutter), rent them (inconvenient, costly), or go without — while the exact item they need exists two streets away. The barrier is two-sided: owners don't want the effort of listing items, and borrowers don't know what's available nearby. Focker eliminates both barriers by making item discovery effortless for lenders and neighborhood browsing frictionless for borrowers.

## Goals & Success Metrics

| Goal | Metric | Target |
|------|--------|--------|
| Drive item listings | Avg items listed per active user | 5+ within 30 days of signup |
| Activate lending | % of listed items borrowed at least once | 40% within 90 days |
| Grow neighborhood density | % of households in a neighborhood with at least one listed item | 25% within 6 months of neighborhood launch |
| Retain both sides | 30-day retention for users who complete first borrow or lend | 60% |

## Personas

| Persona | Role | Context | Goals | Pain Points |
|---------|------|---------|-------|-------------|
| Lender | Neighbor who has items to offer | Homeowner with tools, equipment, and event gear sitting unused in garage or basement; open to lending but won't invest time in manual listing | List items with minimal effort; trust that items come back in good condition | Listing feels like too much work; worried about damage or items not being returned; doesn't want awkward neighbor interactions |
| Borrower | Neighbor who needs an item temporarily | Has a one-off need (project, event, repair) and doesn't want to buy something they'll use once | Find the right item nearby quickly; complete the borrow without friction or awkwardness | Doesn't know what neighbors have; unsure of the etiquette; no easy way to search or request |

## Product Areas

| Area | Description |
|------|-------------|
| Item Listing & AI Identification | Users photograph items and the app automatically identifies, describes, categorizes, and scores each item for borrowability and estimated value |
| Neighborhood Browse & Search | Users browse and search items available within their defined neighborhood, filtered by category, availability, and proximity |
| Borrow & Return Management | A lightweight checkout flow with photo documentation at handoff and return, automatically tracking item status and condition |
| Trust & Community | Neighbor profiles, lending history, and ratings that build confidence on both sides of a transaction |

## Scope

### In Scope

- Mobile-first app (photo-based workflows require camera access)
- AI-powered item identification from photos — auto-name, describe, categorize, and score borrowability
- Borrowability scoring based on item durability, frequency of use, replacement cost, and portability
- Neighborhood definition by address/radius with browsable item map
- Borrow request, lender approval, and checkout with photo documentation
- Return flow with photo check-in and automatic status update
- User profiles with lending/borrowing history and ratings

### Out of Scope

- Payments, deposits, or monetization of individual transactions (v1 is free lending only)
- Delivery or item transport — borrowers collect items in person
- Commercial listings or business inventory
- Long-term rentals or formal lease agreements
- Insurance or damage claims handling

## Constraints

- AI item identification quality depends on photo quality — must gracefully handle poor lighting or ambiguous images
- Neighborhood boundary definition must balance privacy (not exposing exact addresses) with proximity accuracy
- Trust and safety require some form of identity verification before users can borrow — approach TBD
- App store approval timelines if mobile-native
- Privacy regulations around location data and user-generated content

## Open Questions

- Mobile-native (iOS/Android) or cross-platform (React Native / Flutter)?
- How is neighborhood boundary defined — user-drawn, postcode, radius from address?
- What is the identity verification approach — phone number, social login, ID verification?
- Is there a monetization plan for future versions (premium listings, neighborhood subscriptions)?
- How are damage disputes handled when photo evidence is ambiguous?

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
