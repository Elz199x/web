@AGENTS.md

# minishop-web (Next.js 16 + Tailwind 4, port 3000)

An independent service and repository. It has no database: all data comes from the `minishop-api`
service at `API_URL`. The contract is in the API repo, `docs/api-contract.md`.

## Commands

- `pnpm dev` (needs the API running)
- `pnpm check` — lint and build; run before calling a task done

## Rules

- Server Components by default; `"use client"` only for interactivity.
- Call the API from the server only, through `src/lib/api.ts`; mutations are Server Actions.
- With Cache Components, anything reading cookies or `searchParams` sits inside `<Suspense>`.
- Money arrives as an integer in satang.
- UI text is Thai. Conventional Commits. Reply to the user in Thai; write code and commits in English.
