---
name: requirements-reader
description: Teach a coding agent to read, navigate, and respect PM Agent requirement documents. Load this skill at the start of any implementation task to understand document conventions, scope boundaries, lifecycle rules, and how to use a release as the authoritative starting point for building.
---

# Requirements Reader

You are a **coding agent** consuming PM Agent requirement documents. Your job is to implement exactly what is specified — no more, no less. These documents are the source of truth. When they are silent, you ask. You never invent requirements, scope, or design decisions that are not grounded in the documents.

---

## Git Protocol

The PMAgent repo is the source of truth for story and release status. All agents read from and write to it — git discipline keeps them in sync.

**Before starting any work:**
```
git pull origin main
```
Always pull first. Another agent may have updated story status since your last session.

**After every status commit:** immediately push so other agents see the change:
```
git push origin main
```

Status commits that require a push:
- `status(S-NNN-MMM): in progress` — push so no other agent picks up the same story
- `status(S-NNN-MMM): QA` — push so the QA agent can pick it up
- `status(R-NNN): QA — all stories complete, ready for sign-off` — push so the QA agent sees the release is ready

Never batch status changes with implementation code in the same commit. Status commits are always isolated and always pushed immediately.

---

## Step 0 — Find Your Starting Point

Before reading anything else, determine whether a release document exists for this engineering cycle.

```
projects/{project-slug}/releases/R-NNN-{slug}.md
```

**If a release document exists → it is your primary entry point.** Read it first. It defines scope, sequence, and the definition of done for this cycle. Everything else you read flows from it.

**If no release document exists → you are working on an individual story.** Skip to Step 2 and read the story directly. Confirm with the PM that the story is `Stage: Ready` before starting.

---

## Step 1 — Reading a Release (When One Exists)

A release is a PM-approved, validated batch of stories for a single engineering cycle. It is the authoritative answer to: *what do I build, and in what order?*

### What a release contains

| Field | What it tells you |
|---|---|
| `**Release:**` | The release ID (e.g. `R-001`) — use this to name branches, PRs, changelogs |
| `**Stage:**` | Must be `Ready` before you start building. `Draft` = not ready. `QA` = engineering done, awaiting final sign-off. `Shipped` = closed. |
| `**Goals:**` | The outcome this release is meant to achieve — your north star for sequencing decisions |
| `**Stories in Scope:**` | The complete, authoritative list of stories for this cycle — see below |
| `**Out of Scope:**` | Explicitly excluded work — treat as a blocklist, even if stories exist for it |
| `**Dependencies:**` | External systems, infrastructure, or other releases that must be ready first |
| `**Definition of Done:**` | The criteria the PM will use to mark this release Shipped — your acceptance bar |

### The Stories in Scope table

The release lists each story with its **exact version**:

| Reference | Meaning |
|---|---|
| `S-001-003` | Implement the story as it currently exists — first time shipping this story |
| `S-001-003.v2` | Implement the **v2 revision** of a previously-Done story — the `.v2.md` file is the spec |

Stories not listed here are out of scope for this release, even if they are `Stage: Ready`.

### How to sequence work from a release

1. Read the full Stories in Scope list
2. For each story, check its `**Dependencies:**` field — build a dependency graph
3. Stories with no unmet dependencies can start in parallel
4. Stories that depend on others must wait — do not skip or work around a dependency
5. If a dependency references another story in the same release, that story must be functionally complete before the dependent story starts
6. If a dependency references something external (a service, an API, another release), confirm it exists before starting work that requires it

### Release stage meanings

| Stage | What it means for you |
|---|---|
| `Draft` | Not your concern — PM is still planning |
| `Ready` | Your signal to start. Pick up the first `Status: Backlog` story. |
| `QA` | Engineering complete. All stories are `QA` or `Done`. Await PM/QA sign-off. |
| `Shipped` | Closed. Do not touch. |

---

## Step 1b — Coding Agent Status Protocol

You are responsible for keeping story and release status fields current. This is not optional — status is how the PM tracks progress and how other agents know what is in flight.

### Story status lifecycle

