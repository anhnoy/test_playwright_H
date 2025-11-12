# 🎯 Playwright Project Setup Guide

## 📦 ฟีเจอร์ที่เปิดใช้งาน:

### ✅ 1. Video Recording
- บันทึกวิดีโอทุกเทส (ทั้งผ่านและไม่ผ่าน)
- ไฟล์: `test-results/[test-name]/video.webm`

### ✅ 2. Screenshot
- ถ่ายภาพเฉพาะเทสที่ไม่ผ่าน
- ไฟล์: `test-results/[test-name]/test-failed-1.png`

### ✅ 3. Trace Viewer
- บันทึก trace เมื่อ retry
- ดู: `npx playwright show-trace trace.zip`

### ✅ 4. Slow Motion
- ช้าลง 1 วินาทีต่อ action
- เปลี่ยนได้ใน `playwright.config.ts` → `slowMo`

### ✅ 5. HTML Report
- รายงานผลลัพธ์แบบสวยงาม
- ดู: `npx playwright show-report`

### ✅ 6. Authentication State
- Login ครั้งเดียว + บันทึก session
- ไม่ต้องกรอก OTP ทุกครั้ง

---

## 🚀 คำสั่งที่ใช้บ่อย:

### 📝 สร้าง Test ด้วย Codegen
```bash
npx playwright codegen https://dev-shop888.the-h.co.kr/login
```

### 🔐 Setup Authentication (Login + OTP)
```bash
npx playwright test tests/auth.setup.ts --headed
```
**ขั้นตอน:**
1. กรอก OTP ด้วยมือ
2. รอจนเข้าหน้า Dashboard/Categories
3. กด Resume
4. Session ถูกบันทึก

### ▶️ รัน Test
```bash
# รันทุก test
npx playwright test

# รันเฉพาะไฟล์
npx playwright test tests/login.spec.ts

# รันแบบเห็นเบราว์เซอร์
npx playwright test --headed

# รันแบบ UI Mode (Interactive)
npx playwright test --ui

# รันแบบ Debug (หยุดทีละ step)
npx playwright test --debug
```

### 📊 ดูผลลัพธ์
```bash
# HTML Report
npx playwright show-report

# Trace Viewer
npx playwright show-trace test-results/[test-name]/trace.zip
```

### 🧹 ทำความสะอาด
```bash
# ลบ test results และ reports
rm -rf test-results playwright-report

# ลบ auth session
rm -f playwright/.auth/user.json
```

---

## 📁 โครงสร้างไฟล์:

```
Htest001/
├── tests/
│   ├── auth.setup.ts          # Setup authentication
│   ├── login.spec.ts          # Test login
│   ├── dashboard.spec.ts      # Test dashboard
│   ├── categories.spec.ts     # Test categories
│   └── example.spec.ts        # Example test
├── playwright/.auth/
│   └── user.json              # Authentication session
├── test-results/              # Test results (video, screenshots, trace)
├── playwright-report/         # HTML report
├── playwright.config.ts       # Configuration
└── package.json
```

---

## ⚙️ Configuration (playwright.config.ts)

### เปลี่ยนความเร็ว:
```typescript
slowMo: 500   // ช้านิดหน่อย
slowMo: 1000  // ช้าพอดี ✅ ตั้งไว้
slowMo: 2000  // ช้ามาก
```

### เปลี่ยนการบันทึกวิดีโอ:
```typescript
video: 'on'                  // ทุกเทส ✅ ตั้งไว้
video: 'retain-on-failure'   // เฉพาะไม่ผ่าน
video: 'off'                 // ไม่บันทึก
```

### เปลี่ยนการถ่ายภาพ:
```typescript
screenshot: 'on'                // ทุกเทส
screenshot: 'only-on-failure'   // เฉพาะไม่ผ่าน ✅ ตั้งไว้
screenshot: 'off'               // ไม่ถ่าย
```

---

## 🎓 เทคนิคขั้นสูง:

### 1. Mock API Response
```typescript
await page.route('**/api/users', route => route.fulfill({
  status: 200,
  body: JSON.stringify([{ id: 1, name: 'Test User' }])
}));
```

### 2. Block Requests (เช่น ads, analytics)
```typescript
await page.route('**/*.{png,jpg,jpeg}', route => route.abort());
```

### 3. Performance Testing
```typescript
const startTime = Date.now();
await page.goto('https://example.com');
const loadTime = Date.now() - startTime;
expect(loadTime).toBeLessThan(3000);
```

### 4. Mobile Testing
```typescript
await page.setViewportSize({ width: 375, height: 667 });
```

### 5. Multiple Tabs
```typescript
const newPage = await context.newPage();
await newPage.goto('https://example.com');
```

---

## 🐛 Troubleshooting:

### Session หมดอายุ
```bash
# ลบ session เก่า
rm -f playwright/.auth/user.json

# Setup ใหม่
npx playwright test tests/auth.setup.ts --headed
```

### Test ช้าเกินไป
```typescript
// ลด slowMo ใน playwright.config.ts
slowMo: 500 // หรือ 0
```

### ต้องการ Debug
```bash
npx playwright test --debug
```

---

## 📚 Resources:

- [Playwright Docs](https://playwright.dev)
- [Trace Viewer](https://playwright.dev/docs/trace-viewer)
- [Authentication](https://playwright.dev/docs/auth)
- [Best Practices](https://playwright.dev/docs/best-practices)

---

**🎉 Happy Testing!**
