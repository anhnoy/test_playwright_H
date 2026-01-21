import { test, expect } from '@playwright/test';

test.describe('Login Functionality', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/login');
    });
    // Case 1: Login Failed (Empty Both)
    test('Login Failed - Empty Both', async ({ page }) => {
        console.log('Test: Login Failed (Empty Both)');
        const emailInput = page.getByRole('textbox', { name: 'อีเมล' });
        await emailInput.fill('');
        await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('');
        await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

        // ตรวจสอบ Validation Message ที่ช่อง Email (เพราะเป็นช่องแรก)
        const msg = await emailInput.evaluate((el) => (el as HTMLInputElement).validationMessage);
        expect(msg).toContain('please file out this fiele.');
    });


    // Case 2: Login Failed (Wrong Password)
    test('Login Failed - Wrong Password', async ({ page }) => {
        console.log('Test: Login Failed (Wrong Password)');
        await page.getByRole('textbox', { name: 'อีเมล' }).fill('superadmin@email.com');
        await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('12345678');
        await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

        // เช็คข้อความ "เข้าสู่ระบบไม่สำเร็จ"
        await expect(page.getByText('เข้าสู่ระบบไม่สำเร็จ')).toBeVisible();
    });

    // Case 3: Login Failed (Empty Password)
    test('Login Failed - Empty Password', async ({ page }) => {
        console.log('Test: Login Failed (Empty Password)');
        await page.getByRole('textbox', { name: 'อีเมล' }).fill('superadmin@email.com');
        const passwordInput = page.getByRole('textbox', { name: 'รหัสผ่าน' });
        await passwordInput.fill(''); // ไม่ใส่รหัส
        await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

        // ตรวจสอบ Validation Message (Browser Tooltip)
        const msg = await passwordInput.evaluate((el) => (el as HTMLInputElement).validationMessage);
        expect(msg).toContain('please file out this fiele.');
    });

    // Case 4: Login Failed (Empty Email)
    test('Login Failed - Empty Email', async ({ page }) => {
        console.log('Test: Login Failed (Empty Email)');
        const emailInput = page.getByRole('textbox', { name: 'อีเมล' });
        await emailInput.fill(''); // ไม่ใส่อีเมล
        await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('superadmin123');
        await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

        // ตรวจสอบ Validation Message ที่ช่อง Email
        const msg = await emailInput.evaluate((el) => (el as HTMLInputElement).validationMessage);
        expect(msg).toContain('please file out this fiele.');
    });
    // Case 5: Login Success (Happy Path)
    test('Login Success - เข้าสู่ระบบสำเร็จ', async ({ page }) => {
        console.log('Test: Login Success');
        await page.getByRole('textbox', { name: 'อีเมล' }).fill('superadmin@email.com');
        await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('superadmin123');
        await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

        // TODO: ตรวจสอบผลลัพธ์ (เช่น URL เปลี่ยนไปหน้า Dashboard หรือมีข้อความต้อนรับ)
        // await expect(page).toHaveURL(/dashboard/);
    });




});
