import { Page } from "@playwright/test";
import { LoginLocators } from "../locators/LoginLocators";

export class LoginPage {

    private locators: LoginLocators;

    constructor(private page: Page) {
        this.locators = new LoginLocators(page);
    }

    async login(username: string, password: string) {

        await this.locators.usernameField().fill(username);

        await this.locators.passwordField().fill(password);

        await this.locators.loginButton().click();
    }
}