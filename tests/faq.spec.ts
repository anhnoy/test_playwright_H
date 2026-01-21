import { test, expect } from '@playwright/test';

test.describe('FAQ Management Functionality', () => {

    test.beforeEach(async ({ page }) => {
        // Login first
        await page.goto('/login');
        await page.getByRole('textbox', { name: 'อีเมล' }).fill('superadmin@email.com');
        await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('superadmin123');
        await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

        // Wait for navigation or successful login
        // Adjust this if there's a specific element to wait for after login
        await page.waitForTimeout(1000);

        // Navigate to FAQ page
        await page.goto('/faq');
    });

    test('Add Multiple Categories with Q&A', async ({ page }) => {
        console.log('Test: Add Multiple Categories with Q&A');

        // Data for random categories
        const categories = [
            { name: 'เที่ยววังเวียง', questions: ['ไปจากเชียงใหม่ยังไง?', 'มีอะไรทำให้ดูบ้าง?', 'ค่าใช้จ่ายเท่าไร?'], answers: ['ขับรถประมาณ 3 ชั่วโมง', 'ขี่แพหรือบัญชีลำน้ำ', '1000-2000 บาท'] },
            { name: 'เที่ยวภูเก็ต', questions: ['ทะเลไหนสวยที่สุด?', 'โรงแรมไหนดี?', 'ห้ามพลาดอะไร?'], answers: ['หาดกะรน และหาดกทม', 'Amanpuri Resort, Keemala', 'สกูบาไดวิ่ง'] },
            { name: 'เที่ยวสยาม', questions: ['ไปเมื่อไหร่ดี?', 'มีหมู่บ้านไหนน่าสนใจ?', 'ลองอาหารอะไร?'], answers: ['ปกติทั่วไปตลอดปี', 'โบราณสถาน และหมู่บ้านทอผ้า', 'ปลาเค็มและข้าวซ่อมไส้'] },
        ];

        // Click FAQ link
        await page.getByRole('link', { name: 'คำถามที่พบบ่อย' }).click();

        // Add first random category
        const category1 = categories[Math.floor(Math.random() * categories.length)];
        const question1 = category1.questions[Math.floor(Math.random() * category1.questions.length)];
        const answer1 = category1.answers[Math.floor(Math.random() * category1.answers.length)];

        console.log(`Adding category 1: ${category1.name}`);
        await page.getByRole('button', { name: 'เพิ่มหมวดหมู่' }).click();
        await page.waitForTimeout(500);
        await page.getByText('หมวดใหม่').click();
        await page.waitForTimeout(500);
        await page.getByRole('textbox').fill(category1.name);
        await page.waitForTimeout(300);
        await page.getByRole('button', { name: 'บันทึก' }).click();
        await page.waitForTimeout(500);
        
        // Add question to first category
        await page.getByRole('button', { name: 'เพิ่มคำถาม' }).nth(2).click();
        await page.waitForTimeout(500);
        await page.getByText('(คลิกเพื่อใส่คำถาม)').click();
        await page.waitForTimeout(500);
        await page.getByRole('textbox').fill(question1);
        await page.getByRole('button', { name: 'บันทึก' }).click();
        await page.waitForTimeout(500);
        
        // Add answer to first question
        await page.locator('span').filter({ hasText: '(คลิกเพื่อใส่คำตอบ)' }).first().click();
        await page.waitForTimeout(500);
        await page.getByRole('textbox').fill(answer1);
        await page.getByRole('button', { name: 'บันทึก' }).click();
        await page.waitForTimeout(500);

        // Add second random category
        const category2 = categories[Math.floor(Math.random() * categories.length)];
        const question2 = category2.questions[Math.floor(Math.random() * category2.questions.length)];
        const answer2 = category2.answers[Math.floor(Math.random() * category2.answers.length)];

        console.log(`Adding category 2: ${category2.name}`);
        await page.getByRole('button', { name: 'เพิ่มหมวดหมู่' }).click();
        await page.waitForTimeout(500);
        await page.getByText('หมวดใหม่').click();
        await page.waitForTimeout(500);
        await page.getByRole('textbox').fill(category2.name);
        await page.waitForTimeout(300);
        await page.getByRole('button', { name: 'บันทึก' }).click();
        await page.waitForTimeout(500);
        
        // Add question to second category
        await page.getByRole('button', { name: 'เพิ่มคำถาม' }).nth(3).click();
        await page.waitForTimeout(500);
        await page.getByText('(คลิกเพื่อใส่คำถาม)').click();
        await page.waitForTimeout(500);
        await page.getByRole('textbox').fill(question2);
        await page.getByRole('button', { name: 'บันทึก' }).click();
        await page.waitForTimeout(500);
        
        // Add answer to second question
        await page.getByText('(คลิกเพื่อใส่คำตอบ)').click();
        await page.waitForTimeout(500);
        await page.getByRole('textbox').fill(answer2);
        await page.getByRole('button', { name: 'บันทึก' }).click();
        await page.waitForTimeout(500);

        // Verify both categories and questions are visible
        await expect(page.getByText(category1.name)).toBeVisible();
        await expect(page.getByText(category2.name)).toBeVisible();
        await expect(page.getByText(question1)).toBeVisible();
        await expect(page.getByText(question2)).toBeVisible();
        console.log(`Test completed: Added "${category1.name}" and "${category2.name}" with random Q&A`);
    });

    
});
