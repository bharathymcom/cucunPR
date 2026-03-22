// const {test, expect } = require("@playwright/test");

//  test('testFour',async ({page})=> {
//     await page.goto("https://www.amazon.in/deals?ref_=nav_cs_gb")
//     await page.getByPlaceholder("Search Amazon.in").fill('iphones');
//    const linklist=await page.$$('a');
//    for( link of linklist){
//     const linktext =await link.textcontent();
//     console.log(linktext());

//    }

//     })
const { test, expect } = require("@playwright/test");

test('testFour', async ({ page }) => {
    // Go to Amazon deals page
    await page.goto("https://www.amazon.in/deals?ref_=nav_cs_gb");

    // Fill search bar
    await page.locator('input[placeholder="Search Amazon.in"]').fill('iphones');
    await page.keyboard.press('Enter');

    // Wait for results to load
    await page.waitForLoadState('networkidle');

    // Get all link elements
    const linklist = await page.$$('a');

    for (const link of linklist) {
        const linkText = await link.textContent();
        if (linkText && linkText.trim() !== '') {
            console.log(linkText.trim());
        }
    }
});
