---
name: validate-requirements
description: Validate PM Agent requirement documents (briefs, epics, stories, flows) against quality standards and referential integrity. Supports a deep conflict detection pass that checks for semantic contradictions across documents. Use before committing, when auditing a project, or when a coding agent needs to confirm a story is implementation-ready.
---

# Validate Requirements

Two validation modes:

- **Standard** — document quality + referential integrity. Run before every commit.
- **Deep** — adds cross-document conflict detection. Run when auditing a project or before a major handoff.

A document **PASSES** if every applicable item is satisfied.
A document **FAILS** if any required item is missing, is a placeholder, is malformed, or references a document that does not exist.

---

## Step 0 — Pre-flight: Uncommitted Changes Check

Run this before every validation pass, regardless of mode.

1. Run `git status --short` and filter for modified requirement files under `projects/`
2. For each modified file, run `git diff HEAD <file>` to understand what changed
3. For each modified file, determine its type:
   - **Reference doc** (brief, arch, design, analytics, AE-NNN, T-NNN, TR-NNN) — add a change log row with `—` in the version column summarising what changed. No version bump, no stage revert.
   - **Lifecycle doc with `Stage: Draft`** — add a change log row with `—` in the version column summarising what changed. No version bump.
   - **Lifecycle doc with `Stage: Ready`** — edited while approved. Apply versioning rules:
     1. Bump the minor version (e.g. `1.0 → 1.1`) in the `**Version:**` frontmatter field
     2. Revert `**Stage:**` to `Draft`
     3. Add a change log row with the new version number and a summary of what changed
4. After handling each file, include a **Pre-flight Summary** at the top of the validation report listing every file that had uncommitted changes and what action was taken (change log entry / version bump + reverted to Draft)
5. If no uncommitted changes are found, skip to Step 1 silently

This ensures manual edits made outside the agent conversation are caught and versioned correctly before any downstream action (creating a release, marking a doc Ready, etc.) proceeds.

---

## How to Run — Standard

1. Call `list_documents` for the project to build the full inventory of valid IDs
2. Read the brief to extract canonical role names (from the Roles table) and persona names (from the Personas table)
3. For each document: call `read_document`, identify its type, run the General Rules + type-specific checklists
4. Report findings per document, then a summary

## How to Run — Deep (adds conflict detection)

After completing the standard pass:

5. Read all epics and stories in the project (if not already read)
6. Run the Conflict Detection checks across the full set
7. Report any conflicts found, grouped by conflict type

---

## General Rules

Two categories of documents. Apply the correct rule set:

**Lifecycle docs** (epics, stories, flows, releases) — have a PM approval workflow:
- [ ] No unfilled template placeholders — no text like `[persona]`, `[action]`, `[benefit]`, or table cells containing only spaces
- [ ] **Status** field is present and has a recognized value. Story status values: `Backlog`, `In Progress`, `QA`, `Done`. Release stage values: `Draft`, `Ready`, `QA`, `Shipped`.
- [ ] **Stage** field is present and has a recognized value (`Draft` or `Ready`)
- [ ] **Change Log** has at least one entry
- [ ] **Version** in frontmatter matches the most recent version number in the Change Log (ignoring `—` rows)

**Reference docs** (brief, arch, design, analytics, AE-NNN, T-NNN, TR-NNN) — living context, no approval lifecycle:
- [ ] No unfilled template placeholders
- [ ] **Change Log** has at least one entry
- [ ] **Version** in frontmatter matches the most recent version number in the Change Log (ignoring `—` rows)
- No Stage or Status fields expected — do not flag their absence

---

## Brief Checklist

**Quality**
- [ ] **Roles**: table has at least one defined role. Each row has a Role name and Description filled in — no placeholder text. Role names are short functional labels (guest, member, admin) that could appear verbatim in a story "As a…" line.
- [ ] **Personas**: table has at least one named persona. Each row has Persona name, Primary Role (must match a role in the Roles table), Goals, and Pain Points filled in — no placeholder text. Persona names are specific enough that a designer could sketch their scenario.
- [ ] **Goals & Success Metrics**: at least one goal with a measurable metric and target — no vague language like "users are happy"
- [ ] **Product Areas**: at least one area defined. Areas describe clusters of user value — not features or technical components.
- [ ] **Scope — In Scope**: at least one item listed
- [ ] **Problem Statement**: not a placeholder — describes a real problem, who experiences it, and why it matters

**Referential integrity**
- [ ] Every persona's **Primary Role** value matches a role name in the brief's own Roles table

*(No other referential integrity checks apply — the brief is the root document.)*

---

