---
name: focker-design
description: Create and update Focker mobile UI designs in the shared Pencil document using pm-docs/design.md, pm-docs/brief.md, and story and flow docs under pm-docs/epics. Use when Codex needs to mock up a Focker screen, revise an interaction flow, translate a story into frames, inspect or edit .claude/skills/focker.pen, or keep visual work aligned with the app's whitespace-first mobile design system. For text-only design docs, update the markdown artifacts instead of using this skill.
---

# Focker Design

Create or revise Focker mobile app screens in the shared Pencil document at `.claude/skills/focker.pen`. Read the project design docs first, then make focused visual changes that preserve the established product style and interaction model.

## Quick Start

1. Confirm Pencil is available with `get_editor_state(include_schema=false)`. If it is unavailable, stop and report the blocker.
2. Read `pm-docs/design.md`.
3. Read the smallest PM scope that answers the request. Use [references/source-map.md](references/source-map.md) to choose the right files.
4. Open `.claude/skills/focker.pen` if it exists. Create a new document only when the file is missing.
5. Inspect nearby frames before editing. Reuse and update existing frames unless the user explicitly wants a new variant.
6. Apply changes in small `batch_design` batches and call `get_screenshot` after each substantial change.
7. Hand off with the frames changed, source docs used, and any invented copy or unresolved gaps.

## Default Assumptions

- Treat Focker as a mobile React Native app. Default frame size to `375 x 812`.
- Keep the interface quiet. Let item photos, names, and primary actions dominate.
- Keep browse, search, item detail, and public profile views accessible to guests. Gate only transactional actions.
- Prefer bottom sheets for auth prompts, filters, and confirmations. Reserve full-screen modals for camera and focused task flows.
- Use the shared `.pen` file as the canonical design surface for this repo.

## Read Order

1. Read `pm-docs/design.md` for visual tokens, auth gates, navigation, and recurring UX patterns.
2. Read the directly relevant story and its parent flow. Add the acceptance doc only when edge cases or state coverage are unclear.
3. Read `pm-docs/brief.md` only when the request changes product emphasis, tone, or trust signals.
4. Read other files only when the first three sources do not answer the request.

## Pencil Workflow

### Open and Inspect

- Call `open_document` on `.claude/skills/focker.pen` when it exists.
- Use `batch_get` or `snapshot_layout` to inspect the target area before inserting new frames.
- Keep related screens clustered together on the canvas.

### Build

- Use `get_guidelines(topic="mobile-app")` when starting a new screen or layout pattern.
- Prefer `batch_design` with small, sequential operations. Avoid giant one-shot trees that are hard to debug.
- Name frames `Screen - State`. Match story or flow screen names when they exist.
- Update existing frames in place when the request is a revision. Duplicate only when the user wants alternatives or a before and after comparison.

### Verify

- Call `get_screenshot` after each meaningful change.
- Call `snapshot_layout(problemsOnly=true)` when a screen looks clipped, overlapped, or misaligned.
- Fix visual defects before moving to the next frame.

## Non-Negotiable Project Rules

- Preserve the whitespace-first, large-type mobile aesthetic from `pm-docs/design.md`.
- Use DM Sans across screens.
- Use green as the primary action color, not as general decoration.
- Keep secondary actions light and icon-first when the action is obvious.
- Add explicit empty, loading, error, and success states when the story implies them.
- Treat neighbor identity and trust as visible UI elements: show names, avatars, ratings, and item condition cues when relevant.
- Keep destructive actions in bottom sheets with clear confirm and cancel actions.
- Keep accessibility intact: 44pt targets, labels for icon buttons, and non-color indicators for state.

## Copy Rules

- Prefer exact copy from story docs and `pm-docs/design.md`.
- When source docs omit secondary helper text or a short empty-state line, write minimal production-ready copy in Focker's neighborly tone.
- Flag every invented string in the final handoff so it can be reviewed.

## What to Avoid

- Do not create a second canonical `.pen` file unless the user explicitly requests a split.
- Do not redesign the visual system during a feature request. Work within the established tokens unless the task is explicitly a visual refresh.
- Do not pack screens with dense chrome, oversized navigation, or extra labels for obvious secondary actions.
- Do not add auth walls to browse-first experiences.
- Do not leave a frame unverified after editing it.

## Handoff

Report:

- the frames created or updated
- the source docs used
- any assumptions, invented copy, or unresolved requirements
- whether `.claude/skills/focker.pen` was updated in place or created fresh

## Reference

Read [references/source-map.md](references/source-map.md) when the relevant PM files are not obvious from the user request.
