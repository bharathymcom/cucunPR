const {test,expect} =require ('@playwright/test');

test("testNine", async ({page}) => {
  await page.goto("https://www.facebook.com/login");
  
//   const userName = await page.locator("#email");
//   await userName.fill("bharathy@gmail.com");
//   const password = await page.locator('//input[@type="password"]');
//   await password.fill("124566");
//   const login = await page.locator('button[type="submit"]');
//   await login.click();

await page.getByPlaceholder('Email').fill('bharathy@gmail.com');

  await emailInput.waitFor({ state: 'visible' });


//  await page.getByPlaceholder("Password").fill('123456');

// const login = await page.locator('button[type="submit"]');
// await login.click();

         const forgot =await page.locator("//a[text()='Forgotten password?']");
         forgot.click();


    })