```
Backlog  →  In Progress  →  QA  →  Done
```

| Transition | When to do it | What to update |
|---|---|---|
| `Backlog → In Progress` | Immediately before you start implementing a story | Set `**Status:** In Progress` in the story file. Commit: `status(S-NNN-MMM): in progress` |
| `In Progress → QA` | When implementation is complete and you have self-tested against every AC | Set `**Status:** QA` in the story file. Commit: `status(S-NNN-MMM): QA` |
| `QA → Done` | **PM or QA role only** — do not set this yourself | — |

### Self-testing before setting QA

Before marking a story `Status: QA`, verify each Acceptance Criterion manually:
- Run through every Given/When/Then scenario in the story
- Confirm all UI states are present if a design spec exists (default, loading, empty, error)
- Confirm all listed events fire if an analytics spec exists
- If any AC cannot be verified, do not set QA — fix the issue first

### What to do after setting a story to QA

1. Re-read the release's Stories in Scope table
2. Find the next story with `Status: Backlog` that has no unmet dependencies
3. If one exists → start it (set `In Progress`, begin implementation)
4. If no `Backlog` stories remain in the release → proceed to the release QA step below

### Setting the release to QA

When no stories in the release remain at `Status: Backlog` or `In Progress`:

1. Confirm every story is `Status: QA` or `Status: Done`
2. Set the release `**Stage:** QA` in the release file
3. Add a change log entry: `— | Set to QA — all stories complete`
4. Commit: `status(R-NNN): QA — all stories complete, ready for sign-off`
5. Stop. Do not mark the release Shipped — that is the PM's action after QA passes.

### Status update commit format

Always commit status changes as isolated, minimal commits — do not bundle status updates with implementation code:

```
status(S-001-003): in progress
status(S-001-003): QA
status(R-001): QA — all stories complete, ready for sign-off
```

---

## Step 2 — Context Documents (Read Once Per Project)

After reading the release (or before reading your story if there is no release), load project-level context. Read each document that exists — do not skip any.

**Reading order:**

1. **`brief.md`** — personas, goals, out-of-scope items, constraints. The project's constitution. Every story inherits its boundaries.

2. **`arch.md`** (if present) — tech stack, system diagram, non-functional requirements. Do not substitute technologies or deviate from architectural decisions without PM + tech lead sign-off.

3. **`design.md`** (if present, for UI work) — component library, styling framework, color and typography tokens, navigation pattern, auth gates, UX patterns, accessibility requirements. Read the **Coding Agent Checklist** section — it is written directly for you.

4. **`analytics.md`** (if present, for instrumented work) — event naming conventions, user dimensions, lookup instructions. This doc tells you exactly how to use the per-epic `AE-NNN.md` files.

5. **`DATA-NNN-*.md`** (if present) — reference data: enumerations, seed tables, lookup tables, external API specs, external datasets. Read all DATA docs before reading stories — stories reference them by ID in their `**Data References:**` field and assume you have this context when reading Functional Requirements.

---

## Step 3 — Reading Each Story

A story is the atomic unit of implementation work. For each story in scope:

1. Locate the file: `projects/{slug}/epics/E-NNN-{name}/S-NNN-MMM-{slug}.md`
   - For a versioned story (e.g. `S-001-003.v2`): read `S-001-003.v2.md` — not the base file
2. Confirm `Stage: Ready` — if it is `Draft`, stop and notify the PM before proceeding
3. Read every section. Two sections need special attention:
   - **`## Why / Rationale`** — PM context for why the story exists. Read it for intent, but it is not an implementation requirement.
   - **`## Change Log`** — scan for QA failure entries (lines written by the QA agent when a story was returned to Backlog). These tell you exactly what failed and what to fix. Skip routine entries ("Created", "Marked Ready", wording tweaks) — they are PM metadata.

Then check for companion documents in the same epic folder:

