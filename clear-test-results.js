require('dotenv').config();
const { google } = require('googleapis');
const path = require('path');

async function clearTestResults() {
  console.log('🧹 กำลังล้างข้อมูลใน Test Results...\n');

  try {
    const credentialsPath = path.join(process.cwd(), 'google-credentials.json');
    
    const auth = new google.auth.GoogleAuth({
      keyFile: credentialsPath,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
    const sheetName = 'Test Results';

    if (!spreadsheetId) {
      console.error('❌ ไม่พบ GOOGLE_SHEETS_ID');
      process.exit(1);
    }

    // ล้างข้อมูลตั้งแต่แถว 2 เป็นต้นไป (เก็บ header ไว้)
    await sheets.spreadsheets.values.clear({
      spreadsheetId: spreadsheetId,
      range: `${sheetName}!A2:N1000`, // ล้างแถว 2-1000
    });

    console.log('✅ ล้างข้อมูลสำเร็จ!\n');
    console.log('🎯 Sheet "Test Results" พร้อมสำหรับ test ใหม่แล้ว');
    console.log('📊 https://docs.google.com/spreadsheets/d/' + spreadsheetId + '/edit\n');
    console.log('🚀 รัน test ใหม่:');
    console.log('   npx playwright test tests/from-sheets.spec.ts --headed\n');

  } catch (error) {
    console.error('❌ เกิดข้อผิดพลาด:', error.message);
    process.exit(1);
  }
}

clearTestResults();
