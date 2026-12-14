# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MoreValidations.spec.js >> Visual
- Location: tests\MoreValidations.spec.js:40:1

# Error details

```
Error: expect(Buffer).toMatchSnapshot(expected) failed

  693369 pixels (ratio 0.76 of all image pixels) are different.

  Snapshot: landing.png

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - link "About" [ref=e4] [cursor=pointer]:
      - /url: https://about.google/?fg=1&utm_source=google-IN&utm_medium=referral&utm_campaign=hp-header
    - link "Store" [ref=e5] [cursor=pointer]:
      - /url: https://store.google.com/IN?utm_source=hp_header&utm_medium=google_ooo&utm_campaign=GS100042&hl=en-IN
    - generic [ref=e7]:
      - generic [ref=e8]:
        - link "Gmail" [ref=e10] [cursor=pointer]:
          - /url: https://mail.google.com/mail/&ogbl
        - link "Search for Images" [ref=e12] [cursor=pointer]:
          - /url: https://www.google.com/imghp?hl=en&ogbl
          - text: Images
      - button "Google apps" [ref=e15] [cursor=pointer]
      - link "Sign in" [ref=e20] [cursor=pointer]:
        - /url: https://accounts.google.com/ServiceLogin?hl=en&passive=true&continue=https://www.google.com/&ec=futura_exp_og_so_72776762_e
  - img "Google" [ref=e23]
  - search [ref=e31]:
    - generic [ref=e33]:
      - generic [ref=e35]:
        - combobox "Search" [active] [ref=e42]
        - generic [ref=e44]:
          - button "Search by voice" [ref=e45] [cursor=pointer]
          - button "Search by image" [ref=e48] [cursor=pointer]
      - generic [ref=e52]:
        - button "Google Search" [ref=e53] [cursor=pointer]
        - button "I'm Feeling Lucky" [ref=e54] [cursor=pointer]
  - generic [ref=e57]:
    - text: "Google offered in:"
    - link "हिन्दी" [ref=e58] [cursor=pointer]:
      - /url: https://www.google.com/setprefs?sig=0_QNkr-rp0imE41Jn0hdkQYAXAUkk%3D&hl=hi&source=homepage&sa=X&ved=2ahUKEwjlhdm4-6KYAxViFjQIHWwLKOcQ2ZgBegQIABAV
    - link "বাংলা" [ref=e59] [cursor=pointer]:
      - /url: https://www.google.com/setprefs?sig=0_QNkr-rp0imE41Jn0hdkQYAXAUkk%3D&hl=bn&source=homepage&sa=X&ved=2ahUKEwjlhdm4-6KYAxViFjQIHWwLKOcQ2ZgBegQIABAW
    - link "తెలుగు" [ref=e60] [cursor=pointer]:
      - /url: https://www.google.com/setprefs?sig=0_QNkr-rp0imE41Jn0hdkQYAXAUkk%3D&hl=te&source=homepage&sa=X&ved=2ahUKEwjlhdm4-6KYAxViFjQIHWwLKOcQ2ZgBegQIABAX
    - link "मराठी" [ref=e61] [cursor=pointer]:
      - /url: https://www.google.com/setprefs?sig=0_QNkr-rp0imE41Jn0hdkQYAXAUkk%3D&hl=mr&source=homepage&sa=X&ved=2ahUKEwjlhdm4-6KYAxViFjQIHWwLKOcQ2ZgBegQIABAY
    - link "தமிழ்" [ref=e62] [cursor=pointer]:
      - /url: https://www.google.com/setprefs?sig=0_QNkr-rp0imE41Jn0hdkQYAXAUkk%3D&hl=ta&source=homepage&sa=X&ved=2ahUKEwjlhdm4-6KYAxViFjQIHWwLKOcQ2ZgBegQIABAZ
    - link "ગુજરાતી" [ref=e63] [cursor=pointer]:
      - /url: https://www.google.com/setprefs?sig=0_QNkr-rp0imE41Jn0hdkQYAXAUkk%3D&hl=gu&source=homepage&sa=X&ved=2ahUKEwjlhdm4-6KYAxViFjQIHWwLKOcQ2ZgBegQIABAa
    - link "ಕನ್ನಡ" [ref=e64] [cursor=pointer]:
      - /url: https://www.google.com/setprefs?sig=0_QNkr-rp0imE41Jn0hdkQYAXAUkk%3D&hl=kn&source=homepage&sa=X&ved=2ahUKEwjlhdm4-6KYAxViFjQIHWwLKOcQ2ZgBegQIABAb
    - link "മലയാളം" [ref=e65] [cursor=pointer]:
      - /url: https://www.google.com/setprefs?sig=0_QNkr-rp0imE41Jn0hdkQYAXAUkk%3D&hl=ml&source=homepage&sa=X&ved=2ahUKEwjlhdm4-6KYAxViFjQIHWwLKOcQ2ZgBegQIABAc
    - link "ਪੰਜਾਬੀ" [ref=e66] [cursor=pointer]:
      - /url: https://www.google.com/setprefs?sig=0_QNkr-rp0imE41Jn0hdkQYAXAUkk%3D&hl=pa&source=homepage&sa=X&ved=2ahUKEwjlhdm4-6KYAxViFjQIHWwLKOcQ2ZgBegQIABAd
  - contentinfo [ref=e68]:
    - generic [ref=e69]: India
    - generic [ref=e70]:
      - generic [ref=e71]:
        - link "Advertising" [ref=e72] [cursor=pointer]:
          - /url: https://www.google.com/intl/en_in/ads/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1
        - link "Business" [ref=e73] [cursor=pointer]:
          - /url: https://www.google.com/services/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpbfooter&fg=1
        - link "How Search works" [ref=e74] [cursor=pointer]:
          - /url: https://google.com/search/howsearchworks/?fg=1
      - generic [ref=e75]:
        - link "Privacy" [ref=e76] [cursor=pointer]:
          - /url: https://policies.google.com/privacy?hl=en-IN&fg=1
        - link "Terms" [ref=e77] [cursor=pointer]:
          - /url: https://policies.google.com/terms?hl=en-IN&fg=1
        - button "Settings" [ref=e81] [cursor=pointer]
```

