import { Given, When, Then } from '@cucumber/cucumber';
import { chromium, Browser, Page } from 'playwright';
import { expect } from '@playwright/test';

let browser: Browser;
let page: Page;

Given ('I am on the homepage', { timeout: 30000 }, async function () {
   browser = await chromium.launch({ 
      headless: false,
      slowMo: 500
   });
    page = await browser.newPage();

   await page.goto('https://vocagame.com/id-id');
});

When ('I search and buy voucher', { timeout: 30000 },async function () {
    await page.locator("body > div:nth-child(95) > div:nth-child(1) > div:nth-child(1)").click();
    await page.getByRole('textbox', { name: 'Cari' }).fill('valorant')
    await page.locator('p').filter({ hasText: 'Valorant' }).first().click();
    await page.waitForTimeout(3000);
    await page.locator('label:has-text("*Riot ID")').click();
    await page.getByRole('textbox', { name: '*Riot ID' }).pressSequentially('5466');
    await page.getByRole('textbox', { name: '*Email' }).pressSequentially('prasetyoandre23@gmail.com', { delay: 200 });
    await page.getByRole('button', { name: 'Rp 158,155' }).click();
    await page.waitForTimeout(3000);
});

Then ('I should see exact product on checkout page', { timeout: 30000 }, async function () {
    await page.locator('button').filter({ hasText: 'QRIS' }).last().click();
    await page.waitForTimeout(3000);
    await page.getByRole('img', { name: 'QRIS' }).click();
    await page.waitForTimeout(3000);
    //await page.locator("div[id='radix-:roc:'] div[class='relative col-span-2 hidden w-full rounded-tl-2xl bg-white py-6 shadow-[0px_0px_6px_0px_rgba(40,40,40,0.12)] md:px-8 lg:block'] div[class='relative z-20 mb-2.5 flex w-full justify-center sm:block sm:w-full md:mb-0'] button").click();
    // Assert 
    //await expect(page.locator('span:has-text("Menunggu Pembayaran")')).toBeVisible();
    await browser.close();
});