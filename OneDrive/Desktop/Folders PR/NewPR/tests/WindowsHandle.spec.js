const{test}=require('@playwright/test');

test("WindowsHandle",async ({page,context})=>{


await page.goto('https://www.leafground.com/window.xhtml');
     await page.locator("//*[text()='Open Multiple']").click();
const pages =context.pages();

// //to get total pages(windows):count
// console.log("Total pages count:", pages.length);
// await page.waitForTimeout(2000);

//to get all windows:

let pages1=context.pages();
const parentpage=pages1[0];
const childpage=pages1[1];
const childpage1=pages1[2];
//  // Action in child window 1


await childpage.locator("(//input[@type='text'])[1]").fill("bharathygfre");
    
//Action in ChildWindow1:
await childpage1
  .locator("//input[@placeholder='Search']")
  .fill("AIITE");

      // Switch back to parent

await parentpage.bringToFront();
  await parentpage.locator("//span[text()='Open']").click();
    await page.waitForTimeout(3000);

});