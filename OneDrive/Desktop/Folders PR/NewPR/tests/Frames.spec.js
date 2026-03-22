
const{test}=require('@playwright/test');

test('four',async ({page})=>{
await page.goto("https://flexatsup.hdfcbank.com/netbanking/");
//await page.locator('//input[@type="text"]').fill("bharathy");

//to go with index(not working)
// const frames = await page.frames();
// console.log(frames.length);

// const frame = frames[0];
// await frame.fill("//input[@type='text']", 'bharathy');

//1. Using Frame Name or ID (working)

// const frame = page
// .frame ({name:"login_page"});
// await frame.fill("//input[@type='text']",'bharathy');

//2. Using Frame Locator(working)
await page
.frameLocator("frame[name='login_page']")
.locator("//input[@type='text']")
.fill("Malani")
}

)