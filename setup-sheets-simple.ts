import { GoogleSheetsReporter } from './lib/google-sheets-reporter';

async function setupSimple() {
  console.log('🚀 กำลังสร้าง Headers ใน Google Sheets...\n');

  const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
  const sheetName = process.env.GOOGLE_SHEETS_NAME || 'Test Results';

  if (!spreadsheetId) {
    console.error('❌ ไม่พบ GOOGLE_SHEETS_ID');
    process.exit(1);
  }

  const reporter = new GoogleSheetsReporter(spreadsheetId, sheetName);
  const success = await reporter.initialize();
  
  if (!success) {
    console.log('❌ ไม่สามารถเชื่อมต่อได้');
    process.exit(1);
  }

  // สร้าง Headers แบบง่าย (ไม่จัดรูปแบบ)
  const headers = [
    'Test ID',
    'Test Name',
    'Feature / Module',
    'Scenario / Step',
    'Expected Result',
    'Actual Result',
    'Status',
    'Error Message',
    'Duration (ms)',
    'Timestamp',
    'Tester / Automation',
    'Screenshot URL',
    'Video URL',
    'Comments'
  ];

  try {
    await reporter['sheets'].spreadsheets.values.update({
      spreadsheetId: spreadsheetId,
      range: `${sheetName}!A1:N1`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [headers]
      }
    });

    console.log('✅ สร้าง Headers สำเร็จ!\n');
    console.log('🎉 พร้อมรัน test ได้เลย: npx playwright test tests/dashboard.spec.ts --headed\n');
  } catch (error: any) {
    console.error('❌ เกิดข้อผิดพลาด:', error.message);
  }
}

setupSimple().catch(error => {
  console.error('❌ Error:', error.message);
  process.exit(1);
});
