import { type Locator, type Page } from "playwright/test";

export class DashboardPage {
    constructor(private readonly page: Page) {}

    policyCard(policyNo: string): Locator {
        return this.page.getByRole('button').filter({
            hasText: policyNo,
        })
    }

    async selectPolicy(policyNo: string): Promise<void> {
        await this.policyCard(policyNo).click()
    }
}