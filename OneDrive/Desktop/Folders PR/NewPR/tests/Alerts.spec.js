const{test}= require('@playwright/test');

test('Alerts',async ({page})=>{

    await page.goto("https://www.leafground.com/alert.xhtml");

    //simple Alerts
    // page.on("dialog",async (dialog)=>{
    //  //to print that that in console(like Iam an simple Alert)
    //     console.log(dialog.message());
    //     await dialog.accept();
    // });
// await page.locator("(//*[text()='Show'])[1]").click();
//await page.waitForTimeout(3000);


//confirm Alerts:
// page.on("dialog",async (dialog)=>{
//     console.log(dialog.message());
//     await dialog.dismiss();
// })
//     await page.locator("(//*[text()='Show'])[2]").click();

// await page.waitForTimeout(3000);

//Prompt Alerts:
page.on("dialog",async (dialog)=>{
    console.log(dialog.message());
   await dialog.accept("Muruga");
} )
await page.locator("(//*[text()='Show'])[5]").click();
await page.waitForTimeout(3000);
})