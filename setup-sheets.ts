import { GoogleSheetsReporter } from './lib/google-sheets-reporter';

async function setupSheets() {
  console.log('🚀 กำลังตั้งค่า Google Sheets...\n');

  const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
  const sheetName = process.env.GOOGLE_SHEETS_NAME || 'Test Results';

  if (!spreadsheetId) {
    console.error('❌ ไม่พบ GOOGLE_SHEETS_ID ใน environment variable');
    console.log('\n💡 วิธีตั้งค่า:');
    console.log('   Windows CMD:       set GOOGLE_SHEETS_ID=your-id');
    console.log('   Windows PowerShell: $env:GOOGLE_SHEETS_ID="your-id"');
    console.log('   Git Bash:          export GOOGLE_SHEETS_ID="your-id"');
    console.log('\n📖 อ่านคำแนะนำเพิ่มเติมที่: GOOGLE_SHEETS_SETUP.md\n');
    process.exit(1);
  }

  console.log(`📊 Spreadsheet ID: ${spreadsheetId}`);
  console.log(`📝 Sheet Name: ${sheetName}\n`);

  const reporter = new GoogleSheetsReporter(spreadsheetId, sheetName);
  const success = await reporter.initialize();
  
  if (success) {
    await reporter.createHeaders();
    console.log('\n✅ ตั้งค่า Google Sheets เรียบร้อยแล้ว!');
    console.log('🎉 พร้อมรัน test ได้เลย: npx playwright test --headed\n');
  } else {
    console.log('\n❌ ตั้งค่า Google Sheets ไม่สำเร็จ');
    console.log('📖 ดูวิธีแก้ไขที่: GOOGLE_SHEETS_SETUP.md\n');
    process.exit(1);
  }
}

setupSheets().catch(error => {
  console.error('❌ เกิดข้อผิดพลาด:', error.message);
  process.exit(1);
});
