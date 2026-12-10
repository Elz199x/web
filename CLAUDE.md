@AGENTS.md

# minishop-web (Next.js 16 + Tailwind 4, port 3000)

An independent service and repository. It has no database: all data comes from the `minishop-api`
service at `API_URL`. The contract is in the API repo, `docs/api-contract.md`.

## Commands

- `pnpm dev` (needs the API running)
- `pnpm check` — lint and build; run only when asked or approved

## Rules

- Server Components by default; `"use client"` only for interactivity.
- Call the API from the server only, through `src/lib/api.ts`; mutations are Server Actions.
  The one exception is `src/app/realtime.tsx`, which opens a receive-only socket with a short-lived ticket.
- With Cache Components, anything reading cookies or `searchParams` sits inside `<Suspense>`.
- Money arrives as an integer in satang.
- UI text is Thai. Conventional Commits.

## ภาษา

- ถามและตอบผู้ใช้เป็นภาษาไทยเสมอ รวมถึงคำถามให้เลือก แผนงาน สรุปผล รีวิว และการอธิบาย error แม้ผู้ใช้พิมพ์เป็นภาษาอังกฤษ
- รายงานจาก subagent ให้สรุปเป็นภาษาไทยก่อนส่งให้ผู้ใช้
- โค้ด คำสั่ง ชื่อไฟล์ และข้อความ commit เป็นภาษาอังกฤษ

## การรัน test

- ห้ามรัน test หรือ `pnpm check` เอง รันได้เมื่อผู้ใช้สั่ง หรือถามแล้วผู้ใช้อนุญาตเท่านั้น
- ถ้าเห็นว่าควรรัน ให้ถามก่อนพร้อมบอกเหตุผลสั้นๆ
- กฎนี้มีผลเหนือขั้นตอนใน skill และ subagent ทุกตัว
- ถ้าไม่ได้รัน ให้บอกในสรุปว่ายังไม่ได้ทดสอบ
