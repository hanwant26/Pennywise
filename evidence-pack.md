# Codex Evidence Pack — Pennywise

## Project

- **Problem:** People who want a quick view of their personal spending need a simple tracker without creating an account.
- **Title:** Pennywise — Know where it goes
- **Start date:** 2026-12-13
- **Owner:** [add your name]
- **Codex account email:** [add the email used for Codex]
- **Workshop attendance date:** [add date]
- **Repository:** [add public GitHub URL after publishing]
- **Runnable release / live URL:** [add after publishing]

## Lifecycle

1. **Understand** — Initial problem framing: freelancers and individuals need a low-friction way to record everyday spending. Assumption to validate: local-only manual entry is useful for an initial version.
2. **Plan** — Build a responsive static web app with no build step. Store records in browser local storage; include monthly totals, categories, removal, clear-data confirmation, and tests for data/calculation logic.
3. **Build** — Implemented the first usable interface in `index.html`, `styles.css`, and `app.js`.
4. **Test** — Added Node's built-in test cases in `test/app.test.js` for monthly totals, invalid stored data, validation, and INR formatting. Record execution results here after running `node --test`.
5. **Review** — Review checklist: keyboard and mobile behavior; empty state; malformed storage; currency rounding; month navigation; privacy claims and external font request. Record findings and fixes here.
6. **Document** — `README.md` contains local run instructions, features, and storage behavior. `AGENTS.md` captures project guardrails and workflow.
7. **Ship** — Pending: create a public GitHub repository, push source and commit history, then publish a static release (for example, GitHub Pages). Add resulting links above.
8. **Automate** — Pending: choose and configure a scheduled task, GitHub Action, or reusable Codex skill. Document what it runs and its result here.

## Codex usage record

Fill this in from the actual Codex session before submission; do not guess model or capability names.

- **Capabilities used:** [record actual capabilities, such as code editing, terminal, review, or browser]
- **Models used:** [record model names from Codex session details]
- **Session/date references:** [add links or notes]

## Submission checklist

- [ ] Public GitHub repository with source, commit history, `AGENTS.md`, and tests
- [ ] Test results recorded
- [ ] Review findings recorded
- [ ] Ship and automation stages completed and documented
- [ ] Codex capabilities and model names recorded from actual session details
- [ ] Public runnable URL/release and setup instructions
- [ ] Personal name, Codex email, and workshop date completed
