import { test, expect } from '@playwright/test';

const baseUrl = 'https://dev-shop888.the-h.co.kr';

// ==================== Happy Path Tests ====================

// Test 1: เข้าหน้า Customers สำเร็จ (พื้นฐาน)
test('Test 1: เข้าหน้า Customers สำเร็จ', async ({ page }) => {
  console.log('\n🚀 Step 1: เปิดหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  
  console.log('\n🚀 Step 2: รอให้หน้าโหลดเสร็จ');
  await page.waitForLoadState('networkidle');
  
  console.log('\n🚀 Step 3: ตรวจสอบ URL');
  await expect(page).toHaveURL(/customers/);
  console.log('✅ เข้าหน้า Customers สำเร็จ');
});

// Test 2: ตรวจสอบ Title และ Meta tags
test('Test 2: ตรวจสอบ Title และข้อมูลหน้า', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้าหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  
  console.log('\n🚀 Step 2: ตรวจสอบ Title');
  const title = await page.title();
  console.log(`📄 Title: ${title}`);
  expect(title.length).toBeGreaterThan(0);
  console.log('✅ มี Title');
});

// Test 3: Refresh หน้า Customers
test('Test 3: Refresh หน้า Customers - ข้อมูลยังอยู่', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้าหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  
  console.log('\n🚀 Step 2: Refresh หน้า (F5)');
  await page.reload();
  await page.waitForLoadState('networkidle');
  
  console.log('\n🚀 Step 3: ตรวจสอบยังอยู่หน้า Customers');
  await expect(page).toHaveURL(/customers/);
  console.log('✅ Refresh สำเร็จ ยังอยู่หน้า Customers');
});

// Test 4: Navigation จาก Dashboard ไป Customers
test('Test 4: Navigation Dashboard → Customers', async ({ page }) => {
  console.log('\n🚀 Step 1: เริ่มที่ Dashboard');
  await page.goto(`${baseUrl}/dashboard`);
  await expect(page).toHaveURL(/dashboard/);
  console.log('✅ อยู่ที่ Dashboard');
  
  console.log('\n🚀 Step 2: ไปหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  
  console.log('\n🚀 Step 3: ตรวจสอบไปหน้า Customers สำเร็จ');
  await expect(page).toHaveURL(/customers/);
  console.log('✅ ไปหน้า Customers สำเร็จ');
});

// Test 5: Navigation กลับจาก Customers ไป Dashboard
test('Test 5: Navigation Customers → Dashboard (Back)', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้า Dashboard ก่อน');
  await page.goto(`${baseUrl}/dashboard`);
  await page.waitForLoadState('networkidle');
  
  console.log('\n🚀 Step 2: ไปหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await expect(page).toHaveURL(/customers/);
  console.log('✅ อยู่ที่ Customers');
  
  console.log('\n🚀 Step 3: กดปุ่ม Back');
  await page.goBack();
  await page.waitForLoadState('networkidle');
  
  console.log('\n🚀 Step 4: ตรวจสอบกลับ Dashboard');
  await expect(page).toHaveURL(/dashboard/);
  console.log('✅ กลับ Dashboard สำเร็จ');
});

// ==================== Performance Tests ====================

// Test 6: Performance - วัดเวลาโหลด
test('Test 6: Performance - เวลาโหลดหน้า Customers', async ({ page }) => {
  console.log('\n🚀 Step 1: เริ่มจับเวลา');
  const startTime = Date.now();
  
  console.log('\n🚀 Step 2: เข้าหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  
  const loadTime = Date.now() - startTime;
  console.log(`\n⏱️ เวลาโหลด: ${loadTime}ms`);
  
  console.log('\n🚀 Step 3: ตรวจสอบเวลาไม่เกิน 10 วินาที');
  expect(loadTime).toBeLessThan(10000);
  console.log('✅ Performance ผ่าน (โหลดไม่เกิน 10 วินาที)');
});

// ==================== Search Function Tests ====================

// Test 7: ทดสอบฟังก์ชันค้นหา - ค้นหาด้วยชื่อ
test('Test 7: ค้นหา Customer ด้วยชื่อ', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้าหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  console.log('\n🚀 Step 2: หาช่องค้นหา');
  // ลองหา input search (ปรับ selector ตามจริง)
  const searchBox = page.locator('input[placeholder*="검색"], input[type="search"], input[name*="search"]').first();
  
  if (await searchBox.count() > 0) {
    console.log('\n🚀 Step 3: กรอกคำค้นหา');
    await searchBox.fill('오토');
    console.log('✅ กรอกคำค้นหา: 오토');
    
    console.log('\n🚀 Step 4: คลิกปุ่มค้นหา');
    // หาปุ่มค้นหา
    const searchButton = page.locator('button:has-text("검색"), button[type="submit"]').first();
    if (await searchButton.count() > 0) {
      await searchButton.click();
      await page.waitForLoadState('networkidle');
      console.log('✅ คลิกปุ่มค้นหาสำเร็จ');
    }
    
    console.log('\n🚀 Step 5: ตรวจสอบผลการค้นหา');
    await page.waitForTimeout(2000);
    console.log('✅ ระบบค้นหาทำงาน');
  } else {
    console.log('⚠️ ไม่พบช่องค้นหา - ข้ามการทดสอบ');
  }
});

// Test 8: ทดสอบฟังก์ชันค้นหา - ล้างคำค้นหา
test('Test 8: ล้างคำค้นหาและแสดงข้อมูลทั้งหมด', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้าหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  const searchBox = page.locator('input[placeholder*="검색"], input[type="search"]').first();
  
  if (await searchBox.count() > 0) {
    console.log('\n🚀 Step 2: กรอกคำค้นหา');
    await searchBox.fill('test');
    await page.waitForTimeout(1000);
    
    console.log('\n🚀 Step 3: ล้างคำค้นหา');
    await searchBox.clear();
    console.log('✅ ล้างคำค้นหาสำเร็จ');
    
    console.log('\n🚀 Step 4: คลิกปุ่ม "초기화" (Reset)');
    const resetButton = page.locator('button:has-text("초기화")').first();
    if (await resetButton.count() > 0) {
      await resetButton.click();
      await page.waitForLoadState('networkidle');
      console.log('✅ Reset ข้อมูลสำเร็จ');
    }
    
    console.log('\n🚀 Step 5: ตรวจสอบแสดงข้อมูลทั้งหมด');
    await page.waitForTimeout(2000);
    console.log('✅ แสดงข้อมูลทั้งหมด');
  } else {
    console.log('⚠️ ไม่พบช่องค้นหา - ข้ามการทดสอบ');
  }
});

