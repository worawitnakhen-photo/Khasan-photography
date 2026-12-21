# Khasan Photography — คู่มือติดตั้งภาษาไทย

โปรเจกต์เริ่มต้นเว็บไซต์จริงแบบ Mobile-first มี 3 ส่วน:
- หน้าเว็บไซต์หลัก `/`
- หน้ารายละเอียดแพ็กเกจที่แชร์ลิงก์ได้ เช่น `/p/wedding`, `/p/ordination`, `/p/graduation`
- หน้า Admin `/admin` สำหรับจัดการราคา รายละเอียด และรูปภาพ

## 1) เตรียมบัญชีและโปรเจกต์
1. สมัคร/เข้าสู่ระบบ GitHub และสร้าง Repository ใหม่ชื่อ `khasan-photography`
2. สมัคร/เข้าสู่ระบบ Supabase แล้วสร้าง Project ใหม่
3. ใน Supabase ไปที่ **SQL Editor** แล้วเปิดไฟล์ `supabase/schema.sql` จากโปรเจกต์นี้ คัดลอกทั้งหมดไปวางและกด Run
4. ไปที่ **Project Settings → API** คัดลอก `Project URL` และ `anon public key`
5. ไปที่ **Authentication → Users** แล้วกด Add user เพื่อสร้างบัญชีผู้ดูแล (อย่าเปิด public sign-up)

## 2) ทดลองเปิดบนคอมพิวเตอร์
ต้องติดตั้ง Node.js รุ่น LTS ก่อน จากนั้นเปิด Terminal ในโฟลเดอร์โปรเจกต์ แล้วรัน:

```bash
npm install
```

เปลี่ยนชื่อไฟล์ `.env.example` เป็น `.env` แล้วกรอกค่าจาก Supabase:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

จากนั้นรัน:

```bash
npm run dev
```

เปิด URL ที่ Terminal แสดง (โดยทั่วไปคือ http://localhost:5173)

## 3) อัปโหลดขึ้น GitHub
1. แตกไฟล์ ZIP
2. สร้าง Repository บน GitHub
3. อัปโหลดไฟล์และโฟลเดอร์ทั้งหมดในโปรเจกต์ (ไม่ต้องอัปโหลด `node_modules` หรือ `.env`)
4. Commit การเปลี่ยนแปลง

## 4) เผยแพร่ด้วย Netlify
1. เข้าสู่ Netlify แล้วเลือก **Add new site → Import an existing project**
2. เชื่อม GitHub และเลือก Repository `khasan-photography`
3. Build command: `npm run build`
4. Publish directory: `dist`
5. ก่อน Deploy หรือหลังสร้างไซต์ ไปที่ **Site configuration → Environment variables** แล้วเพิ่ม:
   - `VITE_SUPABASE_URL` = Project URL จาก Supabase
   - `VITE_SUPABASE_ANON_KEY` = anon public key จาก Supabase
6. กด Deploy / Trigger deploy ใหม่เมื่อแก้ Environment Variables

ไฟล์ `netlify.toml` ตั้งค่าให้ลิงก์หน้าแพ็กเกจที่แชร์โดยตรงทำงานได้

## 5) ใช้งาน Admin
เปิด `https://ชื่อเว็บของคุณ.netlify.app/admin` แล้วเข้าสู่ระบบด้วยอีเมล/รหัสผ่านที่สร้างใน Supabase Auth

ในหน้า Admin สามารถ:
- เพิ่มแพ็กเกจและกำหนด slug
- แก้ไขราคาและรายละเอียด
- อัปโหลดรูปภาพปก
- กำหนดรายการสิ่งที่ลูกค้าจะได้รับ
- ซ่อน/เผยแพร่แพ็กเกจ
- เปิดหน้าลูกค้าเพื่อคัดลอก URL ส่งให้ลูกค้า

ตัวอย่างลิงก์:
- `https://ชื่อเว็บของคุณ.netlify.app/p/wedding`
- `https://ชื่อเว็บของคุณ.netlify.app/p/ordination`
- `https://ชื่อเว็บของคุณ.netlify.app/p/graduation`

## หมายเหตุสำคัญด้านความปลอดภัย
- ห้ามนำ `service_role key` ไปใส่ในเว็บไซต์หรือ Environment Variables ที่ขึ้นต้นด้วย `VITE_` เด็ดขาด
- ใช้เฉพาะ `anon public key` คู่กับ Row Level Security ตาม SQL ที่ให้ไว้
- สร้างบัญชี Admin ด้วยตนเองใน Supabase และอย่าเปิดสมัครสมาชิกสาธารณะ
- ก่อนเปิดใช้งานจริง ให้เปลี่ยนราคา ข้อความ ช่องทาง LINE/Facebook และภาพตัวอย่างให้เป็นข้อมูลจริงของ Khasan Photography
- ตัวเลขราคาในข้อมูลเริ่มต้นเป็นเพียงตัวอย่างสำหรับตั้งต้น ไม่ใช่การยืนยันเรตราคาปัจจุบันของร้าน

## โครงสร้างไฟล์
- `src/App.jsx` — หน้าเว็บ หน้าแพ็กเกจ และ Admin
- `src/style.css` — ดีไซน์และ Responsive
- `src/supabase.js` — การเชื่อมต่อ Supabase
- `supabase/schema.sql` — ตาราง ฐานข้อมูล สิทธิ์ และ Storage
- `netlify.toml` — ตั้งค่า deploy และเส้นทาง SPA
