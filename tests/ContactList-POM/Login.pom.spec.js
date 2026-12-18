
import { test, expect } from "@playwright/test";
import { createLoginPage } from "../../pages/loginPage.js";

test.describe("Contact List - Login (POM)", () => {

    let loginPage;

    // Open login page before each test
    test.beforeEach(async ({ page }) => {
        loginPage = createLoginPage(page);
        await loginPage.open();
    });

    // CL001 - Verify login page elements
    test("CL001 - Verify login page elements are displayed", async ({ page }) => {
        await expect(page).toHaveTitle("Contact List App");
        await expect(loginPage.heading).toBeVisible();
        await expect(loginPage.emailInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.submitButton).toBeVisible();
    });

    // CL003 - Verify login with valid credentials
    test.fixme("CL003 - Verify login with valid credentials", async () => {
        // Needs a registered user (CL002) and the confirmed page after login.
        await loginPage.login("rajal.test001@example.com", "Test@12345");
    });

    // CL004 - Verify login with invalid password
    test("CL004 - Verify login with invalid password", async ({ page }) => {
        await loginPage.login("rajal.test001@example.com", "wrong123");

        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.heading).toBeVisible();

        await page.screenshot({
            path: "screenshots/CL004-wrong-password.png"
        });
    });

    // CL005 - Verify login with an unregistered email
    test("CL005 - Verify login with an unregistered email", async () => {
        await loginPage.login(
            "nobody.registered@example.com",
            "Test@12345"
        );

        await expect(loginPage.errorMessage).toBeVisible();
    });

    // CL006 - Verify login with empty email and password
    test("CL006 - Verify login with empty email and password", async () => {
        await loginPage.login("", "");

        // Placeholder check: replace it with the exact message from your Excel.
        await expect(loginPage.heading).toBeVisible();
    });

    // CL007 - Verify login with empty password
    test("CL007 - Verify login with empty password", async () => {
        await loginPage.login(
            "rajal.test001@example.com",
            ""
        );

        // Placeholder check: replace it with the exact message from your Excel.
        await expect(loginPage.heading).toBeVisible();
    });

    // CL008 - Verify login with empty email
    test("CL008 - Verify login with empty email", async () => {
        await loginPage.login("", "Test@12345");

        // Placeholder check: replace it with the exact message from your Excel.
        await expect(loginPage.heading).toBeVisible();
    });

    // CL009 - Verify login with an invalid email format
    test.skip("CL009 - Verify login with an invalid email format", async () => {
        // Skipped: the expected result is not confirmed by a manual run yet.
        await loginPage.login("abc", "Test@12345");

        await expect(loginPage.heading).toBeVisible();
    });

    // CL010 - Verify the password is masked
    test("CL010 - Verify the password is masked", async () => {
        await loginPage.passwordInput.fill("Test@12345");

        await expect(loginPage.passwordInput).toHaveAttribute(
            "type",
            "password"
        );
    });

});
