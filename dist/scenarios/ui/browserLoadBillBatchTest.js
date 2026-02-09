import { browser } from "k6/browser";
import { check } from "k6";
export const options = {
    scenarios: {
        browser: {
            executor: "shared-iterations",
            vus: 1,
            iterations: 1,
            options: { browser: { type: "chromium" } },
        },
    },
};
export default async function () {
    const page = await browser.newPage();
    try {
        // Go to login
        await page.goto("https://pioneer.taxandrevenue.opengov.engineering/Employee/Login", { waitUntil: "networkidle" });
        await page.waitForSelector('#employeeUsername', { timeout: 15000 });
        // Check login page
        const loginTitle = await page.title();
        check(null, { "OpenGov login page loaded": () => loginTitle.includes("Login") });
        // Fill and submit login form
        await page.type('#employeeUsername', "amore@opengov.com");
        await page.type('#employeePassword', "Ajinkya@123");
        await page.click('#employeeLoginSubmit');
        // ✅ Wait for a reliable element from the landing page
        await page.waitForSelector('#dashboardsDropdown', { timeout: 20000 }); // or #dashboardTitle / h1 if available
        const homepageTitle = await page.title();
        check(null, {
            "OpenGov Landing Page loaded": () => homepageTitle.includes("Landing Page"),
        });
        await page.goto("https://pioneer.taxandrevenue.opengov.engineering/Employee/InvoicePrintScreen", { waitUntil: "networkidle" });
        await page.waitForSelector('#printInvoice_SelectBatch', { timeout: 15000 });
        await page.selectOption('#printInvoice_SelectBatch', { label: '168 - 09/22/2025' });
        await page.click('#viewBatchInvoices');
        const table = page.locator('#InvoiceTable');
        await table.waitFor({ state: 'visible', timeout: 40000 });
        const tableButton_PrintAll = page.locator('.btn.btn-secondary.buttons-print.btn-outline-tertiary');
        await tableButton_PrintAll.waitFor({ state: 'visible', timeout: 40000 });
        const isVisible = await tableButton_PrintAll.isVisible();
        // Validate and log results
        check(isVisible, { 'PrintAll button is visible': (visible) => visible });
    }
    finally {
        if (!page.isClosed()) {
            page.close();
        }
    }
}