## Epic Checklist

**Quality**
- [ ] **Outcome**: describes a change in user behavior or system state. Must NOT be phrased as a feature shipped ("We will build X"). Frame as "Users will be able to..." or "The system will enable..."
- [ ] **Success Metric**: at least one metric with a baseline and target. Check: is it something a developer could query from product data on day one? Flag metrics that require external data sources (surveys, App Store, SEO tools) — suggest a product-data equivalent. One or two metrics is normal; three or more suggests the epic is too broad.
- [ ] **Primary Persona**: a named persona archetype, specific enough that a designer could sketch a scenario
- [ ] **Dependencies**: filled in with named epics, systems, or decisions — or explicitly "None". Not vague ("TBD" is not acceptable).

**Referential integrity**
- [ ] The **Primary Persona** name matches a persona defined in the project brief's Personas table
- [ ] Any epic IDs listed in Dependencies exist as actual epic folders in the project
- [ ] Every story file that exists in the epic's folder is listed in the epic's **Stories table** — glob the folder for `S-{epicNum}-*.md` files and cross-check each against the table rows
- [ ] Every story ID in the **Stories table** has a corresponding story file in the epic's folder — no table row pointing to a file that does not exist

---

## Story Checklist

**Quality**
- [ ] **Story**: follows "As a [role], I want [specific action], so that [real outcome]." All three parts filled in with non-placeholder content. The role must be a functional user type from the brief's Roles table — not a persona name.
- [ ] **Goal**: describes a job-to-be-done — what the user is trying to accomplish, not a system action
- [ ] **Why / Rationale**: connects this story to the parent epic's outcome — not generic
- [ ] **Prerequisites**: filled in with user/system state conditions, or explicitly "None"
- [ ] **Functional Requirements**: at least one specific, measurable constraint — not a placeholder. Must describe concrete rules (character limits, size limits, timing constraints, format rules, etc.)
- [ ] **Acceptance Criteria**: at least one testable Given/When/Then criterion — no subjective criteria, no placeholder text
- [ ] **Negative Scenarios**: filled in with failure paths, or explicitly "None" — if present, each scenario must describe a specific failure state and imply what the system should do
- [ ] **Edge Cases**: filled in with boundary conditions, or explicitly "None" — if present, each must describe a specific unusual-but-valid situation
- [ ] **Future Scope**: filled in with deferred items, or explicitly "None"
- [ ] **Do Not Do**: filled in with explicit prohibitions each with a reason, or explicitly "None". Do Not Do is an implementation guardrail scoped to this story — it tells engineers what not to build in this ticket, not what is permanently prohibited from the product. Flag any entry that uses absolute language ("never", "under any circumstances", "always prohibited") unless the prohibition is a genuine product-level constraint — for V1 scoping decisions, the wording should reflect that scope (e.g. "not in this story", "not in V1")
- [ ] **Dependencies**: lists only story IDs in compound format (e.g. S-001-002), or explicitly "None"

**Optional sections** *(only validate if the section is present in the document)*
- [ ] **Technical Requirements** (if present): each entry is a concrete constraint or decision — not a vague preference. Must not duplicate content already in Functional Requirements.
- [ ] **Design Requirements** (if present): each entry describes a UX/visual direction or references inspiration. Image references use valid Markdown syntax (`![caption](url-or-path)`). Must not duplicate Functional Requirements.
- [ ] **Tech vs Design conflict** (if both sections are present): no entry in Technical Requirements contradicts an entry in Design Requirements, and vice versa. Flag any pair where one section prohibits or technically prevents what the other requires. Examples of conflicts: Tech says "no images loaded at runtime" while Design requires a hero image; Tech says "native OS components only" while Design references a custom animation.

**Referential integrity**
- [ ] The **`**Epic:**`** field references an epic ID that exists as an actual epic folder
- [ ] The role named in the **Story** sentence matches a role in the project brief's Roles table
- [ ] Every story ID listed in **Dependencies** exists as an actual story file in the project

---

## Flow Checklist

### Visual Unit Vocabulary

Flow documents use the following prefixes for visual nodes. The prefix used in the Mermaid diagram node label must exactly match the section header in the Screens section — both the prefix and the name.

| Prefix | What it means | Mermaid node? | Screens section entry? |
|--------|---------------|:---:|:---:|
| `Screen:` | Full-page view — pushes onto the navigation stack | Yes | Yes |
| `Overlay:` | Bottom sheet or slide-over — presents over the current screen, dismissable by tapping outside | Yes | Yes |
| `Modal:` | Dialog requiring an explicit action (confirm or cancel) before it closes — cannot be dismissed by tapping outside | Yes | Yes |
| `Popover:` | Small anchored element for a focused confirmation or contextual action | Yes | Yes |
| `Widget:` | Embedded interactive component on a parent screen — not a separate navigation destination | No | Yes |

