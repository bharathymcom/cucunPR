const{test}=require('@playwright/test');

test('testten',async({page})=>{
//page screenshot

// await page.goto("https://www.google.com/");
// await page.screenshot({path : 'screenshots/home.png'})

//full page screeshot

// await page.goto("https://www.facebook.com/");
 await page.screenshot({path : 'screenshots/home2.png',fullPage : true})

 //Element screeshot

  await page.goto("https://www.facebook.com/");
const email = await page.locator("//input[@type='text']");
await email.screenshot({path : 'screenshots/email.png'})

//

}
);