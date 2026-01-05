import { Given, When, Then } from '@cucumber/cucumber';
import { chromium, Browser, Page } from 'playwright';
import { expect } from '@playwright/test';

let browser: Browser;
let page: Page;

Given ('I am on the registration page', { timeout: 30000 }, async function () {
   browser = await chromium.launch({ 
      headless: false,
      slowMo: 500
   });
    page = await browser.newPage();

   await page.goto('https://vocagame.com/id-id');
   await page.getByRole('button', { name: 'Masuk' }).click();
   await page.locator('span').filter({ hasText: 'Daftar Sekarang' }).first().click();
});

When ('I submit using different password confirm', async function () {
   await page.locator('input[name="first_name"]').fill('QA');
   await page.getByRole('textbox', { name: '*Nama Belakang' }).fill('test');
   await page.getByRole('textbox', { name: '*Email' }).fill('qa_test@gmail.com');
   await page.getByRole('textbox', { name: '*Password' }).fill('Asdfgh.531');
   await page.getByRole('textbox', { name: '*Konfirmasi Password' }).fill('Asdfgh@531');
   await page.locator('div.relative.space-y-2.flex.items-center.space-x-2').click();
});

When ('I submit using valid values', async function () {
   // Timestamp for unique email
   const timestamp = Date.now();
   const email = `qa_test_${timestamp}@gmail.com`;
   
   await page.locator('input[name="first_name"]').fill('QA');
   await page.getByRole('textbox', { name: '*Nama Belakang' }).fill('Test');
   await page.getByRole('textbox', { name: '*Email' }).fill(email);
   await page.getByRole('textbox', { name: '*Password' }).fill('Asdfgh@531');
   await page.getByRole('textbox', { name: '*Konfirmasi Password' }).fill('Asdfgh@531');
   await page.locator('div.relative.space-y-2.flex.items-center.space-x-2').click();
});

Then ('I should see submit button is inactive', { timeout: 30000 }, async function () {
   const locator = page.getByRole('button', { name: 'Buat Akun' });
   // Assert
   await expect(locator).toBeDisabled();  
   await browser.close();                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            
});

Then ('I should see the account verification', { timeout: 30000 }, async function () {
   const button = page.getByRole('button', { name: 'Buat Akun' });
   // Assert
   await expect(button).toBeEnabled();
   await button.click();
   // Assert 
   await expect(page.locator('p:has-text("Pilih Metode Verifikasi")')).toBeVisible();
   await browser.close();
});