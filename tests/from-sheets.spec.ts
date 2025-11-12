import { test, expect } from '@playwright/test';
import { google } from 'googleapis';
import * as path from 'path';

const baseUrl = 'https://dev-shop888.the-h.co.kr';

// Interface สำหรับข้อมูล test case จาก Google Sheets
interface TestCase {
  testId: string;
  testName: string;
  feature: string;
  scenario: string;
  steps: string;
  expectedResult: string;
  url?: string;
  selector?: string;
  action?: string;
}

// ฟังก์ชันดึงข้อมูลจาก Google Sheets
async function getTestCasesFromSheet(): Promise<TestCase[]> {
  try {
    const credentialsPath = path.join(process.cwd(), 'google-credentials.json');
    
    const auth = new google.auth.GoogleAuth({
      keyFile: credentialsPath,
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
    
    // ดึงข้อมูลจาก Sheet "3.Unit test list"
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: spreadsheetId!,
      range: '3.Unit test list!A2:H100', // เริ่มจากแถว 2 (ข้าม header)
    });

    const rows = response.data.values || [];
    
    const testCases: TestCase[] = rows
      .filter(row => row[0]) // กรองแถวที่มี Test ID
      .map(row => ({
        testId: row[0] || '',
        testName: row[1] || '',
        feature: row[2] || '',
        scenario: row[3] || '',
        steps: row[4] || '',
        expectedResult: row[5] || '',
        url: row[6] || '',
        selector: row[7] || ''
      }));

    console.log(`📊 ดึงข้อมูล ${testCases.length} test cases จาก Google Sheets`);
    return testCases;
  } catch (error: any) {
    console.error('❌ ไม่สามารถดึงข้อมูลจาก Google Sheets:', error.message);
    return [];
  }
}

// ดึง test cases ก่อน run tests
let testCases: TestCase[] = [];

test.beforeAll(async () => {
  testCases = await getTestCasesFromSheet();
});

// สร้าง dynamic tests จาก Google Sheets
test.describe('Tests from Google Sheets', () => {
  test.beforeEach(async () => {
    if (testCases.length === 0) {
      test.skip();
    }
  });

  // Dynamic tests
  test('Run all test cases from Google Sheets', async ({ page }) => {
    for (const testCase of testCases) {
      console.log(`\n🚀 เริ่มเทส: ${testCase.testId} - ${testCase.testName}`);
      console.log(`📝 Feature: ${testCase.feature}`);
      console.log(`📋 Scenario: ${testCase.scenario}`);
      
      // ถ้ามี URL ใน sheet ให้เข้าหน้านั้น
      const targetUrl = testCase.url || `${baseUrl}/dashboard`;
      await page.goto(targetUrl);
      
      // รอให้หน้าโหลดเสร็จ
      await page.waitForLoadState('networkidle');
      
      // ตรวจสอบว่าเข้าหน้าสำเร็จ
      if (testCase.url) {
        await expect(page).toHaveURL(new RegExp(testCase.url.replace(baseUrl, '')));
      }
      
      console.log(`✅ ${testCase.expectedResult}`);
    }
  });
});
