# บ้านการเงินส่วนตัว

เว็บแอพแบบ static สำหรับจัดการรายรับ รายจ่าย เงินออม ผ่อนของ และหนี้ยืมคืน โดยอ้างอิงโครงจากชีตตัวอย่างที่ให้มา

## จุดเด่น

- ใช้งานได้จากไฟล์ static ธรรมดา เปิดผ่าน browser ได้เลย
- รองรับมือถือและจอใหญ่
- มีข้อมูลตั้งต้นจากชีตตัวอย่างเพื่อใช้เป็นต้นแบบ
- เพิ่ม ลบ และติดตามข้อมูลได้จากหน้าเว็บ
- เก็บข้อมูลไว้ใน `localStorage`
- สำรองข้อมูลออกเป็น JSON และนำกลับเข้าได้

## ไฟล์หลัก

- `index.html` โครงหน้าเว็บ
- `styles.css` งานออกแบบและ responsive layout
- `app.js` logic การคำนวณและการจัดการข้อมูล

## วิธีเปิดใช้งาน

เปิดไฟล์ `index.html` ตรง ๆ ใน browser ได้ทันที หรือจะรันเป็น local server ก็ได้ เช่น

```bash
cd /Users/tem/Tem_Projects/web
python3 -m http.server 4173
```

แล้วเปิด `http://localhost:4173`

## การ deploy

เพราะเป็น static app ล้วน จึงเอาไป deploy บน Netlify, Vercel, GitHub Pages หรือ static hosting อื่น ๆ ได้ทันที

## Google Sheets Sync

รอบนี้เพิ่มโครงสำหรับ sync แบบ live ผ่าน `Google Sheets API + OAuth ใน browser` แล้ว

ไฟล์ที่เกี่ยวข้อง:

- หน้าเว็บมีแถบ `Google Sheets API (OAuth)` ใน Settings สำหรับใส่ `OAuth Client ID`, `Spreadsheet URL/ID`, เชื่อม Google, ดึงข้อมูล และบันทึกข้อมูลกลับขึ้นชีต

### วิธี setup แบบแนะนำ

1. สร้าง `OAuth Client ID` สำหรับ Web application ใน Google Cloud Console
2. เปิดใช้งาน `Google Sheets API`
3. เพิ่ม origin ของเว็บแอพนี้ในรายการ `Authorized JavaScript origins`
4. กลับมาที่หน้า Settings ของเว็บแอพ
5. ใส่ `OAuth Client ID`
6. ใส่ `Spreadsheet URL` หรือ `Spreadsheet ID`
7. กด `บันทึกการตั้งค่า`
8. กด `เชื่อม Google`
9. กด `บันทึกขึ้น Sheets` เพื่อ push ข้อมูลครั้งแรก หรือ `ดึงจาก Sheets` เพื่อโหลดข้อมูลจากชีต

### โครงข้อมูลที่ sync

- `WebApp_Transactions`
- `WebApp_Installments`
- `WebApp_Debts`
- `WebApp_Meta`

แนวทางนี้เหมาะกับเว็บ static ที่ต้องการเชื่อม Google Sheets โดยตรงผ่าน OAuth โดยไม่ต้องผ่าน Apps Script

## หมายเหตุ

โครง `apps-script/Code.gs` ยังอยู่ในโปรเจกต์สำหรับใช้เป็นทางเลือกได้ แต่เวอร์ชันล่าสุดในหน้าเว็บตั้งค่าให้ใช้งาน `Google Sheets API + OAuth` เป็นหลัก
