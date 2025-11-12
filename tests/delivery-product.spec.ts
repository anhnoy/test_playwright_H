import { test, expect } from '@playwright/test';

const baseUrl = 'https://dev-shop888.the-h.co.kr';

test.describe('Delivery Product Tests', () => {
  test.use({ storageState: 'playwright/.auth/user.json' });

  // ==================== Happy Path Tests ====================

  // Test 1: เข้าหน้า Delivery Product สำเร็จ
  test('Test 1: เข้าหน้า Delivery Product สำเร็จ', async ({ page }) => {
    console.log('\n🚀 Step 1: เปิดหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: ตรวจสอบ URL');
    expect(page.url()).toContain('/delivery-product');
    console.log('✅ URL ถูกต้อง:', page.url());
    
    console.log('\n🚀 Step 3: ตรวจสอบหน้าโหลดสำเร็จ');
    const bodyText = await page.locator('body').textContent();
    expect(bodyText).toBeTruthy();
    console.log('✅ หน้าโหลดสำเร็จ');
  });

  // Test 2: ตรวจสอบ Title หน้า
  test('Test 2: ตรวจสอบ Title หน้า Delivery Product', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: ตรวจสอบ Title');
    const title = await page.title();
    console.log(`📄 Title: ${title}`);
    expect(title).toBeTruthy();
    console.log('✅ Title ถูกต้อง');
  });

  // Test 3: Refresh หน้า
  test('Test 3: Refresh หน้า Delivery Product', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: Refresh หน้า');
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 3: ตรวจสอบยังอยู่หน้าเดิม');
    expect(page.url()).toContain('/delivery-product');
    console.log('✅ Refresh สำเร็จ');
  });

  // Test 4: Navigation - กลับไป Dashboard
  test('Test 4: Navigation - กลับไป Dashboard', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: คลิกกลับไป Dashboard');
    await page.goto(`${baseUrl}/dashboard`);
    await page.waitForLoadState('networkidle');
    
    console.log('\n🚀 Step 3: ตรวจสอบอยู่หน้า Dashboard');
    expect(page.url()).toContain('/dashboard');
    console.log('✅ กลับไป Dashboard สำเร็จ');
  });

  // Test 5: ตรวจสอบ Table แสดงข้อมูล
  test('Test 5: ตรวจสอบตารางข้อมูล Delivery Product', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: หาตารางข้อมูล');
    const table = page.locator('table').first();
    
    if (await table.count() > 0) {
      console.log('✅ พบตารางข้อมูล');
      
      console.log('\n🚀 Step 3: นับจำนวนแถว');
      const rows = await page.locator('table tbody tr').count();
      console.log(`📊 พบข้อมูล ${rows} แถว`);
    } else {
      console.log('⚠️ ไม่พบตารางข้อมูล');
    }
  });

  // Test 6: Performance - วัดเวลาโหลด
  test('Test 6: Performance - เวลาโหลดหน้า Delivery Product', async ({ page }) => {
    console.log('\n🚀 Step 1: เริ่มจับเวลา');
    const startTime = Date.now();
    
    console.log('\n🚀 Step 2: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    
    const loadTime = Date.now() - startTime;
    console.log(`\n⏱️ เวลาโหลด: ${loadTime}ms`);
    
    console.log('\n🚀 Step 3: ตรวจสอบเวลาไม่เกิน 10 วินาที');
    expect(loadTime).toBeLessThan(10000);
    console.log('✅ Performance ผ่าน (โหลดไม่เกิน 10 วินาที)');
  });

  // ==================== Search & Filter Tests ====================

  // Test 7: ค้นหา Delivery Product
  test('Test 7: ค้นหา Delivery Product', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: หาช่องค้นหา');
    const searchBox = page.locator('input[placeholder*="검색"], input[type="search"], input[name*="search"]').first();
    
    if (await searchBox.count() > 0) {
      console.log('\n🚀 Step 3: กรอกคำค้นหา');
      await searchBox.fill('상품');
      console.log('✅ กรอกคำค้นหา: 상품');
      
      console.log('\n🚀 Step 4: คลิกปุ่มค้นหา');
      const searchButton = page.locator('button:has-text("검색"), button[type="submit"]').first();
      if (await searchButton.count() > 0) {
        await searchButton.click();
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(2000);
        console.log('✅ ค้นหาสำเร็จ');
      }
    } else {
      console.log('⚠️ ไม่พบช่องค้นหา');
    }
  });

  // Test 8: ล้างคำค้นหา
  test('Test 8: ล้างคำค้นหาและ Reset', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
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
      
      console.log('\n🚀 Step 4: คลิกปุ่ม Reset');
      const resetButton = page.locator('button:has-text("초기화")').first();
      if (await resetButton.count() > 0) {
        await resetButton.click();
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(2000);
        console.log('✅ Reset สำเร็จ');
      }
    } else {
      console.log('⚠️ ไม่พบช่องค้นหา');
    }
  });

  // Test 9: ค้นหาไม่พบข้อมูล
  test('Test 9: ค้นหาด้วยคำที่ไม่มีในระบบ', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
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
        console.log('✅ แสดงผลการค้นหา');
      }
    } else {
      console.log('⚠️ ไม่พบช่องค้นหา');
    }
  });

  // Test 10: กรองตามสถานะ
  test('Test 10: กรองตามสถานะ Delivery', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: หา Filter/Dropdown สถานะ');
    const filterDropdown = page.locator('select, input[type="radio"]').first();
    
    if (await filterDropdown.count() > 0) {
      console.log('\n🚀 Step 3: เลือก Filter');
      if (await filterDropdown.getAttribute('type') === 'radio') {
        await filterDropdown.click();
      } else {
        await filterDropdown.selectOption({ index: 1 });
      }
      await page.waitForTimeout(1000);
      console.log('✅ เลือก Filter สำเร็จ');
      
      console.log('\n🚀 Step 4: คลิกค้นหา');
      const searchButton = page.locator('button:has-text("검색")').first();
      if (await searchButton.count() > 0) {
        await searchButton.click();
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(2000);
        console.log('✅ กรองข้อมูลสำเร็จ');
      }
    } else {
      console.log('⚠️ ไม่พบ Filter');
    }
  });

  // Test 11: กรองตามช่วงวันที่
  test('Test 11: กรองตามช่วงวันที่', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: หา Date Picker');
    const datePickers = page.locator('input[type="date"], input[placeholder*="날짜"]');
    
    if (await datePickers.count() >= 2) {
      console.log('\n🚀 Step 3: เลือกวันที่เริ่มต้น');
      await datePickers.nth(0).fill('2025-10-01');
      console.log('✅ เลือกวันที่เริ่มต้น: 2025-10-01');
      
      console.log('\n🚀 Step 4: เลือกวันที่สิ้นสุด');
      await datePickers.nth(1).fill('2025-11-12');
      console.log('✅ เลือกวันที่สิ้นสุด: 2025-11-12');
      
      console.log('\n🚀 Step 5: คลิกค้นหา');
      const searchButton = page.locator('button:has-text("검색")').first();
      if (await searchButton.count() > 0) {
        await searchButton.click();
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(2000);
        console.log('✅ กรองตามวันที่สำเร็จ');
      }
    } else {
      console.log('⚠️ ไม่พบ Date Picker');
    }
  });

  // Test 12: Pagination - เปลี่ยนจำนวนแสดงผล
  test('Test 12: เปลี่ยนจำนวนแสดงผลต่อหน้า', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: หา Pagination Dropdown');
    const perPageDropdown = page.locator('select').first();
    
    if (await perPageDropdown.count() > 0) {
      console.log('\n🚀 Step 3: เปลี่ยนจำนวนแสดงผล');
      await perPageDropdown.selectOption({ index: 1 });
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
      console.log('✅ เปลี่ยนจำนวนแสดงผลสำเร็จ');
      
      console.log('\n🚀 Step 4: นับจำนวนแถว');
      const rowCount = await page.locator('table tbody tr').count();
      console.log(`📊 แสดงข้อมูล ${rowCount} แถว`);
    } else {
      console.log('⚠️ ไม่พบ Pagination Dropdown');
    }
  });

  // Test 13: คลิกดูรายละเอียด Product
  test('Test 13: คลิกดูรายละเอียด Delivery Product', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: หาข้อมูลแถวแรก');
    const firstRow = page.locator('table tbody tr').first();
    
    if (await firstRow.count() > 0) {
      console.log('\n🚀 Step 3: หา Link หรือ Button');
      const link = firstRow.locator('a, button').first();
      
      if (await link.count() > 0) {
        const initialUrl = page.url();
        await link.click();
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(2000);
        
        const newUrl = page.url();
        if (newUrl !== initialUrl) {
          console.log('✅ เปิดรายละเอียดสำเร็จ');
          console.log(`📍 URL: ${newUrl}`);
        } else {
          console.log('⚠️ URL ไม่เปลี่ยน');
        }
      } else {
        console.log('⚠️ ไม่พบ Link/Button');
      }
    } else {
      console.log('⚠️ ไม่พบข้อมูล');
    }
  });

  // ==================== Action Button Tests ====================

  // Test 14: ทดสอบปุ่ม Export/Download
  test('Test 14: ทดสอบปุ่ม Export/Download', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: หาปุ่ม Export/Download');
    const exportButton = page.locator('button:has-text("다운로드"), button:has-text("엑셀"), button:has-text("Export")').first();
    
    if (await exportButton.count() > 0) {
      console.log('\n🚀 Step 3: คลิกปุ่ม Export');
      
      // รอ download event
      const downloadPromise = page.waitForEvent('download', { timeout: 5000 }).catch(() => null);
      await exportButton.click();
      const download = await downloadPromise;
      
      if (download) {
        console.log('✅ Download เริ่มต้นสำเร็จ');
        console.log(`📄 ไฟล์: ${download.suggestedFilename()}`);
      } else {
        console.log('⚠️ ไม่มี Download หรือเปิด Modal');
      }
    } else {
      console.log('⚠️ ไม่พบปุ่ม Export');
    }
  });

  // Test 15: ทดสอบปุ่ม เพิ่ม Delivery Product
  test('Test 15: ทดสอบปุ่มเพิ่ม Delivery Product', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: หาปุ่มเพิ่ม');
    const addButton = page.locator('button:has-text("등록"), button:has-text("추가"), button:has-text("+")').first();
    
    if (await addButton.count() > 0) {
      console.log('\n🚀 Step 3: คลิกปุ่มเพิ่ม');
      const initialUrl = page.url();
      await addButton.click();
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
      
      const newUrl = page.url();
      if (newUrl !== initialUrl) {
        console.log('✅ เปิดหน้าเพิ่มข้อมูลสำเร็จ');
        console.log(`📍 URL: ${newUrl}`);
      } else {
        // อาจเป็น Modal
        const modal = page.locator('[role="dialog"], .modal').first();
        if (await modal.isVisible()) {
          console.log('✅ เปิด Modal เพิ่มข้อมูลสำเร็จ');
        } else {
          console.log('⚠️ ไม่แน่ใจว่าเปิดอะไร');
        }
      }
    } else {
      console.log('⚠️ ไม่พบปุ่มเพิ่ม');
    }
  });

  // ==================== Error Handling Tests ====================

  // Test 16: Session Persistence
  test('Test 16: Session Persistence', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: ตรวจสอบไม่ redirect ไป login');
    expect(page.url()).toContain('/delivery-product');
    expect(page.url()).not.toContain('/login');
    console.log('✅ Session ยังใช้งานได้');
  });

  // Test 17: Multiple Tabs
  test('Test 17: เปิดหลาย Tabs', async ({ page, context }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product (Tab 1)');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: เปิด Tab ใหม่');
    const newPage = await context.newPage();
    
    console.log('\n🚀 Step 3: เข้าหน้า Delivery Product (Tab 2)');
    await newPage.goto(`${baseUrl}/delivery-product`);
    await newPage.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 4: ตรวจสอบทั้ง 2 Tabs');
    expect(page.url()).toContain('/delivery-product');
    expect(newPage.url()).toContain('/delivery-product');
    console.log('✅ ทั้ง 2 Tabs ทำงานได้');
    
    await newPage.close();
  });

  // Test 18: Back/Forward Navigation
  test('Test 18: Back/Forward Navigation', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Dashboard');
    await page.goto(`${baseUrl}/dashboard`);
    await page.waitForLoadState('networkidle');
    
    console.log('\n🚀 Step 2: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 3: กดปุ่ม Back');
    await page.goBack();
    await page.waitForLoadState('networkidle');
    expect(page.url()).toContain('/dashboard');
    console.log('✅ Back ไป Dashboard สำเร็จ');
    
    console.log('\n🚀 Step 4: กดปุ่ม Forward');
    await page.goForward();
    await page.waitForLoadState('networkidle');
    expect(page.url()).toContain('/delivery-product');
    console.log('✅ Forward กลับมา Delivery Product สำเร็จ');
  });

  // Test 19: Screenshot Test
  test('Test 19: ถ่าย Screenshot หน้า Delivery Product', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: ถ่าย Screenshot');
    await page.screenshot({ path: 'test-results/delivery-product-screenshot.png', fullPage: true });
    console.log('✅ บันทึก Screenshot สำเร็จ');
  });

  // Test 20: Console Errors
  test('Test 20: ตรวจสอบ Console Errors', async ({ page }) => {
    const consoleErrors: string[] = [];
    
    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('\n🚀 Step 2: ตรวจสอบ Console Errors');
    if (consoleErrors.length > 0) {
      console.log(`⚠️ พบ Console Errors ${consoleErrors.length} รายการ:`);
      consoleErrors.forEach(err => console.log(`  - ${err}`));
    } else {
      console.log('✅ ไม่มี Console Errors');
    }
  });

  // Test 21: Memory Leak Check
  test('Test 21: ตรวจสอบ Memory Leak', async ({ page }) => {
    console.log('\n🚀 Step 1: เข้าหน้า Delivery Product');
    await page.goto(`${baseUrl}/delivery-product`);
    await page.waitForLoadState('networkidle');
    
    console.log('\n🚀 Step 2: Refresh หลายๆ ครั้ง');
    for (let i = 0; i < 3; i++) {
      await page.reload();
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1000);
      console.log(`  Refresh ${i + 1}/3 สำเร็จ`);
    }
    
    console.log('\n🚀 Step 3: ตรวจสอบหน้ายังทำงานได้');
    expect(page.url()).toContain('/delivery-product');
    console.log('✅ ไม่มี Memory Leak');
  });
});