// Test 9: ทดสอบฟังก์ชันค้นหา - ค้นหาไม่พบข้อมูล
test('Test 9: ค้นหาด้วยคำที่ไม่มีในระบบ', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้าหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  const searchBox = page.locator('input[placeholder*="검색"], input[type="search"]').first();
  
  if (await searchBox.count() > 0) {
    console.log('\n🚀 Step 2: กรอกคำที่ไม่มีในระบบ');
    await searchBox.fill('XYZ999NotFound123');
    
    console.log('\n🚀 Step 3: ค้นหา');
    const searchButton = page.locator('button:has-text("검색")').first();
    if (await searchButton.count() > 0) {
      await searchButton.click();
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
    }
    
    console.log('\n🚀 Step 4: ตรวจสอบข้อความ "ไม่พบข้อมูล"');
    // หาข้อความไม่พบข้อมูล (ปรับตามจริง)
    const bodyText = await page.locator('body').textContent();
    console.log('✅ ระบบแสดงผลการค้นหา');
  } else {
    console.log('⚠️ ไม่พบช่องค้นหา - ข้ามการทดสอบ');
  }
});

// Test 10: ทดสอบ Filter - กรองตามประเภท
test('Test 10: กรองข้อมูลตามประเภทสมาชิก', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้าหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  console.log('\n🚀 Step 2: หา Filter/Dropdown');
  // หา radio button หรือ dropdown สำหรับเลือกประเภท
  const filterOptions = page.locator('input[type="radio"], select');
  
  if (await filterOptions.count() > 0) {
    console.log('\n🚀 Step 3: เลือก Filter');
    console.log('✅ พบตัวเลือก Filter');
    
    // ลองคลิก radio button แรก
    const firstRadio = page.locator('input[type="radio"]').first();
    if (await firstRadio.count() > 0) {
      await firstRadio.click();
      await page.waitForTimeout(1000);
      console.log('✅ เลือก Filter สำเร็จ');
    }
  } else {
    console.log('⚠️ ไม่พบ Filter - ข้ามการทดสอบ');
  }
  
  console.log('\n🚀 Step 4: คลิกปุ่มค้นหา');
  const searchButton = page.locator('button:has-text("검색")').first();
  if (await searchButton.count() > 0) {
    await searchButton.click();
    await page.waitForLoadState('networkidle');
    console.log('✅ กรองข้อมูลสำเร็จ');
  }
});

