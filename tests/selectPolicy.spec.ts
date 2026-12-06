import { expect, test } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { loginData } from '../test-data/loginData';

test('User memilih Policy pada Dashboard', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);

    await page.goto(loginData.dashboardPath);
    await expect(
        page.getByText(loginData.companyName, {exact: true}).first()).toBeVisible()
    
    await dashboardPage.selectPolicy(loginData.policyNo)
    await expect(dashboardPage.policyCard(loginData.policyNo))
    .toHaveAttribute('aria-pressed', 'true')

    await expect(page).toHaveURL((url) => {
        return(
            url.pathname === loginData.dashboardPath &&
            url.searchParams.get('policy') === loginData.policyNo
        );
    })
})