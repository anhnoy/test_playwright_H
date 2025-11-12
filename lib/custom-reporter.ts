import { Reporter, TestCase, TestResult, FullConfig, Suite } from '@playwright/test/reporter';
import { GoogleSheetsReporter } from './google-sheets-reporter';

class CustomGoogleSheetsReporter implements Reporter {
  private sheetsReporter: GoogleSheetsReporter | null = null;
  private isInitialized = false;

  async onBegin(config: FullConfig, suite: Suite) {
    console.log('\n📊 กำลังเริ่มต้น Google Sheets Reporter...');
    
    // อ่านค่าจาก environment variable
    const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
    const sheetName = process.env.GOOGLE_SHEETS_NAME || 'Test Results';

    if (!spreadsheetId) {
      console.warn('⚠️ ไม่พบ GOOGLE_SHEETS_ID ใน environment variable');
      console.log('💡 ตั้งค่าด้วย: export GOOGLE_SHEETS_ID="your-spreadsheet-id"');
      return;
    }

    this.sheetsReporter = new GoogleSheetsReporter(spreadsheetId, sheetName);
    this.isInitialized = await this.sheetsReporter.initialize();
  }

  async onTestEnd(test: TestCase, result: TestResult) {
    if (!this.isInitialized || !this.sheetsReporter) {
      return;
    }

    const testData = GoogleSheetsReporter.formatTestResult(test, result);
    await this.sheetsReporter.reportTestResult(testData);
  }

  async onEnd() {
    if (this.isInitialized) {
      console.log('✅ บันทึกผลการ test ลง Google Sheets เสร็จสิ้น\n');
    }
  }
}

export default CustomGoogleSheetsReporter;
