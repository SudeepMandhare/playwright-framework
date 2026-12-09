import { Page } from "@playwright/test";

export class LoginLocators {

    constructor(private page: Page) {}

    usernameField = () =>
        this.page.getByRole('textbox', { name: 'Username' });

    passwordField = () =>
        this.page.getByRole('textbox', { name: 'Password' });

    loginButton = () =>
        this.page.getByRole('button', { name: 'Login' });
}