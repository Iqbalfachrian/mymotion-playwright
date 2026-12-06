import {expect, test } from '@playwright/test'
import { LoginPage } from '../pages/LoginPages'
import { loginData } from '../test-data/loginData'

test('Sukses Login My Motion', async ({ page }) => {
    const password = (globalThis as typeof globalThis & {
        process?: { env?: Record<string, string | undefined> }
    }).process?.env?.MYMOTION_PASSWORD;

    if(!password) {
        throw new Error('MYMOTION_PASSWORD belum diisi di file .env')
    }

    const loginPage = new LoginPage(page)

    await loginPage.open();
    await loginPage.selectCompany(loginData.companyName);
    await loginPage.fillPasswordAndLogin(password);

    await expect(page).toHaveURL((url) => {
        return(
            url.pathname === loginData.dashboardPath &&
            url.searchParams.get('policy') === loginData.policyNo
        );
    });

    await expect(page.getByText(loginData.companyName, {exact: true}).first()
    ).toBeVisible()

})