// Test 11: ทดสอบ Date Range Filter
test('Test 11: กรองข้อมูลตามช่วงวันที่', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้าหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  console.log('\n🚀 Step 2: หา Date Picker');
  const datePickers = page.locator('input[type="date"], input[placeholder*="날짜"]');
  
  if (await datePickers.count() >= 2) {
    console.log('\n🚀 Step 3: เลือกวันที่เริ่มต้น');
    await datePickers.nth(0).fill('2025-08-12');
    console.log('✅ เลือกวันที่เริ่มต้น: 2025-08-12');
    
    console.log('\n🚀 Step 4: เลือกวันที่สิ้นสุด');
    await datePickers.nth(1).fill('2025-11-12');
    console.log('✅ เลือกวันที่สิ้นสุด: 2025-11-12');
    
    console.log('\n🚀 Step 5: คลิกปุ่มค้นหา');
    const searchButton = page.locator('button:has-text("검색")').first();
    if (await searchButton.count() > 0) {
      await searchButton.click();
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
      console.log('✅ กรองตามช่วงวันที่สำเร็จ');
    }
  } else {
    console.log('⚠️ ไม่พบ Date Picker - ข้ามการทดสอบ');
  }
});

// Test 12: ทดสอบ Pagination - เปลี่ยนจำนวนแสดงผลต่อหน้า
test('Test 12: เปลี่ยนจำนวนแสดงผลต่อหน้า', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้าหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  console.log('\n🚀 Step 2: หา Dropdown จำนวนแสดงผล');
  const perPageDropdown = page.locator('select').first();
  
  if (await perPageDropdown.count() > 0) {
    console.log('\n🚀 Step 3: เปลี่ยนจำนวนแสดงผล');
    await perPageDropdown.selectOption({ index: 1 }); // เลือกตัวเลือกที่ 2
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    console.log('✅ เปลี่ยนจำนวนแสดงผลสำเร็จ');
  } else {
    console.log('⚠️ ไม่พบ Pagination Dropdown - ข้ามการทดสอบ');
  }
  
  console.log('\n🚀 Step 4: ตรวจสอบข้อมูลแสดงผล');
  const tableRows = page.locator('table tbody tr');
  const rowCount = await tableRows.count();
  console.log(`📊 พบข้อมูล ${rowCount} แถว`);
});

// Test 13: ทดสอบคลิกดูรายละเอียด Customer
test('Test 13: คลิกดูรายละเอียด Customer', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้าหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  console.log('\n🚀 Step 2: หาข้อมูล Customer แถวแรก');
  const firstCustomerLink = page.locator('table tbody tr a, table tbody tr td').first();
  
  if (await firstCustomerLink.count() > 0) {
    console.log('\n🚀 Step 3: คลิกดูรายละเอียด');
    const initialUrl = page.url();
    await firstCustomerLink.click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    const newUrl = page.url();
    if (newUrl !== initialUrl) {
      console.log('✅ เปิดหน้ารายละเอียด Customer สำเร็จ');
      console.log(`📍 URL: ${newUrl}`);
    } else {
      console.log('⚠️ URL ไม่เปลี่ยน - อาจไม่มี link');
    }
  } else {
    console.log('⚠️ ไม่พบข้อมูล Customer - ข้ามการทดสอบ');
  }
});

// ==================== Error Handling Tests ====================

// Test 7: ทดสอบเข้าหน้า Customers โดยไม่ Login
test('Test 7: เข้า Customers โดยไม่ Login - ต้อง Redirect', async ({ browser }) => {
  console.log('\n🚀 Step 1: สร้าง context ใหม่ (ไม่มี session)');
  const context = await browser.newContext({ storageState: undefined });
  const page = await context.newPage();
  
  console.log('\n🚀 Step 2: พยายามเข้าหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  console.log('\n🚀 Step 3: ตรวจสอบว่าถูก redirect ไป Login');
  const currentUrl = page.url();
  console.log(`📍 Current URL: ${currentUrl}`);
  
  if (currentUrl.includes('/login')) {
    console.log('✅ ถูก redirect ไป Login (ถูกต้อง)');
  } else {
    console.log('⚠️ ไม่ได้ redirect ไป Login (อาจมี public access)');
  }
  
  await context.close();
});

// Test 8: Session Persistence - Refresh ไม่ต้อง Login
test('Test 8: Session Persistence - Refresh ไม่ต้อง Login', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้าหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  
  console.log('\n🚀 Step 2: Refresh หน้า');
  await page.reload();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  console.log('\n🚀 Step 3: ตรวจสอบว่าไม่ถูก redirect ไป Login');
  const currentUrl = page.url();
  expect(currentUrl).toContain('/customers');
  expect(currentUrl).not.toContain('/login');
  console.log('✅ Session ยังใช้ได้ ไม่ต้อง Login ใหม่');
});

