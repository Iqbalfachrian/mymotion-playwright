import { expect, test } from "playwright/test";
import { loginData } from "../test-data/loginData";

test('Membuka Dashboard menggunakan Sesi Tersimpan', async ({ page }) => {
    await page.goto(loginData.dashboardPath);

    await expect(page).toHaveURL((url) => {
        return url.pathname === loginData.dashboardPath
    });

    await expect(
        page.getByText(loginData.companyName, {exact: true}).first()).toBeVisible()
})