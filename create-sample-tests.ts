import { google } from 'googleapis';
import * as path from 'path';

async function createSampleTestCases() {
  console.log('🚀 กำลังสร้างข้อมูลตัวอย่างใน Google Sheets...\n');

  try {
    const credentialsPath = path.join(process.cwd(), 'google-credentials.json');
    
    const auth = new google.auth.GoogleAuth({
      keyFile: credentialsPath,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
    const sheetName = '3.Unit test list';

    if (!spreadsheetId) {
      console.error('❌ ไม่พบ GOOGLE_SHEETS_ID');
      process.exit(1);
    }

    // 1. สร้าง Headers
    const headers = [
      'Test ID',
      'Test Name',
      'Feature / Module',
      'Scenario / Step',
      'Steps',
      'Expected Result',
      'URL',
      'Selector'
    ];

    await sheets.spreadsheets.values.update({
      spreadsheetId: spreadsheetId,
      range: `${sheetName}!A1:H1`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [headers]
      }
    });

    console.log('✅ สร้าง Headers สำเร็จ');

    // 2. เพิ่มข้อมูลตัวอย่าง
    const sampleData = [
      [
        'TC001',
        'เข้าหน้า Dashboard สำเร็จ',
        'Dashboard',
        'ทดสอบการเข้าหน้า Dashboard',
        '1. เข้า URL Dashboard\n2. รอให้หน้าโหลดเสร็จ\n3. ตรวจสอบ URL',
        'หน้า Dashboard แสดงผลสำเร็จ',
        'https://dev-shop888.the-h.co.kr/dashboard',
        ''
      ],
      [
        'TC002',
        'เข้าหน้า Categories สำเร็จ',
        'Categories',
        'ทดสอบการเข้าหน้า Categories',
        '1. เข้า URL Categories\n2. รอให้หน้าโหลดเสร็จ\n3. ตรวจสอบ URL',
        'หน้า Categories แสดงผลสำเร็จ',
        'https://dev-shop888.the-h.co.kr/categories',
        ''
      ],
      [
        'TC003',
        'Refresh หน้า Dashboard',
        'Dashboard',
        'ทดสอบการ Refresh หน้า',
        '1. เข้าหน้า Dashboard\n2. Refresh หน้า (F5)\n3. รอให้หน้าโหลดเสร็จ',
        'หน้า Dashboard ยังคงแสดงอยู่และไม่มี error',
        'https://dev-shop888.the-h.co.kr/dashboard',
        ''
      ],
      [
        'TC004',
        'Navigation Dashboard to Categories',
        'Navigation',
        'ทดสอบการเปลี่ยนหน้า',
        '1. เริ่มที่หน้า Dashboard\n2. ไปหน้า Categories\n3. กดปุ่ม Back browser\n4. ตรวจสอบกลับมาหน้า Dashboard',
        'สามารถ navigate ไป-กลับระหว่างหน้าได้',
        'https://dev-shop888.the-h.co.kr/dashboard',
        ''
      ],
      [
        'TC005',
        'ทดสอบ Performance - เวลาโหลด',
        'Performance',
        'ทดสอบเวลาโหลดหน้า Dashboard',
        '1. บันทึกเวลาเริ่มต้น\n2. เข้าหน้า Dashboard\n3. รอให้โหลดเสร็จ\n4. คำนวณเวลา',
        'หน้า Dashboard โหลดเสร็จภายใน 10 วินาที',
        'https://dev-shop888.the-h.co.kr/dashboard',
        ''
      ],
      [
        'TC006',
        'ถ่ายภาพหน้า Dashboard',
        'Visual Testing',
        'ทดสอบการถ่ายภาพหน้าจอ',
        '1. เข้าหน้า Dashboard\n2. รอให้โหลดเสร็จ\n3. ถ่ายภาพหน้าจอแบบ full page',
        'ได้ภาพหน้าจอที่สมบูรณ์',
        'https://dev-shop888.the-h.co.kr/dashboard',
        ''
      ],
      [
        'TC007',
        'Dashboard บน Mobile View (iPhone 12)',
        'Responsive',
        'ทดสอบหน้าจอบนมือถือ',
        '1. ตั้งค่า viewport เป็น 390x844\n2. เข้าหน้า Dashboard\n3. ตรวจสอบการแสดงผล',
        'หน้า Dashboard แสดงผลถูกต้องบนมือถือ',
        'https://dev-shop888.the-h.co.kr/dashboard',
        ''
      ],
      [
        'TC008',
        'Dashboard บน Tablet View (iPad)',
        'Responsive',
        'ทดสอบหน้าจอบนแท็บเล็ต',
        '1. ตั้งค่า viewport เป็น 768x1024\n2. เข้าหน้า Dashboard\n3. ตรวจสอบการแสดงผล',
        'หน้า Dashboard แสดงผลถูกต้องบนแท็บเล็ต',
        'https://dev-shop888.the-h.co.kr/dashboard',
        ''
      ],
      [
        'TC009',
        'เข้าหน้า Login',
        'Authentication',
        'ทดสอบการเข้าหน้า Login',
        '1. เข้า URL Login\n2. รอให้หน้าโหลดเสร็จ\n3. ตรวจสอบปุ่ม Login มีหรือไม่',
        'แสดงหน้า Login พร้อมฟอร์ม',
        'https://dev-shop888.the-h.co.kr/login',
        ''
      ],
      [
        'TC010',
        'เข้าหน้า Products',
        'Products',
        'ทดสอบการเข้าหน้า Products',
        '1. เข้า URL Products\n2. รอให้หน้าโหลดเสร็จ\n3. ตรวจสอบมีรายการสินค้า',
        'แสดงหน้า Products สำเร็จ',
        'https://dev-shop888.the-h.co.kr/products',
        ''
      ]
    ];

    await sheets.spreadsheets.values.update({
      spreadsheetId: spreadsheetId,
      range: `${sheetName}!A2:H${sampleData.length + 1}`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: sampleData
      }
    });

    console.log(`✅ เพิ่มข้อมูลตัวอย่าง ${sampleData.length} test cases สำเร็จ\n`);

    // 3. จัดรูปแบบ (Optional)
    try {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId: spreadsheetId,
        requestBody: {
          requests: [
            {
              repeatCell: {
                range: {
                  sheetId: 0, // อาจต้องปรับตาม sheet ของคุณ
                  startRowIndex: 0,
                  endRowIndex: 1
                },
                cell: {
                  userEnteredFormat: {
                    backgroundColor: { red: 0.2, green: 0.6, blue: 1.0 },
                    textFormat: {
                      foregroundColor: { red: 1, green: 1, blue: 1 },
                      bold: true,
                      fontSize: 11
                    },
                    horizontalAlignment: 'CENTER'
                  }
                },
                fields: 'userEnteredFormat(backgroundColor,textFormat,horizontalAlignment)'
              }
            },
            {
              autoResizeDimensions: {
                dimensions: {
                  dimension: 'COLUMNS',
                  startIndex: 0,
                  endIndex: 8
                }
              }
            }
          ]
        }
      });
      console.log('✅ จัดรูปแบบสำเร็จ');
    } catch (formatError) {
      console.log('⚠️ ข้ามการจัดรูปแบบ (Sheet ID อาจไม่ตรง)');
    }

    console.log('\n🎉 สำเร็จ! ไปดูข้อมูลที่ Google Sheets ได้เลย');
    console.log(`📊 https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit\n`);
    console.log('🚀 พร้อมรัน test แล้ว:');
    console.log('   npx playwright test tests/from-sheets.spec.ts --headed\n');

  } catch (error: any) {
    console.error('❌ เกิดข้อผิดพลาด:', error.message);
    
    if (error.message.includes('Unable to parse range')) {
      console.log('\n💡 วิธีแก้:');
      console.log('1. เปิด Google Sheets');
      console.log('2. สร้าง Sheet ใหม่ (คลิก + ล่างซ้าย)');
      console.log('3. เปลี่ยนชื่อเป็น "3.Unit test list"');
      console.log('4. รัน script นี้อีกครั้ง\n');
    }
    
    process.exit(1);
  }
}

createSampleTestCases();
