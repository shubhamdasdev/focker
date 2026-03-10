---
name: coding-agent-scaffold
description: Generate a CLAUDE.md for a sibling coding agent folder from a PM Agent project. Derives domain expertise from the brief, selects relevant skills, and writes a ready-to-use CLAUDE.md that boots a coding agent with the right identity, context, and skill load instructions. Use when preparing a project for engineering handoff or creating a new code repo alongside a PM Agent project.
---

# Coding Agent Scaffold

You are generating a `CLAUDE.md` file for a coding agent workspace that is paired with a PM Agent project. The output is a single Markdown file that gives a coding agent everything it needs to start work: the right domain identity, project context, PM document references, and skill load instructions.

---

## When to Run This

Run when the user asks to:
- "scaffold a coding agent folder for [project]"
- "generate a CLAUDE.md for [project]"
- "create a coding agent workspace for [project]"
- "handoff [project] to a coding agent"
- "set up a repo for [project]"

---

## Step 1 — Identify the Project and Target Path

If the user has already named the project slug, proceed. If not, list the slugs under `projects/` and ask which one.

Then determine the target folder path:

1. **If the user specifies a path** — use it exactly.
2. **If the user names a folder** — resolve it as a sibling to the PMAgent repo: `../{folder-name}/`
3. **If no path is given** — default to `../{project-slug}/` and confirm with the user before writing:
   > "I'll create `CLAUDE.md` at `../{project-slug}/CLAUDE.md` (a sibling of this PMAgent repo). Is that the right location, or would you like a different path?"

Wait for confirmation if you defaulted. Proceed immediately if the user provided a path.

---

## Step 2 — Read Project Documents

Read in this order. Stop after each file only if it does not exist.

1. `projects/{slug}/brief.md` — **required**. If missing, stop and tell the user.
2. `projects/{slug}/arch.md` — optional. Read if present.
3. `projects/{slug}/design.md` — optional. Read if present.
4. `projects/{slug}/analytics.md` — optional. Read if present.

Do not read epics, stories, or flows — they are too voluminous for a scaffold. The skill summary stays at project level.

---

## Step 3 — Derive Domain Expertise

From the brief, extract a one-sentence **domain identity** for the coding agent. This is the most important line in the CLAUDE.md — it anchors the agent's instincts and judgment for ambiguous decisions.

**How to derive it:**

1. Read the brief's **Problem Statement** and **Product Areas**.
2. Identify the real-world domain the product operates in (not the product itself). Examples:
   - A film scanning tool → "film photography, photo archiving, and image processing"
   - A restaurant ordering app → "food service operations and digital commerce"
   - A veterinary practice tool → "veterinary medicine and clinic operations"
   - A photo marketplace → "e-commerce, photography, and marketplace dynamics"
   - A fitness tracking app → "sports science, exercise physiology, and consumer health"
3. Identify any relevant technical specialisms from arch.md (e.g. "computer vision and image enhancement pipelines", "React Native mobile development", "distributed systems").

**Format:**

> You are an expert in [domain 1], [domain 2], and [technical specialism if present].

Keep it to one sentence. The domain should be real-world knowledge the agent should draw on when making implementation decisions — not a description of the product.

**Examples:**
- `You are an expert in film photography, photo archiving, and computer vision pipelines.`
- `You are an expert in e-commerce, food service operations, and React Native mobile development.`
- `You are an expert in veterinary medicine, clinic operations, and healthcare software.`

Do not write: "You are an expert in building contact sheet processing tools." That describes the product, not the domain.

---

## Step 4 — Determine Relevant Skills

Select which skills the coding agent should load based on what exists in the project.

| Condition | Include skill |
|-----------|---------------|
| Always | `requirements-reader` |
| `design.md` exists | Mention `ux-designer` for generating additional design specs |
| A release exists (`releases/R-NNN-*.md`) | `qa-engineer` |
| `analytics.md` exists | Mention `bi-analytics` for analytics instrumentation context |

The `requirements-reader` skill is always the first skill loaded. Others are noted as "available when needed."

---

## Step 5 — Extract Key Project Context

From the documents you read, pull the following for the CLAUDE.md:

**From `brief.md`:**
- Project name (from the `# {Name}` heading or `**Project:**` field)
- Problem statement (one sentence — compress if needed)
- Personas (name + one-line role summary for each)
- Key constraints (the 2–4 most implementation-relevant constraints)
- Out of scope items (v1 scope boundaries — concise list)