**Quality**
- [ ] **Mermaid diagram**: uses `flowchart TD`. Every visual node uses one of the recognized prefixes: `Screen:`, `Overlay:`, `Modal:`, `Popover:`. Entry nodes use `([Entry: Description])`. Exit nodes use `([Exit: Description])`. Decision nodes use `{Decision?}`. Edge labels describe user actions or system events — not just "next".
- [ ] **Screens section**: every non-entry/exit visual node in the Mermaid diagram has a matching section header using the exact same prefix and name. Each entry has Purpose, Key content, Primary action, and Transitions filled in.
- [ ] **Widget entries** (if present): each `### Widget: Name` entry has Purpose, Key content, and Transitions filled in. No Mermaid diagram node is required for widgets — they are embedded in parent screens.
- [ ] **Stories Covered**: lists at least one story ID
- [ ] **Exit Points**: both Success and Abandon/Error paths described

**Referential integrity**
- [ ] Every story ID in **Stories Covered** exists as an actual story file in the project
- [ ] Every story ID in individual Screen/Overlay/Modal/Popover/Widget entries' **Stories:** field exists as an actual story file
- [ ] Section headers in the **Screens section** exactly match the node labels in the Mermaid diagram — prefix and name must both match (no name drift, no prefix drift)
- [ ] The **`**Epic:**`** field lists one or more epic IDs, each of which exists as an actual epic folder. Multi-epic flows (`**Epic:** E-002, E-004`) are valid when a user journey genuinely spans multiple epics.

---

## Release Checklist

**Quality**
- [ ] **Goal**: filled in — describes what this release delivers to users, not a list of features
- [ ] **Stories table**: at least one story listed with ID, Title, Epic, Stage, and Status columns filled in

**Referential integrity**
- [ ] Every story ID in the Stories table exists as an actual story file in the project

**Stage-specific rules**
- [ ] `Stage: Draft` — a planning queue. No story stage requirements. Story IDs must exist but can be any stage. Freely editable.
- [ ] `Stage: Ready` — engineering commitment. All listed stories must be `Stage: Ready`. All story dependencies must be either in this release or `Status: Done`. Cannot be marked Ready if any of these checks fail.
- [ ] `Stage: QA` — all listed stories must be `Status: QA` or `Status: Done`. No stories may be `Status: Backlog` or `Status: In Progress`. Set by the coding agent when engineering is complete.
- [ ] `Stage: Shipped` — all listed stories must be `Status: Done`. Releases may reference primary files (`S-001-003`) or version files (`S-001-003.v2`) — each referenced file must exist and be `Status: Done`. A release may mix both.

---

## Design Brief Checklist

*Apply when `design.md` exists in the project.*

**Quality**
- [ ] **Design Philosophy**: at least one principle present; no placeholder text (`{e.g., ...}` or `{persona}`)
- [ ] **Visual Language**: token table has values — no rows with only placeholder text
- [ ] **Component Library**: at least one row has a concrete decision (not all rows marked TBD)
- [ ] **Auth Gates**: section contains either (a) a "No authentication" declaration, or (b) a populated table with at least one row that has an Auth Required value and a filled Rationale. Fail if the section is empty, contains only placeholder text, or is missing entirely.
- [ ] **For Coding Agents**: section is present. If the Auth Gates section declares "No authentication", the checklist must have 3 items (component library, UX patterns, accessibility) — the auth check item must not appear. If auth exists, all 4 items must be present.
- [ ] **Change Log**: at least one entry

---

## Reference Data Checklist

*Apply for each `DATA-NNN-*.md` file found in the project.*

**Quality**
- [ ] **`**Type:**`** is one of the six valid values: `Enumeration`, `Seed Data`, `Lookup Table`, `Calculated`, `External API`, `External Dataset` — no free-form type names
- [ ] **`## Description`**: filled in — not a placeholder. Explains what the data is, why it exists, and what decisions it encodes.
- [ ] **`## Consumed By`**: at least one row — every DATA doc must be referenced by at least one story. Orphan DATA docs (nothing consumes them) should be flagged for removal.
- [ ] **`## Source`**: documents where the data came from — no "TBD" or empty source. For External API: base URL, auth method, rate limit, caching, and fallback are all present. For External Dataset: source URL, license, and load method are present. For Calculated: inputs, methodology, and recalculation trigger are present.
- [ ] **`## Values / Schema`**: contains actual data or a schema description — not a placeholder or "to be defined"
- [ ] **`## Loading / Integration Notes`**: present and tells coding agents how to use the data
- [ ] No placeholder values remain — no `{e.g., ...}` or unfilled template cells
- [ ] **Change Log**: at least one entry

