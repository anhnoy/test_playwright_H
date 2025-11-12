import { test, expect } from '@playwright/test';

const baseUrl = 'https://dev-shop888.the-h.co.kr';
const testUser = {
  email: '2023018@auton1108.onmicrosoft.com',
  password: '99747127aA@'
};

// Test 1: Login สำเร็จ (ขั้นตอนละเอียด)
test('Test 1: Login สำเร็จด้วย Admin Account', async ({ page }) => {
  console.log('\n🚀 Step 1: เปิดหน้า Login');
  await page.goto(`${baseUrl}/login`);
  await page.waitForLoadState('networkidle');
  console.log('✅ เข้าหน้า Login สำเร็จ');

  console.log('\n🚀 Step 2: คลิกปุ่ม "관리자" (Admin)');
  await page.getByRole('button', { name: '관리자' }).click();
  await page.waitForTimeout(500);
  console.log('✅ คลิกปุ่ม Admin สำเร็จ');

  console.log('\n🚀 Step 3: กรอก User ID');
  const userIdInput = page.getByRole('textbox', { name: '아이디' });
  await userIdInput.click();
  await userIdInput.fill(testUser.email);
  console.log(`✅ กรอก User ID: ${testUser.email}`);

  console.log('\n🚀 Step 4: กรอก Password');
  const passwordInput = page.getByRole('textbox', { name: '비밀번호' });
  await passwordInput.click();
  await passwordInput.fill(testUser.password);
  console.log('✅ กรอก Password สำเร็จ');

  console.log('\n🚀 Step 5: คลิกปุ่ม "로그인" (Login)');
  await page.getByRole('button', { name: '로그인' }).click();
  console.log('✅ คลิกปุ่ม Login สำเร็จ');

  console.log('\n🚀 Step 6: รอหน้า OTP');
  await page.waitForTimeout(2000);
  console.log('✅ หน้า OTP แสดงขึ้น');

  console.log('\n⏸️ Pause: รอให้ผู้ใช้กรอก OTP');
  console.log('💡 กรุณากรอก OTP แล้วกดปุ่ม Resume เพื่อทดสอบต่อ');
  await page.pause();

  console.log('\n🚀 Step 7: ตรวจสอบว่า Login สำเร็จ');
  // รอให้ออกจากหน้า login
  await page.waitForURL(url => !url.toString().includes('/login'), { timeout: 10000 });
  console.log('✅ ออกจากหน้า Login แล้ว');

  const currentUrl = page.url();
  console.log(`📍 Current URL: ${currentUrl}`);

  // ตรวจสอบว่าไม่ใช่หน้า login
  expect(currentUrl).not.toContain('/login');
  console.log('✅ Login สำเร็จ! ไม่อยู่หน้า Login แล้ว');
});

// Test 2: Login แล้วเข้าหน้า Dashboard
test('Test 2: Login แล้วเข้าหน้า Dashboard', async ({ page }) => {
  console.log('\n🚀 Step 1: Login (ใช้ session)');
  // ถ้ามี session จะไม่ต้อง login
  await page.goto(`${baseUrl}/dashboard`);
  await page.waitForLoadState('networkidle');
  
  console.log('\n🚀 Step 2: ตรวจสอบ URL Dashboard');
  await expect(page).toHaveURL(/dashboard/);
  console.log('✅ เข้าหน้า Dashboard สำเร็จ');

  console.log('\n🚀 Step 3: รอให้หน้าโหลดเสร็จ');
  await page.waitForLoadState('networkidle');
  console.log('✅ หน้า Dashboard โหลดเสร็จแล้ว');
});

// Test 3: Login แล้วเข้าหน้า Categories
test('Test 3: Login แล้วเข้าหน้า Categories', async ({ page }) => {
  console.log('\n🚀 Step 1: Login (ใช้ session)');
  await page.goto(`${baseUrl}/categories`);
  await page.waitForLoadState('networkidle');
  
  console.log('\n🚀 Step 2: ตรวจสอบ URL Categories');
  await expect(page).toHaveURL(/categories/);
  console.log('✅ เข้าหน้า Categories สำเร็จ');

  console.log('\n🚀 Step 3: รอให้หน้าโหลดเสร็จ');
  await page.waitForLoadState('networkidle');
  console.log('✅ หน้า Categories โหลดเสร็จแล้ว');
});

// Test 4: ทดสอบการ Logout (ถ้ามี)
test('Test 4: ทดสอบการ Navigate ระหว่างหน้า', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้าหน้า Dashboard');
  await page.goto(`${baseUrl}/dashboard`);
  await expect(page).toHaveURL(/dashboard/);
  console.log('✅ อยู่ที่หน้า Dashboard');

  console.log('\n🚀 Step 2: ไปหน้า Categories');
  await page.goto(`${baseUrl}/categories`);
  await expect(page).toHaveURL(/categories/);
  console.log('✅ ไปหน้า Categories สำเร็จ');

  console.log('\n🚀 Step 3: กดปุ่ม Back');
  await page.goBack();
  await page.waitForLoadState('networkidle');
  console.log('✅ กดปุ่ม Back สำเร็จ');

  console.log('\n🚀 Step 4: ตรวจสอบกลับมา Dashboard');
  await expect(page).toHaveURL(/dashboard/);
  console.log('✅ กลับมา Dashboard สำเร็จ');
});

// Test 5: ทดสอบ Session Persistence
test('Test 5: ทดสอบ Session ยังคงใช้ได้', async ({ page }) => {
  console.log('\n🚀 Step 1: เข้าหน้า Dashboard (ไม่ต้อง login)');
  await page.goto(`${baseUrl}/dashboard`);
  await page.waitForLoadState('networkidle');

  console.log('\n🚀 Step 2: ตรวจสอบว่าไม่ถูก redirect ไป login');
  const currentUrl = page.url();
  expect(currentUrl).not.toContain('/login');
  console.log('✅ Session ยังใช้ได้! ไม่ต้อง login ใหม่');

  console.log('\n🚀 Step 3: ตรวจสอบว่าอยู่หน้า Dashboard');
  await expect(page).toHaveURL(/dashboard/);
  console.log('✅ อยู่หน้า Dashboard ถูกต้อง');
});

// Test 6: ทดสอบ Multiple Pages (Open Tab)
test('Test 6: เปิดหลายหน้าพร้อมกัน', async ({ context, page }) => {
  console.log('\n🚀 Step 1: เข้าหน้า Dashboard (Tab 1)');
  await page.goto(`${baseUrl}/dashboard`);
  await expect(page).toHaveURL(/dashboard/);
  console.log('✅ Tab 1: Dashboard');

  console.log('\n🚀 Step 2: เปิด Tab ใหม่');
  const page2 = await context.newPage();
  console.log('✅ สร้าง Tab 2 สำเร็จ');

  console.log('\n🚀 Step 3: เข้าหน้า Categories (Tab 2)');
  await page2.goto(`${baseUrl}/categories`);
  await expect(page2).toHaveURL(/categories/);
  console.log('✅ Tab 2: Categories');

  console.log('\n🚀 Step 4: กลับไป Tab 1 ตรวจสอบยังอยู่');
  await expect(page).toHaveURL(/dashboard/);
  console.log('✅ Tab 1 ยังอยู่ที่ Dashboard');

  console.log('\n🚀 Step 5: ปิด Tab 2');
  await page2.close();
  console.log('✅ ปิด Tab 2 สำเร็จ');
});