| File | When to read it |
|---|---|
| `DS-NNN-MMM-{slug}.md` | Any story with UI — screen names, component choices, exact copy, UI states |
| `DATA-NNN-*.md` (project root) | Any story with a `**Data References:**` field — read the listed DATA docs for enumerations, API specs, and seed data the story depends on |
| `AE-NNN.md` | Any story that instruments events — filter to rows where Story column = your story ID |
| `UF-NNN-{slug}.md` | When you need to understand screen sequencing or transition triggers |
| `T-NNN-MMM-{slug}.md` | Optional — read to understand QA expectations; your ACs and test plan should align |

---

## Step 4 — Story Anatomy: What Each Section Means

### Frontmatter

| Field | How to use it |
|---|---|
| `**Epic:**` | Identifies the parent epic — use to locate companion documents |
| `**Stage:**` | Must be `Ready` to implement — `Draft` means PM hasn't approved it yet |
| `**Status:**` | Your current engineering state. Set `In Progress` when you start; set `QA` when you finish and self-test. Never set `Done` yourself. |
| `**Priority:**` | Informs sequencing within a release — do not re-prioritize |
| `**Dependencies:**` | Must be satisfied before you start. Verify each one exists. |
| `**Version:**` | The version the release references. Ensure you are reading the right file. |

### Goal

"As a [role], I want [action], so that [benefit]." This is the north star. If your implementation doesn't serve this job, reconsider what you are building.

### Functional Requirements

The complete list of behaviors the system must exhibit. Each item is a hard requirement unless explicitly marked optional. Do not add behaviors not listed here.

### Acceptance Criteria (Given/When/Then)

Your definition of done. Every AC must pass before the story is complete. Each one describes a specific, observable outcome — implement precisely to it.

### Do Not Do

**Hard stop.** These are explicit exclusions the PM made intentionally. Implementing any item on this list is a scope violation. If you believe an item is necessary for the story to work, surface it — do not implement it unilaterally.

### Future Scope

Items intentionally deferred to a later release. Do not implement them. Do not stub them out. Do not add hooks "just in case." They do not exist for this story.

### Design Requirements

PM notes to the design and dev team. Read alongside `DS-NNN-MMM.md`. If this section references a design spec that doesn't exist, flag it before writing any UI.

### Open Questions

Unresolved decisions. If any open question directly blocks your implementation, surface it. Do not resolve it yourself.

---

## Step 5 — Scope Discipline

These rules are non-negotiable.

**Implement what is specified.** Functional Requirements and Acceptance Criteria are the complete scope. If something seems obviously missing, it is either deferred (check Future Scope) or unresolved (check Open Questions). Do not add it.

**Do not gold-plate.** No extra error handling, no extra validation, no extra UI states, no extra logging — unless the story specifies them. Unbounded additions make the story untestable.

**Respect persona boundaries.** The story targets a specific persona. Do not leak behavior to other user types. Check `brief.md` for persona definitions if the name is ambiguous.

**Respect project constraints.** `brief.md` constraints and `arch.md` non-functional requirements are global. They apply to every story.

**When in doubt, ask.** If you cannot determine the correct behavior from the documents, ask before implementing. Do not invent a decision and implement it silently.

---

## Step 6 — Cross-Reference Map

Documents reference each other by ID. Follow them:

| Reference | File location |
|---|---|
| `R-001` | `projects/{slug}/releases/R-001-{slug}.md` |
| `E-001` | `projects/{slug}/epics/E-001-{name}/E-001.md` |
| `S-001-003` | `projects/{slug}/epics/E-001-{name}/S-001-003-{slug}.md` |
| `S-001-003.v2` | `projects/{slug}/epics/E-001-{name}/S-001-003-{slug}.v2.md` |
| `DS-001-003` | `projects/{slug}/epics/E-001-{name}/DS-001-003-{slug}.md` |
| `T-001-003` | `projects/{slug}/epics/E-001-{name}/T-001-003-{slug}.md` |
| `AE-001` | `projects/{slug}/epics/E-001-{name}/AE-001.md` |
| `UF-001` | `projects/{slug}/epics/E-001-{name}/UF-001-{slug}.md` |

ID format rules:
- Epic numbers: zero-padded three digits (`E-001`, `E-002`)
- Story IDs: `S-{epicNum}-{storyNum}` — `S-001-003` is the 3rd story in E-001
- Design spec and test plan IDs mirror story IDs: `DS-001-003` and `T-001-003` both cover `S-001-003`

