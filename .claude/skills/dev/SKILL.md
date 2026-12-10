---
name: dev
description: เปิด api และ web ในเครื่องแล้วตรวจว่าใช้งานได้ (Start both services locally and verify them.) Use when asked to run or try the app.
---

รายงานเป็นภาษาไทย โฟลเดอร์ `api` และ `web` อยู่ข้างกัน

1. ตรวจว่าพอร์ต 3001 และ 3000 ว่าง ถ้ามีโปรแกรมใช้อยู่ให้แจ้งผู้ใช้ อย่าปิดเอง
2. ตรวจว่ามี `api/.env` และ `web/.env.local` ถ้าไม่มีให้บอกผู้ใช้คัดลอกจาก `.env.example`
3. ถ้ายังไม่มี `node_modules` ให้รัน `pnpm install` และถ้ายังไม่มีฐานข้อมูลให้รัน `pnpm db:setup` ใน `api`
4. รัน `pnpm dev` ใน `api` แบบ background แล้วจึงรันใน `web`
5. เรียกทั้งสองพอร์ตเพื่อยืนยันว่าตอบกลับ แล้วบอก URL และวิธีปิด
