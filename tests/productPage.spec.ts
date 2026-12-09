
import { test, expect } from '@playwright/test';

import { BASE_URL, USER_NAME, PASSWORD } from '../utils/envConfig';

import { ProductPage } from '../pages/ProductPage';
import { LoginPage } from '../pages/LoginPage';

import { LoginLocators } from '../locators/LoginLocators';
import { ProductLocators } from '../locators/ProductLocators';


test.describe("Product Page Validation", () => {

    let loginPage: LoginPage;
    let productPage: ProductPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);

        await page.goto(BASE_URL);

        await loginPage.login(USER_NAME, PASSWORD);

        await expect(page).toHaveURL(
            "https://www.saucedemo.com/inventory.html"
        );
    });


    test("Validate Logout Functionality", async ({ page }) => {

        const loginLocators = new LoginLocators(page);

        await productPage.logout();

        await expect(loginLocators.loginButton()).toBeVisible();

    });


    test("Validate About Page", async ({ page }) => {

        const productLocators = new ProductLocators(page);

        await productPage.about();

        await expect(productLocators.requestDemoLink()).toBeVisible();

        await expect(productLocators.tryItFree()).toBeVisible();

        await page.goBack();

        await expect(page).toHaveURL(
            "https://www.saucedemo.com/inventory.html"
        );

        await expect(productLocators.openMenuButton()).toBeVisible();

    });


    test("Validate Product Page", async ({ page }) => {

        await productPage.validateAllProductDisplayed();

    });

});
