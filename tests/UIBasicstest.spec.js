const{test,expect}=require('@playwright/test');

test('Browser Context playright test',async ({browser}) =>
{
    

    const context=await browser.newContext();
    const page= await context.newPage();

    //bellow storing locator in variable here we wont use await
    const userName=page.locator('#username');
    const password=page.locator('#password');
    const signIn=page.locator('#signInBtn');
    const cardTitles=page.locator(".card-body a");

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());

    //css  type, fill
    await userName.fill("rahulshetty");
    await password.fill("Learning@830$3mK2");
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

    //clear the existing content from text field and again enter value
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();

    //get text based on nth(2),last() and first()
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());

//the below line will return emty array if i camment above two line due to wait issue

     const allTitles=await cardTitles.allTextContents();
    console.log(allTitles);


});

test('Page Playwright test',async({page})=>{

    await page.goto('https://google.com');
    //get title ->do assertion
     console.log(await page.title());
    await expect(page).toHaveTitle("Google");

})

test('UI Controls',async({page})=>{

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const userName=page.locator('#username');
    const signIn=page.locator('#signInBtn');
    const documentLink=page.locator("[href*='documents-request']");
    const dropdown=page.locator('select.form-control');
    await dropdown.selectOption("consult");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();

    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();

    await expect(documentLink).toHaveAttribute("class","blinkingText");


    //await page.pause();

})

test('@Child windows hadl', async ({browser})=>
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
 
 })


