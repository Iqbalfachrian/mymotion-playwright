import { type Locator, type Page } from "playwright/test";

export class LoginPage {
    readonly passwordInput: Locator;
    readonly buttonLogin: Locator

    constructor(private readonly page: Page) {
        this.passwordInput = page.getByPlaceholder('Masukkan kata sandi');
        this.buttonLogin = page.getByRole('button', {name: 'Masuk'})
    }

    async open(): Promise<void> {
        await this.page.goto('/cozy');
    }

    async selectCompany(companyName: string): Promise<void> {
        await this.page.getByRole('button', {
            name: `Masuk dengan ${companyName}`,
            exact: true
        }).click()
    }

    async fillPasswordAndLogin(password: string): Promise<void> {
        await this.passwordInput.fill(password)
        await this.buttonLogin.click();
    }
}