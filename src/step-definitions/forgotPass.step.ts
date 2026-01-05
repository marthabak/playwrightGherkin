import { Given, When, Then } from '@cucumber/cucumber';
import { chromium, Browser, Page } from 'playwright';
import { expect } from '@playwright/test';

let browser: Browser;
let page: Page;

Given ('I am on the login page', { timeout: 30000 }, async function () {
   browser = await chromium.launch({ 
      headless: false,
      slowMo: 500
   });
    page = await browser.newPage();

   await page.goto('https://vocagame.com/id-id');
   await page.getByRole('button', { name: 'Masuk' }).click();
   await page.locator('p:has-text("Lupa Password")').click();
});

When ('I fill with registered email', async function () {
   await page.locator('label:has-text("*Nomor Whatsapp Atau Email")').fill('prasetyoandre23@gmail.com');
});

Then ('I should see submit button is active', { timeout: 30000 }, async function () {
    const button = page.getByRole('button', { name: /Kirim Kode OTP/i });
    // Assert
    await expect(button).toBeEnabled();
    await button.click();
    // Assert 
    await expect(page.locator('p:has-text("Pilih Metode Verifikasi")')).toBeVisible();
    await browser.close();
});