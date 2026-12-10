---
name: pr-description
description: Write a pull request title and description from the current branch. Use when asked for a PR description.
---

Read `git log main..HEAD` and `git diff main...HEAD`, then write:

- Title in Conventional Commits form
- **Why** — the problem
- **What changed** — behaviour, not a file list
- **How to test** — exact steps
- **Risks** — migrations, breaking changes, follow-ups
