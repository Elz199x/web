---
name: new-page
description: Add a page or UI feature to this Next.js app. Use for any new route, form or component.
---

1. Read the relevant guide in the installed Next docs (see `AGENTS.md`).
2. Server Component first; fetch through `src/lib/api.ts` inside `<Suspense>`.
3. Handle loading, empty, error and unauthenticated states.
4. Forms use a Server Action with `useActionState`; inputs have labels.
5. Ask the user before running `pnpm check`; open the page in the running app and confirm it works.
