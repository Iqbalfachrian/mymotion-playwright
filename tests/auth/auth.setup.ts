import { expect, test as setup } from "playwright/test";
import { LoginPage } from "../../pages/LoginPages";
import { loginData } from "../../test-data/loginData";

const authFile = 'playwright/.auth/user.json';

setup('login dan simpan sesi MyMotion', async ({ page, context }) => {
    const password = (globalThis as typeof globalThis & {
        process?: { env?: Record<string, string | undefined> }; 
    }).process?.env?.MYMOTION_PASSWORD;

    if(!password) {
        throw new Error('MYMOTION_PASSWORD belum diisi di file .env')
    }

    //PAKAI INI KARENA process.env.mymotion error mulu
    
    // const password = process.env.MYMOTION_PASSWORD
    // if(!password) {
    //     throw new Error('MYMOTION_PASSWORD belum diisi di file .env')
    // }

    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.selectCompany(loginData.companyName);
    await loginPage.fillPasswordAndLogin(password);

    await expect(page).toHaveURL((url) => {
        return url.pathname === loginData.dashboardPath
    });

    await expect(page.getByText(loginData.companyName, {exact: true}).first()).toBeVisible();
    await context.storageState({ path: authFile })
})