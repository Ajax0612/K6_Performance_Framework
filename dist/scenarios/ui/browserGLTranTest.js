import { browser } from "k6/browser";
import { check } from "k6";
export const options = {
    scenarios: {
        browser: {
            executor: "shared-iterations",
            vus: 10,
            iterations: 40,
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
        await page.goto("https://pioneer.taxandrevenue.opengov.engineering/Employee/GlTransactions", { waitUntil: "networkidle" });
        await page.waitForSelector('button[class="btn btn-secondary btn-outline-tertiary"] span', { timeout: 15000 });
        await page.waitForSelector('li[id="GlTransactions_last"] a[class="page-link', { timeout: 15000 });
        const tableButton_last = await page.isVisible('li[id="GlTransactions_last"] a[class="page-link"]');
        // Validate and log results
        check(tableButton_last, { 'table button last is visible': (visible) => visible });
    }
    finally {
        if (!page.isClosed()) {
            page.close();
        }
    }
}
