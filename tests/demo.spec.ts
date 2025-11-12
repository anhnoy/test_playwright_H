import { test, expect } from '@playwright/test';

const baseUrl = 'https://dev-shop888.the-h.co.kr';

test('ตัวอย่าง - ทดสอบเปิดหน้า Categories', async ({ page }) => {
  console.log('🚀 เริ่มต้น Test...');
  
  // 1. เปิดหน้า Categories
  console.log('📂 กำลังเปิดหน้า Categories...');
  await page.goto(`${baseUrl}/categories`);
  
  // 2. ตรวจสอบ URL
  console.log('✅ ตรวจสอบ URL...');
  await expect(page).toHaveURL(/categories/);
  
  // 3. รอให้หน้าโหลดเสร็จ
  console.log('⏳ รอให้หน้าโหลดเสร็จ...');
  await page.waitForLoadState('networkidle');
  
  // 4. ถ่ายภาพหน้าจอ
  console.log('📸 ถ่ายภาพหน้าจอ...');
  await page.screenshot({ path: 'test-results/categories-page.png', fullPage: true });
  
  console.log('🎉 เสร็จสิ้น!');
});

test('ตัวอย่าง - ทดสอบเปิดหน้า Dashboard', async ({ page }) => {
  console.log('🚀 เริ่มต้น Test Dashboard...');
  
  await page.goto(`${baseUrl}/dashboard`);
  console.log('📊 เปิดหน้า Dashboard แล้ว');
  
  await page.waitForTimeout(2000);
  console.log('✅ Test เสร็จสิ้น');
});
