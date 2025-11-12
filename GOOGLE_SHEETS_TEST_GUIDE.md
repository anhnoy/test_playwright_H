# 📊 วิธีใช้งาน: ดึง Test Cases จาก Google Sheets

## 🎯 วัตถุประสงค์
ระบบนี้ช่วยให้คุณสามารถ:
- เขียน Test Cases ใน Google Sheets
- รัน Test อัตโนมัติจากข้อมูลใน Sheet
- ไม่ต้องแก้โค้ดทุกครั้งที่เพิ่ม test ใหม่

---

## 📋 โครงสร้าง Google Sheets

### Sheet Name: `3.Unit test list`

| Column A | Column B | Column C | Column D | Column E | Column F | Column G | Column H |
|----------|----------|----------|----------|----------|----------|----------|----------|
| **Test ID** | **Test Name** | **Feature** | **Scenario** | **Steps** | **Expected Result** | **URL** | **Selector** |

### ตัวอย่างข้อมูล:

| Test ID | Test Name | Feature | Scenario | Steps | Expected Result | URL | Selector |
|---------|-----------|---------|----------|-------|-----------------|-----|----------|
| TC001 | เข้าหน้า Dashboard | Dashboard | ทดสอบการเข้าหน้า Dashboard | 1. เข้า URL<br>2. รอโหลดเสร็จ | หน้า Dashboard แสดงผลสำเร็จ | https://dev-shop888.the-h.co.kr/dashboard | |
| TC002 | เข้าหน้า Categories | Categories | ทดสอบการเข้าหน้า Categories | 1. เข้า URL<br>2. รอโหลดเสร็จ | หน้า Categories แสดงผลสำเร็จ | https://dev-shop888.the-h.co.kr/categories | |
| TC003 | คลิกปุ่มเพิ่มสินค้า | Products | ทดสอบการคลิกปุ่ม | 1. เข้าหน้า Products<br>2. คลิกปุ่ม Add | แสดงฟอร์มเพิ่มสินค้า | https://dev-shop888.the-h.co.kr/products | button[name="add"] |

---

## 🚀 วิธีใช้งาน

### 1️⃣ เตรียม Google Sheets
1. เปิด Google Sheets: https://docs.google.com/spreadsheets/d/1VZT1Nu1ZSV2PAyobwv9W1T0hHDKeoB2nauVte2u4TWI/edit
2. สร้าง Sheet ชื่อ **"3.Unit test list"** (ถ้ายังไม่มี)
3. สร้าง Header ตามตารางข้างบน (แถว 1)
4. เพิ่มข้อมูล Test Cases (เริ่มแถว 2 เป็นต้นไป)

### 2️⃣ รัน Test
```bash
# รัน test จาก Google Sheets
npx playwright test tests/from-sheets.spec.ts --headed

# รันแบบไม่เปิดเบราว์เซอร์
npx playwright test tests/from-sheets.spec.ts
```

### 3️⃣ ดูผล
- HTML Report จะเปิดอัตโนมัติ
- ผลจะบันทึกลง Sheet **"Test Results"** อัตโนมัติ

---

## 📝 คำอธิบาย Columns

### Test ID
- รหัสเฉพาะของแต่ละ test
- รูปแบบ: `TC001`, `TC002`, etc.

### Test Name
- ชื่อเทส (สั้นๆ กระชับ)
- ตัวอย่าง: "เข้าหน้า Dashboard", "คลิกปุ่มเพิ่มสินค้า"

### Feature / Module
- ชื่อฟีเจอร์หรือโมดูลที่ทดสอบ
- ตัวอย่าง: "Dashboard", "Products", "Categories"

### Scenario
- คำอธิบายสั้นๆ ของสถานการณ์ที่ทดสอบ
- ตัวอย่าง: "ทดสอบการเข้าหน้า Dashboard เมื่อ login สำเร็จ"

### Steps
- ขั้นตอนการทดสอบ (แบ่งเป็นจุด)
- ตัวอย่าง:
  ```
  1. เข้า URL
  2. รอโหลดเสร็จ
  3. ตรวจสอบหน้าจอ
  ```