# Test source

```ts
  1  | const{test,expect}=require('@playwright/test');
  2  | 
  3  | //test.describe.configure({mode:'parallel'});
  4  | test.describe.configure({mode:'serial'});
  5  | test('popup validation', async({page})=>{
  6  | 
  7  |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  8  |     // await page.goto("http://google.com");
  9  |     // await page.goBack();
  10 |     // await page.goForward();
  11 | 
  12 |     await expect(page.locator("#displayed-text")).toBeVisible();
  13 |     await page.locator("#hide-textbox").click();
  14 |     await expect(page.locator("#displayed-text")).toBeHidden();
  15 |     // page.pause();
  16 |     page.on('dailog',dailog=>dailog.accept());
  17 |     await page.locator("#confirmbtn").click();
  18 |     await page.locator("#mousehover").hover();
  19 | 
  20 |     const framesPage=page.frameLocator("#courses-iframe");
  21 |     await framesPage.locator("li a[href*='lifetime-access']:visible").click();
  22 |     const textCheck=await  framesPage.locator(".text h2").textContent();
  23 |     console.log(textCheck.split(" ")[1]);
  24 | 
  25 | })
  26 | test("Screenshot and Visual compparision",async({page})=>
  27 |     {
  28 |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  29 |     await expect(page.locator("#displayed-text")).toBeVisible();
  30 |     //take screenshot at element level(locator level)
  31 |     await page.locator('#displayed-text').screenshot({path:'partialscreenshot.png'});
  32 |     await page.locator("#hide-textbox").click();
  33 |     //take pull page screenshot
  34 |     await page.screenshot({path:'screenshot.png'});
  35 |     await expect(page.locator("#displayed-text")).toBeHidden();
  36 |     
  37 | })
  38 | 
  39 | //ScreenShot - store -> ScreenShot->
  40 | test("Visual",async({page})=>
  41 |     {
  42 |     await page.goto("https://www.google.com/");
> 43 |     expect(await page.screenshot()).toMatchSnapshot('landing.png')
     |                                     ^ Error: expect(Buffer).toMatchSnapshot(expected) failed
  44 |   
  45 |     
  46 | });
```