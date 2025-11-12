import { google } from 'googleapis';
import { TestCase, TestResult } from '@playwright/test/reporter';
import * as fs from 'fs';
import * as path from 'path';

export class GoogleSheetsReporter {
  private sheets: any;
  private spreadsheetId: string;
  private sheetName: string;

  constructor(spreadsheetId: string, sheetName: string = 'Test Results') {
    this.spreadsheetId = spreadsheetId;
    this.sheetName = sheetName;
  }

  /**
   * เริ่มต้นการเชื่อมต่อกับ Google Sheets
   * ต้องมีไฟล์ google-credentials.json ใน root folder
   */
  async initialize() {
    try {
      const credentialsPath = path.join(process.cwd(), 'google-credentials.json');
      
      if (!fs.existsSync(credentialsPath)) {
        console.warn('⚠️ ไม่พบไฟล์ google-credentials.json - ข้ามการอัปเดต Google Sheets');
        return false;
      }

      const auth = new google.auth.GoogleAuth({
        keyFile: credentialsPath,
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
      });

      this.sheets = google.sheets({ version: 'v4', auth });
      
      // ตรวจสอบว่าเชื่อมต่อได้หรือไม่
      await this.sheets.spreadsheets.get({
        spreadsheetId: this.spreadsheetId,
      });

      console.log('✅ เชื่อมต่อ Google Sheets สำเร็จ');
      return true;
    } catch (error: any) {
      console.error('❌ เชื่อมต่อ Google Sheets ไม่สำเร็จ:', error.message);
      return false;
    }
  }

  /**
   * สร้าง Header ใน Google Sheets (รันครั้งแรก)
   */
  async createHeaders() {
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
      await this.sheets.spreadsheets.values.update({
        spreadsheetId: this.spreadsheetId,
        range: `${this.sheetName}!A1:N1`,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [headers]
        }
      });

      // จัดรูปแบบ Header
      await this.sheets.spreadsheets.batchUpdate({
        spreadsheetId: this.spreadsheetId,
        requestBody: {
          requests: [
            {
              repeatCell: {
                range: {
                  sheetId: 0,
                  startRowIndex: 0,
                  endRowIndex: 1
                },
                cell: {
                  userEnteredFormat: {
                    backgroundColor: { red: 0.2, green: 0.6, blue: 0.8 },
                    textFormat: {
                      foregroundColor: { red: 1, green: 1, blue: 1 },
                      bold: true
                    }
                  }
                },
                fields: 'userEnteredFormat(backgroundColor,textFormat)'
              }
            }
          ]
        }
      });

      console.log('✅ สร้าง Headers ใน Google Sheets สำเร็จ');
    } catch (error: any) {
      console.error('❌ สร้าง Headers ไม่สำเร็จ:', error.message);
    }
  }

  /**
   * บันทึกผลการ test ลง Google Sheets
   */
  async reportTestResult(data: {
    testId: string;
    testName: string;
    feature: string;
    scenario: string;
    expectedResult: string;
    actualResult: string;
    status: 'Passed' | 'Failed' | 'Skipped';
    errorMessage?: string;
    duration: number;
    screenshotUrl?: string;
    videoUrl?: string;
    comments?: string;
  }) {
    if (!this.sheets) {
      console.warn('⚠️ Google Sheets ยังไม่ได้เชื่อมต่อ - ข้ามการบันทึก');
      return;
    }

    const timestamp = new Date().toLocaleString('th-TH', {
      timeZone: 'Asia/Bangkok',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

    const row = [
      data.testId,
      data.testName,
      data.feature,
      data.scenario,
      data.expectedResult,
      data.actualResult,
      data.status,
      data.errorMessage || '',
      data.duration.toString(),
      timestamp,
      'Playwright Automation',
      data.screenshotUrl || '',
      data.videoUrl || '',
      data.comments || ''
    ];

    try {
      await this.sheets.spreadsheets.values.append({
        spreadsheetId: this.spreadsheetId,
        range: `${this.sheetName}!A:N`,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [row]
        }
      });

      const emoji = data.status === 'Passed' ? '✅' : data.status === 'Failed' ? '❌' : '⏭️';
      console.log(`${emoji} บันทึกผล: ${data.testName} - ${data.status}`);
    } catch (error: any) {
      console.error('❌ บันทึกผล test ไม่สำเร็จ:', error.message);
    }
  }

  /**
   * Helper: สร้าง Test ID อัตโนมัติ
   */
  static generateTestId(testName: string): string {
    const hash = testName.split('').reduce((acc, char) => {
      return ((acc << 5) - acc) + char.charCodeAt(0);
    }, 0);
    return `TC${Math.abs(hash).toString().substring(0, 6)}`;
  }

  /**
   * Helper: แปลงผล test จาก Playwright TestResult
   */
  static formatTestResult(test: TestCase, result: TestResult) {
    // สร้างรายละเอียด Scenario จาก test steps
    const steps = result.steps
      .filter(step => !step.title.includes('Before Hooks') && !step.title.includes('After Hooks'))
      .map((step, index) => `${index + 1}. ${step.title}`)
      .join('\n');

    const scenario = steps || test.title;

    // สร้าง Expected Result จาก test title
    const expectedResult = `✓ ${test.title} should complete successfully without errors`;

    // สร้าง Actual Result ที่ละเอียด
    let actualResult = '';
    if (result.status === 'passed') {
      actualResult = `✅ Test passed successfully\n` +
                    `All steps completed: ${result.steps.length} steps\n` +
                    `Duration: ${result.duration}ms`;
    } else if (result.error) {
      actualResult = `❌ Test failed\n` +
                    `Error: ${result.error.message}\n` +
                    `Location: ${result.error.stack?.split('\n')[1] || 'Unknown'}`;
    } else {
      actualResult = `⏭️ Test ${result.status}`;
    }

    return {
      testId: this.generateTestId(test.title),
      testName: test.title,
      feature: test.parent.title || test.location.file.split('/').pop() || 'General',
      scenario: scenario,
      expectedResult: expectedResult,
      actualResult: actualResult,
      status: result.status === 'passed' ? 'Passed' as const
              : result.status === 'skipped' ? 'Skipped' as const
              : 'Failed' as const,
      errorMessage: result.error?.message,
      duration: result.duration,
      screenshotUrl: '', // จะเพิ่มทีหลัง
      videoUrl: '', // จะเพิ่มทีหลัง
      comments: result.retry > 0 ? `Retry attempt: ${result.retry}` : ''
    };
  }
}
