import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('homepage loads successfully', async ({page}) => {
 const homePage = new HomePage(page);
 await homePage.navigate();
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

})