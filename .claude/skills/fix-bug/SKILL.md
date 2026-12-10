---
name: fix-bug
description: Test-first bug fixing workflow. Use when the user reports a bug or wrong behaviour.
---

1. Reproduce the bug. If you cannot, say what you tried and ask for details.
2. Write a test that fails for this bug and ask the user before running it to show the failure.
3. Find the root cause; fix that, not the symptom.
4. Then ask the user before running the test and `pnpm check`.
5. Report cause, fix, and where else the same pattern appears.
