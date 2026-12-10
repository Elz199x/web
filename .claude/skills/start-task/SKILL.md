---
name: start-task
description: เริ่มงานใหม่ อัปเดต main แล้วแตก branch (Start a new task from an up-to-date main.)
disable-model-invocation: true
---

ทำใน repo นี้ และรายงานเป็นภาษาไทย งานที่จะทำ: $ARGUMENTS

1. ดู `git status` ถ้ามีงานค้างให้ถามผู้ใช้ก่อน ห้าม stash หรือลบเอง
2. `git switch main` แล้ว `git pull --ff-only`
3. สร้าง branch ชื่อ `feat/...` หรือ `fix/...` ภาษาอังกฤษแบบ kebab-case
4. อ่านโค้ดที่เกี่ยวข้อง แล้วเสนอแผนสั้นๆ และจุดเสี่ยง
5. ถ้างานกระทบทั้ง api และ web ให้ใช้ skill `cross-repo-change`
