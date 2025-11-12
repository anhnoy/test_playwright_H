# 🚀 Quick Start: Google Sheets Integration

## ขั้นตอนย่อ (5 นาทีเสร็จ!)

### 1️⃣ ดาวน์โหลด Credentials
- ไปที่ [Google Cloud Console](https://console.cloud.google.com/)
- สร้าง Service Account และดาวน์โหลด JSON key
- เปลี่ยนชื่อเป็น `google-credentials.json`
- วางในโฟลเดอร์นี้

### 2️⃣ แชร์ Google Sheets
- เปิด Google Sheets ของคุณ
- คลิก **Share** (แชร์)
- คัดลอก Email จาก `google-credentials.json` (`client_email`)
- วาง Email และให้สิทธิ์ **Editor**

### 3️⃣ ตั้งค่า Environment Variable

**Git Bash / Terminal:**
```bash
export GOOGLE_SHEETS_ID="your-spreadsheet-id-here"
```

**หา Spreadsheet ID:**
```
https://docs.google.com/spreadsheets/d/1ABC123xyz456/edit
                                        ↑
                                   คือ Spreadsheet ID
```

### 4️⃣ สร้าง Headers ใน Sheet (ครั้งแรก)
```bash
npx ts-node setup-sheets.ts
```

### 5️⃣ รัน Test!
```bash
npx playwright test tests/dashboard.spec.ts --headed
```

✅ **เสร็จแล้ว!** ผลจะถูกบันทึกใน Google Sheets อัตโนมัติ

---

## 📊 ตัวอย่างข้อมูลที่บันทึก

| Test ID | Test Name | Status | Duration | Timestamp |
|---------|-----------|--------|----------|-----------|
| TC123456 | Test 1: เข้าหน้า Dashboard สำเร็จ | ✅ Passed | 2345ms | 12/11/2025 14:30:25 |
| TC789012 | Test 2: ตรวจสอบ Title | ✅ Passed | 1234ms | 12/11/2025 14:30:28 |
| TC345678 | Test 3: Refresh Dashboard | ❌ Failed | 3456ms | 12/11/2025 14:30:31 |

---

## 🆘 ปัญหา?

อ่าน [GOOGLE_SHEETS_SETUP.md](./GOOGLE_SHEETS_SETUP.md) สำหรับคำแนะนำละเอียด
