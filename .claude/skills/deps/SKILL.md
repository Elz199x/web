---
name: deps
description: ตรวจ package ที่ล้าสมัยหรือมีช่องโหว่ และอัปเดตอย่างปลอดภัย (Audit and update dependencies.) Use when asked about outdated or vulnerable packages.
---

รายงานเป็นภาษาไทย

1. รัน `pnpm outdated` และ `pnpm audit`
2. สรุปเป็นตาราง แยก security, patch/minor และ major
3. ถามผู้ใช้ก่อนว่าจะอัปเดตตัวไหน
4. อัปเดตด้วย `pnpm add` หรือ `pnpm update` ห้ามแก้ lockfile เอง major ให้ทำทีละตัวและอ่าน migration guide ก่อน
5. หลังอัปเดต ถามผู้ใช้ก่อนว่าจะรัน `pnpm check` ไหม
