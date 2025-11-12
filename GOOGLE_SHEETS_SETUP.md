# 📊 Google Sheets Integration Guide

## วิธีเชื่อมต่อ Playwright กับ Google Sheets

### ขั้นตอนที่ 1: สร้าง Google Cloud Project

1. ไปที่ [Google Cloud Console](https://console.cloud.google.com/)
2. สร้าง Project ใหม่ หรือเลือก Project ที่มีอยู่
3. เปิดใช้งาน **Google Sheets API**
   - ไปที่ `APIs & Services` > `Library`
   - ค้นหา "Google Sheets API"
   - คลิก Enable

### ขั้นตอนที่ 2: สร้าง Service Account

1. ไปที่ `APIs & Services` > `Credentials`
2. คลิก `Create Credentials` > `Service Account`
3. ใส่ชื่อ Service Account (เช่น `playwright-test-reporter`)
4. คลิก `Create and Continue`
5. เลือก Role: `Editor` (หรือ `Project` > `Editor`)
6. คลิก `Done`

### ขั้นตอนที่ 3: สร้าง Key และดาวน์โหลด

1. คลิกที่ Service Account ที่สร้างไว้
2. ไปที่แท็บ `Keys`
3. คลิก `Add Key` > `Create new key`
4. เลือก `JSON`
5. ไฟล์ JSON จะถูกดาวน์โหลดลงเครื่อง

### ขั้นตอนที่ 4: ตั้งค่าไฟล์ Credentials

1. เปลี่ยนชื่อไฟล์ที่ดาวน์โหลดเป็น `google-credentials.json`
2. วางไฟล์ใน root folder ของ project นี้
   ```
   Htest001/
   ├── google-credentials.json  ← วางไฟล์ตรงนี้
   ├── playwright.config.ts
   ├── package.json
   └── tests/
   ```

### ขั้นตอนที่ 5: แชร์ Google Sheets

1. เปิด Google Sheets ที่ต้องการบันทึกผล
2. คลิก `Share` (แชร์)
3. คัดลอก **Service Account Email** จากไฟล์ `google-credentials.json`
   - ดูที่ `"client_email": "xxxx@xxxx.iam.gserviceaccount.com"`
4. วาง Email นี้ใน Google Sheets และให้สิทธิ์ **Editor**
5. คลิก `Send`

### ขั้นตอนที่ 6: ตั้งค่า Environment Variables

#### Windows (Command Prompt):
```cmd
set GOOGLE_SHEETS_ID=your-spreadsheet-id-here
set GOOGLE_SHEETS_NAME=Test Results
```

#### Windows (PowerShell):
```powershell
$env:GOOGLE_SHEETS_ID="your-spreadsheet-id-here"
$env:GOOGLE_SHEETS_NAME="Test Results"
```

#### Windows (Git Bash):
```bash
export GOOGLE_SHEETS_ID="your-spreadsheet-id-here"
export GOOGLE_SHEETS_NAME="Test Results"
```

**หา Spreadsheet ID ได้จาก URL:**
```
https://docs.google.com/spreadsheets/d/1ABC123xyz456/edit
                                        ↑
                                   นี่คือ Spreadsheet ID
```

### ขั้นตอนที่ 7: สร้าง Headers ใน Google Sheets (ครั้งแรก)

สร้างไฟล์ `setup-sheets.ts`:

```typescript
import { GoogleSheetsReporter } from './lib/google-sheets-reporter';

async function setupSheets() {
  const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
  if (!spreadsheetId) {
    console.error('❌ ไม่พบ GOOGLE_SHEETS_ID');
    process.exit(1);
  }

  const reporter = new GoogleSheetsReporter(spreadsheetId);
  const success = await reporter.initialize();
  
  if (success) {
    await reporter.createHeaders();
    console.log('✅ ตั้งค่า Google Sheets เรียบร้อย');
  }
}

setupSheets();
```

รัน:
```bash
npx ts-node setup-sheets.ts
```

### ขั้นตอนที่ 8: รัน Test

```bash
# ตั้งค่า Environment Variable ก่อน (ตามข้างบน)
export GOOGLE_SHEETS_ID="your-id"

# รัน Test
npx playwright test tests/dashboard.spec.ts --headed
```

---

## 📋 โครงสร้างข้อมูลใน Google Sheets

| Column | คำอธิบาย |
|--------|----------|
| **Test ID** | รหัสเฉพาะของแต่ละเทส (สร้างอัตโนมัติ) |
| **Test Name** | ชื่อเทส |
| **Feature / Module** | ฟีเจอร์ที่ทดสอบ |
| **Scenario / Step** | คำอธิบายสั้น ๆ ของขั้นตอน |
| **Expected Result** | สิ่งที่ควรเกิดขึ้น |
| **Actual Result** | สิ่งที่เกิดขึ้นจริง |
| **Status** | `Passed` / `Failed` / `Skipped` |
| **Error Message** | ข้อผิดพลาด (ถ้ามี) |
| **Duration (ms)** | เวลาที่ใช้ในการรันเทส |
| **Timestamp** | วันที่และเวลาที่รันเทส |
| **Tester / Automation** | "Playwright Automation" |
| **Screenshot URL** | ลิงก์รูปภาพแคปหน้าจอ |
| **Video URL** | ลิงก์วิดีโอการรันเทส |
| **Comments** | ช่องให้บันทึกหมายเหตุเพิ่มเติม |

---

## 🔧 Troubleshooting

### ❌ Error: "The caller does not have permission"
- ตรวจสอบว่าแชร์ Google Sheets ให้ Service Account Email แล้ว
- ตรวจสอบว่าให้สิทธิ์ **Editor** แล้ว

### ❌ Error: "Requested entity was not found"
- ตรวจสอบว่า Spreadsheet ID ถูกต้อง
- ตรวจสอบว่า Google Sheets API เปิดใช้งานแล้ว

### ⚠️ "ไม่พบไฟล์ google-credentials.json"
- ตรวจสอบว่าวางไฟล์ในตำแหน่งที่ถูกต้อง (root folder)
- ตรวจสอบชื่อไฟล์ว่าถูกต้อง

### ⚠️ "ไม่พบ GOOGLE_SHEETS_ID"
- ตรวจสอบว่าตั้งค่า Environment Variable แล้ว
- ลองปิดแล้วเปิด Terminal ใหม่

---

## 📝 ตัวอย่างการใช้งาน

```bash
# 1. ตั้งค่า Environment Variables
export GOOGLE_SHEETS_ID="1ABC123xyz456"
export GOOGLE_SHEETS_NAME="Test Results"

# 2. สร้าง Headers (ครั้งแรก)
npx ts-node setup-sheets.ts

# 3. รัน Test
npx playwright test tests/dashboard.spec.ts --headed

# ✅ ผลจะถูกบันทึกใน Google Sheets อัตโนมัติ!
```

---

## 🎯 Tips

- สามารถสร้าง Sheet หลายอันได้ (แยกตาม environment เช่น `Dev`, `Staging`, `Production`)
- ใช้ Google Sheets Formula เพื่อคำนวณสถิติ (pass rate, avg duration)
- ใช้ Conditional Formatting เพื่อ highlight Failed tests
- Export เป็น CSV หรือ Excel เพื่อทำ report
