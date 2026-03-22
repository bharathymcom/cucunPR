const{test}= require('@playwright/test');

test('Select',async ({page})=>{

await page .goto("https://testautomationpractice.blogspot.com/");

//await page.selectOption('#country',{index:1});
//await page.selectOption('#country',{value:'uk'});
//await page.selectOption("#country",{label:"United States"});

//Is Multiple dropdowns-only tell boolean value-true or false

// const isMultiple = await page.locator("#colors").evaluate((el)=>el.multiple);
// console.log(isMultiple);

//to print all dropdowns names in console:

// const options=await page.locator("#colors").allTextContents();
// console.log(options);

//Selecting multiple options
 await page.selectOption('#colors',[
    {index:2},
    {value:'yellow'},
    {label:'Green'},
]);

//to select first selected dropdowns under get already selected dropdowns to print in console:

const firstSelector=await page.locator("#colors option:checked").first().textContent();
console.log(firstSelector);

await page.waitForTimeout(5000);

});
 