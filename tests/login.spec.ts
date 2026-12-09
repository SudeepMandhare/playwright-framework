import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage';
import { BASE_URL, USER_NAME, PASSWORD } from '../utils/envConfig';
test('Login to SauceDemo using valid credentials', async({page})=>
{
    const loginPage = new LoginPage(page)
    await page.goto(BASE_URL); 
    await loginPage.login(USER_NAME, PASSWORD)

    await expect (page).toHaveURL("https://www.saucedemo.com/inventory.html")
})