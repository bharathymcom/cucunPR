const{test}=require('@playwright/test');

test.only('Webtable',async ({page}) =>{

    await page.goto("https://www.nseindia.com/");
//    const  data= await page.locator('//table[@class="table align-middle"]//tr[4]//td[2]');
//   console.log(await data.textContent());
//   const row=await page.locator('//table[@class="table align-middle"]//tr[2]');
//   console.log(await row.allTextContents());


 //to get all rows alternative way
const rows = page.locator('//table[@class="table align-middle"]//tr');

const count = await rows.count();

for (let i = 0; i < count; i++) {
  console.log(await rows.nth(i).textContent());
}


    
    });