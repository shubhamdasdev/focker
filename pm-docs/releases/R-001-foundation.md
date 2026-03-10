# Release: Foundation

**ID:** R-001
**Project:** focker
**Status:** Ready
**Stage:** Ready
**Created:** 2026-02-28
**Updated:** 2026-02-28
**Version:** 1.1

---

## Goal

Ship the core identity and item-listing foundation: users can create accounts, log in, photograph and AI-identify items, review a borrowability score, publish listings, manage their inventory, and toggle availability. This release delivers everything a Lender needs to go from zero to a live item catalog — before browse or borrowing is enabled.

## Stories

| ID | Title | Epic | Stage | Status |
|----|-------|------|-------|--------|
| S-001-001 | Onboarding — Create Account & Set Neighborhood | E-001 | Ready | Backlog |
| S-001-007 | Log In (Returning User) | E-001 | Ready | Backlog |
| S-001-002 | Photo Item Identification | E-001 | Ready | Backlog |
| S-001-003 | Borrowability Score | E-001 | Ready | Backlog |
| S-001-004 | Review, Edit, and Publish Listing | E-001 | Ready | Backlog |
| S-001-005 | Mark Item Unavailable | E-001 | Ready | Backlog |
| S-001-006 | Manage Listed Items | E-001 | Ready | Backlog |

## Dependency Map

```
S-001-001 ──► S-001-002 ──► S-001-003 ──► S-001-004 ──► S-001-005 ──► S-001-006
S-001-001 ──► S-001-007
```

All dependencies are contained within this release. No dangling dependencies.

## Out of Scope

Stories in E-002, E-003, and E-004 are explicitly deferred to future releases. Borrowers cannot yet browse or request items — that is intentional. This release validates the listing side of the marketplace before the request/borrow flow is built.

---

## Change Log

| Date | Version | Author | Change |
|------|---------|--------|--------|
| 2026-02-28 | 1.0 | — | Created |
| 2026-03-04 | 1.1 | — | S-001-002 and S-001-003 updated to v1.1 — Dependencies field format corrected |
