import { test as base, expect } from "@playwright/test";
import { createSignUpPage } from "../pages/signUpPage.js";
import { createContactListPage } from "../pages/contactListPage.js";
import { createContactFormPage } from "../pages/contactFormPage.js";
import { createContactDetailsPage } from "../pages/contactDetailsPage.js";

export const test = base.extend({
  contactListPage: async ({ page }, use) => {
    const signUpPage = createSignUpPage(page);
    await signUpPage.open();
    await signUpPage.signUp({
      firstName: "Test",
      lastName: "User",
      email: `qa.${Date.now()}@example.com`,
      password: "Test@12345",
    });

    const contactListPage = createContactListPage(page);
    await expect(contactListPage.addContactButton).toBeVisible();
    await use(contactListPage);
  },

  contactFormPage: async ({ page }, use) => {
    await use(createContactFormPage(page));
  },

  contactDetailsPage: async ({ page }, use) => {
    await use(createContactDetailsPage(page));
  },
});

export { expect };