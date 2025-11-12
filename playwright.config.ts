import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Test timeout - เพิ่มเวลาให้ test */
  timeout: 60000, // 60 วินาทีต่อ 1 test
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html', { open: 'always' }], // เปิด report ทุกครั้งที่ test เสร็จ
    ['./lib/custom-reporter.ts'] // บันทึกผลลง Google Sheets
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace for all tests to see detailed action timeline */
    trace: 'on', // บันทึก trace ทุกเทส เพื่อดูรายละเอียด
    
    /* Record video for all tests */
    video: 'on', // บันทึกวิดีโอทุกเทส
    
    /* Take screenshot on every action */
    screenshot: 'on', // ถ่ายภาพทุกเทส
    
    /* Action timeout */
    actionTimeout: 30000, // รอแต่ละ action ได้ 30 วินาที
    
    /* Navigation timeout */
    navigationTimeout: 60000, // รอการโหลดหน้าได้ 60 วินาที (เพิ่มขึ้น)
  },

  /* Configure projects for major browsers */
  projects: [
    // Setup project - รันด้วยตัวเองเท่านั้น
    { 
      name: 'setup', 
      testMatch: /.*\.setup\.ts/
    },
    
    {
      name: 'Google Chrome',
      use: { 
        ...devices['Desktop Chrome'], 
        channel: 'chrome',
        storageState: 'playwright/.auth/user.json', // ใช้ session ที่บันทึกไว้
        launchOptions: {
          slowMo: 5000, // ช้าลง 5 วินาที
          headless: false,
          devtools: false,
        },
      },
      // ไม่มี dependencies - ใช้ session ที่มีอยู่แล้ว
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
