import { test } from '@playwright/test';

test('TestOne', async function ({ browser }) {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://www.google.com/');
});

test('TestTwo', async ({ page }) => {

    // const context = await browser.newContext();
    // const page = await context.newPage();
    await page.goto('https://www.google.com/');
}); 