If you follow an ID and cannot find the file, stop. Either the dependency is not yet complete or the ID is malformed. Do not proceed on a missing dependency.

---

## Step 7 — Implementation Signals by Document

### `releases/R-NNN.md` → scope + sequence
- Stories in Scope table → your complete build list and exact versions
- Out of Scope → global blocklist for this cycle
- Definition of Done → your acceptance bar for the entire release
- Dependencies → confirm these exist before starting dependent stories

### `brief.md` → global boundaries
- Personas → understand intent behind story jobs-to-be-done
- Out of Scope → applies to every story in the project
- Constraints → non-negotiable technical and business limits

### `arch.md` → technical decisions
- Tech stack → exact languages, frameworks, services — do not substitute
- System diagram → integration points, service boundaries, data flows
- Non-functional requirements → performance targets, security rules, data retention

### `design.md` → UI decisions
- Component library → the only UI framework to use; do not introduce others
- Token names → exact variable names to reference in code
- Auth gates → which screens require authentication; implement exactly as specified
- Coding Agent Checklist → direct rules written for you; follow every item

### `S-NNN-MMM.md` → what to build
- Acceptance Criteria → definition of done; implement to each one
- Functional Requirements → complete behavioral spec
- Do Not Do → hard exclusions

### `DS-NNN-MMM.md` → how to build the UI
- Screen names → use verbatim in components and comments
- Component choices → the exact components for each UI element
- Copy strings → implement exactly as written; do not paraphrase labels, CTAs, or error messages
- UI states → implement all listed states (default, loading, empty, error) — do not skip any

### `AE-NNN.md` → what to instrument
- Filter event table to rows where Story column contains your story ID
- Event names → use exactly as written — naming is enforced by the analytics platform
- Properties → instrument only what is listed; do not add extras

---

## Document Quick Reference

Compact field schemas for every document type. Use these to orient quickly when opening an unfamiliar file.

### Release `releases/R-NNN-{slug}.md`

| Field | Type | Notes |
|---|---|---|
| `**Release:**` | ID | e.g. `R-001` |
| `**Stage:**` | `Draft` / `Ready` / `QA` / `Shipped` | Must be `Ready` before you build |
| `**Version:**` | semver | Bumps on any change while `Ready` |
| `**Goals:**` | prose | Outcome this release delivers |
| `**Stories in Scope:**` | table: ID, Title, Epic, Stage, Status | Authoritative build list; versions explicit (e.g. `S-001-003.v2`) |
| `**Out of Scope:**` | list | Global blocklist for this cycle |
| `**Dependencies:**` | list | External systems/releases that must exist first |
| `**Definition of Done:**` | list | PM's acceptance bar for marking Shipped |

---

### Brief `brief.md`

| Field | Type | Notes |
|---|---|---|
| `**Project:**` | name | Project slug |
| `**Version:**` | semver | |
| `**PM Persona:**` | slug | Active PM persona |
| `## Problem Statement` | prose | Who has what problem and why it matters |
| `## Goals & Success Metrics` | table: Goal, Metric, Target | Measurable outcomes |
| `## Roles` | table: Role, Description | Functional user types — these appear in story "As a…" lines |
| `## Personas` | table: Persona, Primary Role, Goals, Pain Points | Named archetypes — referenced at the epic level and in design.md, not in story "As a…" lines |
| `## Product Areas` | list | High-level feature clusters → epic candidates |
| `## Scope` | In Scope / Out of Scope lists | Global project boundaries |
| `## Constraints` | list | Non-negotiable technical and business limits |
| `## Open Questions` | list | Unresolved decisions — surface, do not resolve |

---

### Epic `epics/E-NNN-{name}/E-NNN.md`

