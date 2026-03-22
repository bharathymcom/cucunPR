
const{test}= require('@playwright/test')

test('Mouse',async ({page})=>{

    //await page.goto('https://www.google.com/');
    await page.goto('https://www.leafground.com/drag.xhtml');


    //right click
   // await page.mouse.click(200,200,{button:'right'});

    //moveToElement or hover
    //await page.locator("//a[text()='Gmail']").hover();

    //to click()
    //await page.locator("//a[text()='Gmail']").click();

    //double click;
        //await page.locator("//a[text()='Gmail']").dblclick();

    //drag and drop:
    const source=await page.locator("//p[text()='Drag to target']");
 const target=await page.locator("//*[text()='Drop here']");
 
 await source.dragTo(target);


 });


