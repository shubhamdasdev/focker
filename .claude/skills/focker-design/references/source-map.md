# Source Map

Use the smallest set of source files that answers the request.

## Canonical Design Surface

- Pencil file: `.claude/skills/focker.pen`
- Project visual system: `pm-docs/design.md`
- Product intent and tone: `pm-docs/brief.md`

## Request-to-Document Map

| Request type | Read first | Read next | Read only if needed |
| --- | --- | --- | --- |
| Mock up a single story | `pm-docs/design.md` | target `S-...md`, then parent `UF-...md` | matching `AE-...md` |
| Revise browse/search/discovery | `pm-docs/design.md` | `pm-docs/epics/E-002-neighborhood-browse-search/UF-003-browse-discover.md` and affected `S-002-*.md` | `E-002.md`, `AE-002.md` |
| Revise listing or AI identification | `pm-docs/design.md` | affected `S-001-*.md` and `UF-002-list-item.md` | `E-001.md`, `AE-001.md` |
| Revise borrow, approval, checkout, or return | `pm-docs/design.md` | affected `S-003-*.md`, `UF-004-request-approval.md`, or `UF-005-checkout-return.md` | `E-003.md`, `AE-003.md` |
| Revise trust, profile, or ratings | `pm-docs/design.md` | affected `S-004-*.md` and `UF-008-rate-trust.md` | `E-004.md`, `AE-004.md` |
| Update tone, hierarchy, or trust emphasis | `pm-docs/brief.md` | `pm-docs/design.md` | relevant story docs |

## Useful Search Patterns

Find a story file:

```bash
rg --files pm-docs/epics | rg '/S-001-004-'
```

Find the flow that names a story:

```bash
rg -n "Stories:.*S-001-004" pm-docs/epics -g 'UF-*.md'
```

Find acceptance docs for an epic:

```bash
rg --files pm-docs/epics | rg '/AE-'
```

## Scope Rules

- Prefer one story or one tightly related screen group per design pass.
- Read the epic file only when the story and flow do not establish the UI well enough.
- Read the brief only when the request affects tone, trust, or product priorities.