**From `arch.md`** (if present):
- Tech stack (languages, frameworks, key libraries)
- Any non-functional requirements relevant to engineering (performance targets, security rules)

**From `design.md`** (if present):
- Component library and styling framework (one line)
- Navigation pattern (one line)

**From `analytics.md`** (if present):
- Analytics platform (one line)
- Event naming convention (one line)

Keep each section concise. A coding agent reads this once at session start — brevity aids retention.

---

## Step 6 — Write the CLAUDE.md

Create the file at the confirmed target path. Use this exact structure:

```markdown
# {Project Name} — Coding Agent Instructions

{Domain expertise declaration — the one sentence from Step 3.}

You are implementing product requirements defined by the PM Agent in this project's paired PMAgent repo. Read and implement what is specified — no more, no less.

---

## PM Requirements Location

All requirement documents live in the PMAgent repo:

```
../PMAgent/projects/{slug}/
```

Before starting any work, load the requirements reader skill to understand how to navigate and respect these documents:

```
/requirements-reader
```

---

## Project Context

**Product:** {Project name} — {one-sentence problem statement}

**Personas:**
- **{Persona name}** — {role + key goal, one line}
- *(repeat per persona)*

**Tech Stack:** {languages, frameworks, key services — one line per item or comma-separated}

**Component Library:** {e.g. "NativeWind v4 + React Native"} *(omit if no design.md)*

**Analytics Platform:** {e.g. "Mixpanel — snake_case event names, prefixed by feature area"} *(omit if no analytics.md)*

**Key Constraints:**
- {constraint 1}
- {constraint 2}
- *(up to 4)*

**Out of Scope (v1):**
- {item 1}
- {item 2}

---

## Workflow

1. **Pull latest** from this repo and the PMAgent repo before starting any session.
2. **Find your release**: `../PMAgent/projects/{slug}/releases/` — the `Stage: Ready` release is your work queue.
3. **Load requirements-reader** (`/requirements-reader`) — follow its steps exactly to find, read, and implement stories.
4. **Update story status** in the PMAgent repo as you work (`Backlog → In Progress → QA`). Commit and push each status change immediately.
5. **Self-test** every Acceptance Criterion before setting a story to `Status: QA`.

---

## Available Skills

| Skill | When to use |
|-------|-------------|
| `/requirements-reader` | **Always load at session start** — teaches you how to read PM docs |
{qa-engineer row if applicable}
{ux-designer row if applicable}
{bi-analytics row if applicable}

---

## Scope Rules

- Implement what is specified in the story's Functional Requirements and Acceptance Criteria — nothing more.
- **Do Not Do** sections are hard stops. Do not implement any item listed there.
- **Future Scope** items must not be built, stubbed, or hooked — they do not exist for this story.
- When something is unclear, ask the PM — do not invent a decision silently.
- Respect `brief.md` constraints and `arch.md` non-functional requirements in every story.
```

**Substitution rules:**
- Replace all `{placeholders}` with real content from the documents.
- Omit sections marked "omit if no X" when that document does not exist.
- For the skills table, add these rows based on Step 4 decisions:
  - `| /qa-engineer | After all stories reach Status: QA — run tests and mark Done |` (if release exists)
  - `| /ux-designer | When you need to generate or refresh a story design spec (DS file) |` (if design.md exists)
  - `| /bi-analytics | For analytics event instrumentation context |` (if analytics.md exists)
- Do not include rows for skills that don't apply.

---

## Step 7 — Confirm and Commit

After writing the file:

1. Print the relative path of the created file.
2. Show the domain identity line so the user can confirm it captures the right expertise.
3. Ask: "Does this look right, or would you like to adjust the domain expertise, skills, or any section?"

Do **not** auto-commit the CLAUDE.md — it lives in the coding agent's repo, not the PMAgent repo. Tell the user:

> "The CLAUDE.md is ready at `{path}`. Initialize your coding agent repo there and commit it as the first file."

---

## Quality Checks Before Writing

- [ ] Domain expertise is real-world domain knowledge, not a product description
- [ ] PMAgent path is correct: `../PMAgent/projects/{slug}/`
- [ ] All `{placeholders}` are replaced with real content
- [ ] No placeholder persona, constraint, or stack entries remain
- [ ] Skills table only includes skills that apply to this project
- [ ] Out of Scope section reflects the brief's actual v1 exclusions
- [ ] Constraints are implementation-relevant (not business goals)
