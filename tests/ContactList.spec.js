
// Import Playwright test and assertion functions
import { test, expect } from "@playwright/test";

test.describe("Contact List - Login", () => {
  test.beforeEach(async ({ page }) => {
    // Navigate using baseURL from playwright.config.js
    await page.goto("/");
  });

  test("CL001 - Verify login page elements are displayed", async ({ page }) => {
    await expect(page).toHaveTitle("Contact List App");
    await expect(
      page.getByRole("heading", { name: "Contact List App" }),
    ).toBeVisible();
    await expect(page.locator("#email")).toBeVisible();
    await expect(page.locator("#password")).toBeVisible();
    await expect(page.getByRole("button", { name: "Submit" })).toBeVisible();
  });

  test("CL003 - Verify login with valid credentials", async ({
    page,
  }) => {
    // Needs a registered user (CL002) and the confirmed page after login.
    await page.locator("#email").fill("rajal.test001@example.com");
    await page.locator("#password").fill("Test@12345");
    await page.getByRole("button", { name: "Submit" }).click();
  });

  test("CL004 - Verify login with invalid password", async ({ page }) => {
    await page.locator("#email").fill("rajal.test001@example.com");
    await page.locator("#password").fill("wrong123");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(
      page.getByText("Incorrect username or password"),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Contact List App" }),
    ).toBeVisible();
  });

  test("CL005 - Verify login with an unregistered email", async ({ page }) => {
    await page.locator("#email").fill("nobody.registered@example.com");
    await page.locator("#password").fill("Test@12345");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(
      page.getByText("Incorrect username or password"),
    ).toBeVisible();
  });

  test("CL006 - Verify login with empty email and password", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "Submit" }).click();
    // Placeholder check: replace it with the exact message from your Excel.
    await expect(
      page.getByRole("heading", { name: "Contact List App" }),
    ).toBeVisible();
  });

  test("CL007 - Verify login with empty password", async ({ page }) => {
    await page.locator("#email").fill("rajal.test001@example.com");
    await page.getByRole("button", { name: "Submit" }).click();
    // Placeholder check: replace it with the exact message from your Excel.
    await expect(
      page.getByRole("heading", { name: "Contact List App" }),
    ).toBeVisible();
  });

  test("CL008 - Verify login with empty email", async ({ page }) => {
    await page.locator("#password").fill("Test@12345");
    await page.getByRole("button", { name: "Submit" }).click();
    // Placeholder check: replace it with the exact message from your Excel.
    await expect(
      page.getByRole("heading", { name: "Contact List App" }),
    ).toBeVisible();
  });

  test("CL009 - Verify login with an invalid email format", async ({
    page,
  }) => {
    await page.locator("#email").fill("abc");
    await page.locator("#password").fill("Test@12345");
    await page.getByRole("button", { name: "Submit" }).click();
    // Placeholder check: replace it with the exact message from your Excel.
    await expect(
      page.getByRole("heading", { name: "Contact List App" }),
    ).toBeVisible();
  });

  test("CL010 - Verify the password is masked", async ({ page }) => {
    await page.locator("#password").fill("Test@12345");
    await expect(page.locator("#password")).toHaveAttribute("type", "password");
  });
});
