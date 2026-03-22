
//const {test} = require('@playwright/test');
import { expect, test } from '@playwright/test';

// test('TestOne', async function ({ browser }) {

//     const context = await browser.newContext();
//     const page = await context.newPage();
//     await page.goto('https://www.google.com/');
// });

test('TestTwo', async ({ page }) => {

    // const context = await browser.newContext();
    // const page = await context.newPage();
    await page.goto('https://www.google.com/');

    const pageTitle= await page.title();
    console.log('page tiltle is:',pageTitle);
    await expect(page).toHaveTitle('Google');

    const pageUrl= await page.url();
    console.log('page url ia:',pageUrl);
    await expect(page).toHaveURL("https://www.google.com/");
    
});
