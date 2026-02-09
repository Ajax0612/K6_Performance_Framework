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

        await page.goto("https://pioneer.taxandrevenue.opengov.engineering/Employee/TransactionRegister", { waitUntil: "networkidle" });

        await page.waitForSelector('#searchStartDate', { timeout: 15000 });

        await page.fill('#searchStartDate', toHtmlDateFormat('01/01/2025'));
        await page.fill('#searchEndDate', toHtmlDateFormat('09/28/2025'));
        await page.click('input[value="Submit"]');


        const table = await page.locator('#tranRegisterTable_wrapper');
        await table.waitFor({ state: 'visible', timeout: 40000 })



        const tableButton_Next = await page.isVisible('li[id="tranRegisterTable_next"] a[class="page-link"]');

        // Validate and log results
        check(tableButton_Next, { 'table button Next is visible': (visible) => visible });
    }
    finally {
        if (!page.isClosed()) {
            page.close();
        }
    }
}


function toHtmlDateFormat(date: string): string {
    const [month, day, year] = date.split('/');
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}

