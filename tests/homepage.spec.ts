import { test, expect, response } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('homepage loads successfully', async ({page}) => {
 const homePage = new HomePage(page);
 const response = await homePage.navigate();
 await expect(response.status()).toBe(200);
 await homePage.verifyPage();
 await homePage.verifyGetStarted();
});

test('Get started button works', async ({page})=> {
const homePage = new HomePage(page);
await homePage.navigate();
await homePage.clickGetStarted();
await expect(page).toHaveURL('https://playwright.dev/docs/intro');
})

test('Invaild page shows apporite response', async ({page}) => {
const response = await page.goto('https://playwright.dev/invaild'); 
if (response === null){
    throw new Error('no response received');
}
expect(response.status()).toBe(404);
})