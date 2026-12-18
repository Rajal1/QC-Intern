import { test, expect } from "@playwright/test";

test("A - login page opens", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
});

test("B - wrong password shows error", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("wrong_password");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.locator("[data-test='error']")).toBeVisible();
});

test("C - valid login opens products page", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByText("Products")).toBeVisible();
});

test.skip("D - empty login shows error", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.locator("[data-test='error']")).toBeVisible();
});

  test("E - navigation functions", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    console.log("Title:", await page.title());
    console.log("URL before login:", page.url());

    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL(/inventory/);
    console.log("URL after login:", page.url());

    await page.reload();
    console.log("URL after reload:", page.url());

    await page.goBack();
    console.log("URL after goBack:", page.url());

    await page.goForward();
    console.log("URL after goForward:", page.url());
  });