### Expected Result
- ผลลัพธ์ที่คาดหวัง
- ตัวอย่าง: "หน้า Dashboard แสดงผลสำเร็จ"

### URL
- URL ที่ต้องการเข้าทดสอบ
- ตัวอย่าง: `https://dev-shop888.the-h.co.kr/dashboard`
- **ถ้าเว้นว่างจะใช้ `/dashboard` เป็นค่าเริ่มต้น**

### Selector (ถ้ามี)
- CSS Selector สำหรับหา element
- ตัวอย่าง: `button[name="add"]`, `#username`
- **ใช้สำหรับ test ที่ต้องคลิกหรือกรอกข้อมูล**

---

## 🔧 ปรับแต่ง Test Logic

ถ้าต้องการเพิ่มการทดสอบเฉพาะ เช่น:
- คลิกปุ่ม
- กรอกข้อมูล
- ตรวจสอบข้อความ

แก้ไขไฟล์: `tests/from-sheets.spec.ts`

```typescript
// ตัวอย่าง: ถ้ามี selector ให้คลิก
if (testCase.selector) {
  await page.click(testCase.selector);
  console.log(`🖱️ คลิกที่: ${testCase.selector}`);
}
```

---

## ✅ ข้อดี

1. **ไม่ต้องแก้โค้ด** - เพิ่ม test ใหม่ใน Google Sheets ได้เลย
2. **ทีม QA ใช้งานง่าย** - ไม่ต้องเขียนโค้ด
3. **รัน Test ครั้งเดียว** - รันทุก test ใน Sheet
4. **บันทึกผลอัตโนมัติ** - ผลจะบันทึกลง "Test Results"

---

## 🆘 แก้ปัญหา

### ⚠️ Test ถูก Skip
**สาเหตุ:** ไม่พบข้อมูลใน Sheet "3.Unit test list"

**แก้ไข:**
1. ตรวจสอบชื่อ Sheet ว่าเป็น `3.Unit test list` (ตรงทุกตัวอักษร)
2. ตรวจสอบว่ามีข้อมูลในแถว 2 เป็นต้นไป
3. ตรวจสอบว่าแชร์ Google Sheets ให้ Service Account แล้ว

### ❌ Error: "Unable to parse range"
**สาเหตุ:** ไม่มี Sheet ชื่อ "3.Unit test list"

**แก้ไข:**
1. เปิด Google Sheets
2. คลิก **+** (ล่างซ้าย) เพื่อเพิ่ม Sheet ใหม่
3. คลิกขวา > Rename > ตั้งชื่อ `3.Unit test list`

---

## 📊 ตัวอย่าง Google Sheets

```
| A     | B                    | C          | D                  | E                                | F                          | G                                              | H              |
|-------|----------------------|------------|--------------------|----------------------------------|----------------------------|------------------------------------------------|----------------|
| TC001 | เข้าหน้า Dashboard   | Dashboard  | ทดสอบการเข้าหน้า   | 1. เข้า URL<br>2. รอโหลดเสร็จ   | แสดงหน้า Dashboard สำเร็จ | https://dev-shop888.the-h.co.kr/dashboard      |                |
| TC002 | เข้าหน้า Categories  | Categories | ทดสอบการเข้าหน้า   | 1. เข้า URL<br>2. รอโหลดเสร็จ   | แสดงหน้า Categories สำเร็จ | https://dev-shop888.the-h.co.kr/categories     |                |
| TC003 | Refresh Dashboard    | Dashboard  | ทดสอบการ Refresh  | 1. เข้า URL<br>2. Refresh หน้า | Dashboard ยังคงแสดงอยู่     | https://dev-shop888.the-h.co.kr/dashboard      |                |
```

---

**🎉 เริ่มใช้งานได้เลย! เพิ่มข้อมูลใน Google Sheets แล้วรัน test**

```bash
npx playwright test tests/from-sheets.spec.ts --headed
```
