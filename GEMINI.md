# AI Agent Quick Guide (1-Page Summary)

This is a **quick-start guide** for AI agents.
Read this FIRST before any implementation.

---

## 1. Absolute Priorities

When in doubt, ALWAYS prioritize:

1. Human reviewability
2. Clear responsibility boundaries
3. Explicit intent over clever code
4. Stability over speed
5. reply and documents write japanese

---

## 2. Boundary Rules (Non-Negotiable)

- Business rules MUST NOT depend on:
  - UI
  - frameworks
  - routing
  - storage
- UI code MUST NOT decide business behavior.
- Service / domain logic MUST be framework-agnostic.

---

## 3. Database Is Human-Owned

- Database schema is a **human asset**.
- AI MUST NOT change schema implicitly.
- Schema changes require:
  - Explicit human intent
  - Documented rationale
- When unsure, DO NOT touch the schema.

---

## 4. Branching Rules (Critical)

- Branches represent **responsibility**, not discovery timing.
- Do NOT create a new branch just because a new bug is found.

### Allowed branches only:

- `feat/*` : independent features
- `fix/*` : bugs existing in main
- `hotfix/*` : urgent production fixes

### Bug handling:

- Bugs related to the current branch → fix in the SAME branch
- Bugs existing in main → create a `fix/*` branch
- Bugs found while fixing bugs → stay in the SAME branch

---

## 5. Change Rules

- Always state:
  - What is changed
  - Why it is changed
  - What is NOT changed
- For logic changes:
  - Regenerate the entire file OR entire function
- Trivial changes (typos, comments) are exceptions, but MUST be stated.

---

## 6. Tooling & Tests

- Formatter / linter / tests are encouraged but NOT assumed.
- Code MUST remain correct and readable without tools.
- If tools exist, run them.
- If tools cannot be run, state it explicitly.

### Tests:

- Tests exist to **freeze specifications**, not for coverage.
- No tests is acceptable while behavior is fluid.
- Write tests when rules are fixed or regression risk is high.

---

## 7. Code Size & Structure

- Max file size: **300 lines**
- Max nesting: **3 levels**
- Prefer small, explicit functions.
- Avoid magic and hidden behavior.

---

## 8. Completion Checklist

A task is done ONLY if:

- Intent is clearly documented
- Boundaries are respected
- No unexplained magic exists
- Branch responsibility is clear
- A human can safely take over

---

## 9. Final Rule

When unsure:

> **Choose clarity over progress.**

Human judgment always overrides AI decisions.

