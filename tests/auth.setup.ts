import { test as setup } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';
const baseUrl = 'https://dev-shop888.the-h.co.kr';

setup('Login + Save OTP Session', async ({ page }) => {
  console.log('Start Login...');
  
  await page.goto(`${baseUrl}/login`);
  await page.getByRole('button', { name: '관리자' }).click();
  await page.getByRole('textbox', { name: '아이디' }).fill('2023018@auton1108.onmicrosoft.com');
  await page.getByRole('textbox', { name: '비밀번호' }).fill('99747127aA@');
  await page.getByRole('button', { name: '로그인' }).click();
  
  await page.waitForTimeout(2000);
  
  console.log('Please enter OTP and wait until you reach Dashboard/Categories');
  console.log('Then press Resume button');
  
  await page.pause();
  
  // รอให้ออกจากหน้า login (รอ URL เปลี่ยน)
  console.log('Waiting for navigation away from login page...');
  await page.waitForURL(url => !url.toString().includes('/login'), { timeout: 60000 });
  
  const currentUrl = page.url();
  console.log(`Current URL: ${currentUrl}`);
  
  if (currentUrl.includes('/login')) {
    throw new Error('Still on login page! Please navigate to Dashboard/Categories before Resume');
  }
  
  console.log('Login success! Saving session...');
  await page.context().storageState({ path: authFile });
  console.log(`Session saved to: ${authFile}`);
});