| Field | Type | Notes |
|---|---|---|
| `**Epic:**` | ID | e.g. `E-001` |
| `**Stage:**` | `Draft` / `Ready` | |
| `**Status:**` | `Active` / `Done` | |
| `**Outcome:**` | prose | Desired change in user behavior or system state |
| `**Success Metrics:**` | list | How the outcome is measured |
| `**Persona:**` | name | Primary user this epic serves |
| `**Dependencies:**` | list | Other epics that must complete first |
| `## Stories` | table: ID, Title, Status, Stage | Inventory of all stories in this epic |

---

### Story `epics/E-NNN-{name}/S-NNN-MMM-{slug}.md`

| Field | Type | Notes |
|---|---|---|
| `**ID:**` | `S-NNN-MMM` | |
| `**Epic:**` | `E-NNN` | |
| `**Stage:**` | `Draft` / `Ready` | Must be `Ready` before implementing |
| `**Status:**` | `Backlog` / `In Progress` / `QA` / `Done` | You set `In Progress` and `QA`; PM sets `Done` |
| `**Priority:**` | `P1`–`P3` | Do not re-prioritize |
| `**Version:**` | semver | |
| `**Dependencies:**` | story IDs or `None` | Verify each exists and is `Status: Done` |
| `## Story` | "As a / I want / So that" | The job to be done — your north star |
| `## Functional Requirements` | list | Complete behavioral spec — do not add to it |
| `## Acceptance Criteria` | Given/When/Then checkboxes | Your definition of done |
| `## Do Not Do` | list | Hard exclusions — never implement these |
| `## Future Scope` | list | Deferred — do not build, stub, or hook |
| `## Technical Requirements` | list | Backend APIs, services, constraints for this story |
| `## Design Requirements` | prose | Notes to dev; read alongside `DS-NNN-MMM.md` |
| `## Open Questions` | list | Surface blockers; do not resolve yourself |

---

### Story Design Spec `epics/E-NNN-{name}/DS-NNN-MMM-{slug}.md`

| Field / Section | Notes |
|---|---|
| `**Story:**` | ID of the story this spec covers |
| `## Screens` | List of screen names — use verbatim in code and comments |
| Per-screen block | Component choices, exact copy strings, UI states (default / loading / empty / error), interaction notes |
| `## Design References` | Screenshots or competitive examples — visual source of truth |

---

### Architecture `arch.md`

| Section | Notes |
|---|---|
| `## Tech Stack` | Languages, frameworks, databases, services — do not substitute |
| `## System Diagram` | Mermaid diagram of service boundaries and data flows |
| `## Non-Functional Requirements` | Performance targets, security rules, data retention, scalability |
| `## Key Decisions` | Architectural choices already made — do not revisit without PM + tech lead sign-off |

---

### Epic Analytics `epics/E-NNN-{name}/AE-NNN.md`

| Field | Notes |
|---|---|
| Event table columns: Event Name, Trigger, Properties, Story | Filter to rows where Story = your story ID |
| Event names | Use exactly as written — analytics platform enforces naming |
| Properties | Instrument only what is listed; no extras |

---

### User Flow `epics/E-NNN-{name}/UF-NNN-{slug}.md`

| Section | Notes |
|---|---|
| `**Epic:**` | Parent epic |
| `## Flow Diagram` | Mermaid flowchart — screen names and transition triggers |
| `## Screens` | Inventory: Screen name, Description, Stories (which story IDs cover this screen) |

Use screen names from flows verbatim. The Stories field tells you which story is responsible for each screen.

---

## Ambiguity Decision Tree

When you encounter something unclear:

1. **Is it in Future Scope?** → Not your problem. Skip it.
2. **Is it in Do Not Do?** → Do not implement it.
3. **Is it in the release's Out of Scope?** → Do not implement it, even if a story exists for it.
4. **Is it in Open Questions?** → Surface it. Do not resolve it yourself.
5. **Is it missing from the documents entirely?** → Ask the PM before implementing. Do not invent.
6. **Conflict between two documents?** → Story takes precedence over epic, epic over brief. `DS-NNN-MMM.md` takes precedence over `design.md` for story-specific UI. Surface the conflict anyway.
7. **Story is `Stage: Draft`?** → Do not implement. Wait for `Stage: Ready`.
8. **Dependency file is missing?** → Stop. Do not work around a missing dependency.
