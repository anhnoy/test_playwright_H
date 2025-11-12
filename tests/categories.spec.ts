import { test, expect } from '@playwright/test';

const baseUrl = 'https://dev-shop888.the-h.co.kr';

test('Test 1: เข้าหน้า Categories สำเร็จ', async ({ page }) => {
  console.log('เริ่มเทส: เข้าหน้า Categories');
  
  await page.goto(`${baseUrl}/categories`);
  await expect(page).toHaveURL(/categories/);
  
  await page.waitForLoadState('networkidle');
  console.log('เข้าหน้า Categories สำเร็จ');
});

test('Test 2: เข้าหน้า Dashboard สำเร็จ', async ({ page }) => {
  console.log('เริ่มเทส: เข้าหน้า Dashboard');
  
  await page.goto(`${baseUrl}/dashboard`);
  await expect(page).toHaveURL(/dashboard/);
  
  await page.waitForLoadState('networkidle');
  console.log('เข้าหน้า Dashboard สำเร็จ');
});

test('Test 3: Navigation Dashboard to Categories', async ({ page }) => {
  console.log('เริ่มเทส: Navigation');
  
  await page.goto(`${baseUrl}/dashboard`);
  console.log('อยู่ที่ Dashboard');
  
  await page.goto(`${baseUrl}/categories`);
  await expect(page).toHaveURL(/categories/);
  console.log('ไป Categories สำเร็จ');
  
  await page.goBack();
  await expect(page).toHaveURL(/dashboard/);
  console.log('กลับ Dashboard สำเร็จ');
});
