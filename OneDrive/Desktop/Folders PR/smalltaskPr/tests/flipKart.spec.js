const { test } = require('@playwright/test');

test.only('flipkart - mobile names & prices', async ({ page }) => {
    await page.goto("https://www.flipkart.com/");

    // close popup
    try {
        await page.locator('button:has-text("✕")').click({ timeout: 5000 });
    } catch (e) {}

    // search
    await page.locator('input[name="q"]:visible').fill("realme");
    await page.keyboard.press('Enter');

    // wait for product names (better than container)
    await page.waitForSelector('div._4rR01T');

    const productNames = await page.locator('div._4rR01T');
    const productPrices = await page.locator('div._30jeq3');

    const count = await productNames.count();

    for (let i = 0; i < count; i++) {
        const name = await productNames.nth(i).textContent();
        const price = await productPrices.nth(i).textContent().catch(() => null);

        console.log(`Name: ${name?.trim()} | Price: ${price?.trim()}`);
    }
});