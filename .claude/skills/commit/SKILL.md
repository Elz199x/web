---
name: commit
description: ตรวจ รัน check แล้ว commit และ push repo นี้ (Check, commit and push this repository.)
disable-model-invocation: true
---

ทำในโฟลเดอร์ของ repo นี้เท่านั้น และรายงานเป็นภาษาไทย

1. ดู `git status` และ `git diff` ถ้าไม่มีอะไรเปลี่ยนให้หยุด
2. ถ้ามีไฟล์ลับ (`.env`, key, token) หรือไฟล์ที่ไม่เกี่ยวกับงาน ให้แจ้งและไม่ stage
3. ถามผู้ใช้ก่อนว่าจะรัน `pnpm check` ไหม ถ้ารันแล้วไม่ผ่านให้หยุดและรายงาน ถ้าผู้ใช้ไม่ให้รัน ให้ commit ต่อและระบุว่ายังไม่ได้ทดสอบ
4. Commit แบบ Conventional Commits ภาษาอังกฤษ แยก commit ถ้าเป็นคนละเรื่อง
5. Push branch ปัจจุบัน ห้าม force push ถ้าผู้ใช้ไม่ได้สั่ง
6. สรุป hash, branch และสิ่งที่ขึ้นไป

ข้อความเพิ่มเติมจากผู้ใช้: $ARGUMENTS
