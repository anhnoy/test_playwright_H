import { test, expect } from '@playwright/test';

const baseUrl = 'https://dev-shop888.the-h.co.kr';

// Test 1: เข้าหน้า Dashboard สำเร็จ
test('Test 1: เข้าหน้า Dashboard สำเร็จ', async ({ page }) => {
  console.log('��� เริ่มเทส: เข้าหน้า Dashboard');
  
  await page.goto(`${baseUrl}/dashboard`);
  await expect(page).toHaveURL(/dashboard/);
  
  await page.waitForLoadState('networkidle');
  console.log('✅ เข้าหน้า Dashboard สำเร็จ');
});


// Test 3: Refresh หน้า Dashboard
test('Test 3: Refresh หน้า Dashboard', async ({ page }) => {
  console.log('��� เริ่มเทส: Refresh Dashboard');
  
  await page.goto(`${baseUrl}/dashboard`);
  await page.waitForLoadState('networkidle');
  
  // Refresh หน้า
  await page.reload();
  await page.waitForLoadState('networkidle');
  
  // ตรวจสอบว่ายังอยู่หน้า dashboard
  await expect(page).toHaveURL(/dashboard/);
  console.log('✅ Refresh Dashboard สำเร็จ');
});

// Test 4: Navigation จาก Dashboard ไป Categories และกลับ
test('Test 4: Navigation Dashboard <-> Categories', async ({ page }) => {
  console.log('��� เริ่มเทส: Navigation');
  
  // เริ่มที่ Dashboard
  await page.goto(`${baseUrl}/dashboard`);
  await expect(page).toHaveURL(/dashboard/);
  console.log('��� อยู่ที่ Dashboard');
  
  // ไป Categories
  await page.goto(`${baseUrl}/categories`);
  await expect(page).toHaveURL(/categories/);
  console.log('✅ ไป Categories สำเร็จ');
  
  // กลับ Dashboard
  await page.goBack();
  await expect(page).toHaveURL(/dashboard/);
  console.log('✅ กลับ Dashboard สำเร็จ');
});

// Test 5: Performance - เวลาโหลดหน้า
test('Test 5: Performance - เวลาโหลด Dashboard', async ({ page }) => {
  console.log('��� เริ่มเทส: Performance');
  
  const startTime = Date.now();
  await page.goto(`${baseUrl}/dashboard`);
  await page.waitForLoadState('networkidle');
  const loadTime = Date.now() - startTime;
  
  console.log(`⏱️ เวลาโหลด: ${loadTime}ms`);
  
  // ตรวจสอบว่าโหลดไม่เกิน 10 วินาที
  expect(loadTime).toBeLessThan(10000);
  console.log('✅ Performance ผ่าน (โหลดไม่เกิน 10 วินาที)');
});

// Test 6: Screenshot หน้า Dashboard
test('Test 6: ถ่ายภาพหน้า Dashboard', async ({ page }) => {
  console.log('��� เริ่มเทส: Screenshot');
  
  await page.goto(`${baseUrl}/dashboard`);
  await page.waitForLoadState('networkidle');
  
  // ถ่ายภาพหน้าจอแบบ full page
  await page.screenshot({ 
    path: 'test-results/dashboard-fullpage.png', 
    fullPage: true 
  });
  
  console.log('✅ ถ่ายภาพสำเร็จ: test-results/dashboard-fullpage.png');
});

// Test 7: Mobile View
test('Test 7: Dashboard บน Mobile View', async ({ page }) => {
  console.log('��� เริ่มเทส: Mobile View');
  
  // ตั้งค่า viewport เป็น iPhone 12
  await page.setViewportSize({ width: 390, height: 844 });
  
  await page.goto(`${baseUrl}/dashboard`);
  await page.waitForLoadState('networkidle');
  
  await expect(page).toHaveURL(/dashboard/);
  console.log('✅ Dashboard แสดงบน Mobile สำเร็จ');
  
  // ถ่ายภาพ mobile view
  await page.screenshot({ 
    path: 'test-results/dashboard-mobile.png',
    fullPage: true
  });
  
  console.log('✅ ถ่ายภาพ Mobile: test-results/dashboard-mobile.png');
});

// Test 8: Tablet View
test('Test 8: Dashboard บน Tablet View', async ({ page }) => {
  console.log('��� เริ่มเทส: Tablet View');
  
  // ตั้งค่า viewport เป็น iPad
  await page.setViewportSize({ width: 768, height: 1024 });
  
  await page.goto(`${baseUrl}/dashboard`);
  await page.waitForLoadState('networkidle');
  
  await expect(page).toHaveURL(/dashboard/);
  console.log('✅ Dashboard แสดงบน Tablet สำเร็จ');
  
  // ถ่ายภาพ tablet view
  await page.screenshot({ 
    path: 'test-results/dashboard-tablet.png',
    fullPage: true
  });
  
  console.log('✅ ถ่ายภาพ Tablet: test-results/dashboard-tablet.png');
});
