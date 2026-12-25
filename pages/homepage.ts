import { expect, Locator, Page } from '@playwright/test';

export class HomePage{
    page:Page;
    heading: Locator;
    getStartedButton: Locator;

    constructor(page:Page){
        this.page = page;
        this.heading = page.getByRole('heading', {name: 'Playwright enables reliable'});
        this.getStartedButton = page.getByRole('link' , {name: 'Get started'});
    }

    async navigate (){
        return await this.page.goto('https://playwright.dev/');
    }
    async verifyPage(){
        await expect(this.heading).toBeVisible();
    }
    async verifyGetStarted(){
        await expect(this.getStartedButton).toBeVisible();
    }
    async clickGetStarted(){
        await this.getStartedButton.click();
    }

}