**Referential integrity**
- [ ] Every story ID in `## Consumed By` exists as an actual story file in the project
- [ ] Every story that has a `**Data References:**` frontmatter field: each listed DATA ID (`DATA-NNN`) has a corresponding `DATA-NNN-*.md` file at the project root — no dangling references

---

## Story Design Spec Checklist

*Apply for each `DS-NNN-NNN.md` file found in the project.*

**Quality**
- [ ] **Story** field in frontmatter: references a real story ID (e.g. `S-001-003`)
- [ ] **Flow** field in frontmatter: references a real flow ID if present, or is omitted — not a placeholder
- [ ] **Visual units**: at least one visual unit section present — `### Screen:`, `### Overlay:`, `### Modal:`, `### Popover:`, or `### Widget:`
- [ ] **Visual unit names**: every visual unit name exactly matches the corresponding entry in the referenced flow's Screens section (prefix + name) — no name drift, no prefix drift
- [ ] **Components table**: at least one row; component names match those defined in `design.md` — no free-form descriptions or names not present in the project's component library
- [ ] **Copy table**: values are exact strings, not descriptions of strings ("Send Request" not "a submit label")
- [ ] **States**: default and loading states are described for every screen; empty and error states present where applicable
- [ ] **For Coding Agents**: section is present
- [ ] **Change Log**: at least one entry
- [ ] No placeholder values remain — no `{e.g., ...}`, `NNN`, or unfilled template cells

**Referential integrity**
- [ ] The **Story** ID in frontmatter exists as an actual story file in the project
- [ ] The **Flow** ID in frontmatter (if present) exists as an actual flow file in the project
- [ ] Every visual unit name listed matches an entry in the flow's Screens section exactly (prefix + name)

---

## Conflict Detection (Deep only)

Read all epics and stories in the project, then check for the following. For each conflict found, quote the specific text from each document involved.

**Flow vs. design.md conflicts** *(only run if `design.md` exists)*
- [ ] If the Auth Gates section declares "No authentication" — verify no flow contains a login redirect or auth check node. A public app's flows must be fully traversable without an account.
- [ ] If auth exists — for every action in the Auth Gates table marked `Auth Required: No`: verify no flow requires a login redirect to reach that action. For every action marked `Auth Required: Yes`: verify every flow that includes that action shows an auth redirect path. A gated action reachable without login, or an ungated action blocked by login, is a bug.
- [ ] No flow-level UX decision directly contradicts a `design.md` Key UX Patterns or Navigation Patterns rule. Flag contradictions with the specific rule from design.md and the specific node in the flow.
- [ ] When a conflict is found: **design.md wins**. The resolution is to update the flow, not design.md — unless a story's Functional Requirements explicitly override the design.md rule for that interaction, in which case flag it for PM confirmation.

**Story vs. story conflicts**
- [ ] No story's Acceptance Criteria describes a behavior that another story's **Do Not Do** prohibits as a product-level constraint (not a V1 scoping note — distinguish between absolute prohibitions and version-scoped guardrails before flagging)
- [ ] No two stories claim ownership of the same user action or screen interaction
- [ ] No story's **Future Scope** defers something that another story has already committed to delivering in its Acceptance Criteria
- [ ] No circular dependencies — if S-001-001 depends on S-001-002, S-001-002 must not depend (directly or transitively) on S-001-001

**Story vs. epic conflicts**
- [ ] Every story's **Why / Rationale** is consistent with its parent epic's Outcome — no story that would undermine or contradict the epic's stated goal
- [ ] No story's Acceptance Criteria contradicts the parent epic's Success Metric (e.g. an epic targets reducing steps to 3, but a story adds a required step)

**Epic vs. epic conflicts**
- [ ] No two epics claim the same outcome or success metric
- [ ] No two epics have overlapping scope such that the same user behavior change is attributed to both

---

## Reporting Format

**Standard pass** — for each document:
- File path and document type
- **PASS** or **FAIL**
- For failures: each failing item with a brief explanation

**Deep pass** — after the standard results, add a **Conflicts** section:
- Group by conflict type
- For each conflict: name both documents, quote the specific conflicting text, suggest which should take precedence or how to resolve

**Summary line** (always):
> X of Y documents passed. Broken references: N. Conflicts found: N. (deep only)