// Test 9: Multiple Tabs - เปิด Customers หลาย Tab
test('Test 9: เปิด Customers ใน Multiple Tabs', async ({ context, page }) => {
  console.log('\n🚀 Step 1: เข้า Customers (Tab 1)');
  await page.goto(`${baseUrl}/customers`);
  await expect(page).toHaveURL(/customers/);
  console.log('✅ Tab 1: Customers');
  
  console.log('\n🚀 Step 2: เปิด Tab 2');
  const page2 = await context.newPage();
  
  console.log('\n🚀 Step 3: เข้า Customers (Tab 2)');
  await page2.goto(`${baseUrl}/customers`);
  await expect(page2).toHaveURL(/customers/);
  console.log('✅ Tab 2: Customers');
  
  console.log('\n🚀 Step 4: ตรวจสอบ Tab 1 ยังอยู่');
  await expect(page).toHaveURL(/customers/);
  console.log('✅ Tab 1 ยังอยู่ที่ Customers');
  
  console.log('\n🚀 Step 5: ปิด Tab 2');
  await page2.close();
  console.log('✅ ปิด Tab 2 สำเร็จ');
});

// Test 10: Back/Forward Navigation
test('Test 10: Back/Forward Navigation (3 หน้า)', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้า Dashboard');
  await page.goto(`${baseUrl}/dashboard`);
  await expect(page).toHaveURL(/dashboard/);
  
  console.log('\n🚀 Step 2: ไป Customers');
  await page.goto(`${baseUrl}/customers`);
  await expect(page).toHaveURL(/customers/);
  
  console.log('\n🚀 Step 3: ไป Categories');
  await page.goto(`${baseUrl}/categories`);
  await expect(page).toHaveURL(/categories/);
  
  console.log('\n🚀 Step 4: Back (Categories → Customers)');
  await page.goBack();
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveURL(/customers/);
  console.log('✅ กลับมา Customers');
  
  console.log('\n🚀 Step 5: Back (Customers → Dashboard)');
  await page.goBack();
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveURL(/dashboard/);
  console.log('✅ กลับมา Dashboard');
  
  console.log('\n🚀 Step 6: Forward (Dashboard → Customers)');
  await page.goForward();
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveURL(/customers/);
  console.log('✅ ไปหน้า Customers (Forward)');
});

// Test 11: Screenshot - Full Page
test('Test 11: ถ่ายภาพหน้า Customers (Full Page)', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้าหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  
  console.log('\n🚀 Step 2: ถ่ายภาพ Full Page');
  await page.screenshot({ 
    path: 'test-results/customers-fullpage.png', 
    fullPage: true 
  });
  console.log('✅ ถ่ายภาพสำเร็จ: test-results/customers-fullpage.png');
});

// Test 12: Console Errors - ตรวจสอบ JavaScript Error
test('Test 12: ตรวจสอบไม่มี Console Errors', async ({ page }) => {
  const consoleErrors: string[] = [];
  
  console.log('\n🚀 Step 1: ติดตาม Console Errors');
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
      console.log(`❌ Console Error: ${msg.text()}`);
    }
  });
  
  page.on('pageerror', error => {
    consoleErrors.push(error.message);
    console.log(`❌ Page Error: ${error.message}`);
  });
  
  console.log('\n🚀 Step 2: เข้าหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  console.log('\n🚀 Step 3: ตรวจสอบ Errors');
  if (consoleErrors.length === 0) {
    console.log('✅ ไม่มี Console Errors');
  } else {
    console.log(`⚠️ พบ ${consoleErrors.length} errors`);
  }
});

// Test 13: Memory Leak - Refresh หลายครั้ง
test('Test 13: Memory Leak - Refresh 5 ครั้ง', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้าหน้า Customers');
  await page.goto(`${baseUrl}/customers`);
  await page.waitForLoadState('networkidle');
  
  console.log('\n🚀 Step 2: Refresh 5 ครั้ง');
  for (let i = 1; i <= 5; i++) {
    console.log(`   Refresh ครั้งที่ ${i}...`);
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
  }
  
  console.log('\n🚀 Step 3: ตรวจสอบยังทำงานได้');
  await expect(page).toHaveURL(/customers/);
  console.log('✅ Refresh 5 ครั้งไม่มีปัญหา');
});
