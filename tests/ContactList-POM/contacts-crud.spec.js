import { test, expect } from "../../fixtures/contactFixtures.js";
import { fullContact, requiredContact } from "../../test-data/contacts.js";

async function addContact(contactListPage, contactFormPage, contact) {
  await contactListPage.addContactButton.click();
  await contactFormPage.fillForm(contact);
  await contactFormPage.submit();
}

test.describe("Contact List - Contacts (CRUD)", () => {
  test.beforeEach(() => {
    test.slow();
  });

  test.describe("Add", () => {
    test("CT001 - Add a new contact with all fields", async ({
      contactListPage,
      contactFormPage,
    }) => {
      await addContact(contactListPage, contactFormPage, fullContact);
      await expect(contactListPage.rowByName("Asha Tamang")).toBeVisible();
    });

    test("CT002 - Add a new contact with only the required fields", async ({
      contactListPage,
      contactFormPage,
    }) => {
      await addContact(contactListPage, contactFormPage, requiredContact);
      await expect(contactListPage.rowByName("Binod Rai")).toBeVisible();
    });

    test.fixme("CT012 - Cancel adding a new contact", async ({
      contactListPage,
      contactFormPage,
    }) => {
      // Waiting for the manual run: confirm that a Cancel button exists.
      await contactListPage.addContactButton.click();
      await contactFormPage.fillForm({ firstName: "Asha" });
      await contactFormPage.cancel();
      await expect(contactListPage.addContactButton).toBeVisible();
    });
  });

  test.describe("View and edit", () => {
    test("CT003 - A saved contact appears in the list", async ({
      contactListPage,
      contactFormPage,
    }) => {
      await addContact(contactListPage, contactFormPage, fullContact);
      await expect(contactListPage.emailCellOf("Asha Tamang")).toContainText(
        fullContact.email,
      );
    });

    test("CT004 - View contact details", async ({
      contactListPage,
      contactFormPage,
      contactDetailsPage,
    }) => {
      await addContact(contactListPage, contactFormPage, fullContact);
      await contactListPage.openContact("Asha Tamang");
      await expect(contactDetailsPage.details).toContainText(fullContact.phone);
      await expect(contactDetailsPage.details).toContainText(fullContact.city);
    });

    test("CT005 - Edit an existing contact", async ({
      contactListPage,
      contactFormPage,
      contactDetailsPage,
    }) => {
      await addContact(contactListPage, contactFormPage, fullContact);
      await contactListPage.openContact("Asha Tamang");
      await expect(contactFormPage.fields.firstName).toHaveValue("Asha");
      await contactFormPage.fillForm({
        lastName: "Sherpa",
        phone: "9811111111",
      });
      await contactFormPage.submit();
      await expect(contactDetailsPage.details).toContainText("Sherpa");
      await expect(contactDetailsPage.details).toContainText("9811111111");
    });
  });

  test.describe("Delete", () => {
    test("CT006 - Delete a contact", async ({
      contactListPage,
      contactFormPage,
      contactDetailsPage,
    }) => {
      await addContact(contactListPage, contactFormPage, fullContact);
      await contactListPage.openContact("Asha Tamang");
      await contactDetailsPage.deleteAndAccept();
      await expect(contactListPage.rowByName("Asha Tamang")).toHaveCount(0);
    });

    test("CT007 - Cancel the deletion of a contact", async ({
      contactListPage,
      contactFormPage,
      contactDetailsPage,
    }) => {
      await addContact(contactListPage, contactFormPage, fullContact);
      await contactListPage.openContact("Asha Tamang");
      await contactDetailsPage.deleteAndCancel();
      await contactDetailsPage.backToList();
      await expect(contactListPage.rowByName("Asha Tamang")).toBeVisible();
    });
  });

  test.describe("Validation", () => {
    test("CT008 - Empty first name is rejected", async ({
      contactListPage,
      contactFormPage,
    }) => {
      await addContact(contactListPage, contactFormPage, {
        firstName: "",
        lastName: "Tamang",
      });
      await expect(contactFormPage.errorMessage).toBeVisible();
    });

    test("CT009 - Empty last name is rejected", async ({
      contactListPage,
      contactFormPage,
    }) => {
      await addContact(contactListPage, contactFormPage, {
        firstName: "Asha",
        lastName: "",
      });
      await expect(contactFormPage.errorMessage).toBeVisible();
    });

    test("CT010 - Invalid email format is rejected", async ({
      contactListPage,
      contactFormPage,
    }) => {
      await addContact(contactListPage, contactFormPage, {
        firstName: "Asha",
        lastName: "Tamang",
        email: "abc",
      });
      await expect(contactFormPage.errorMessage).toBeVisible();
    });

    test("CT011 - Invalid date of birth is rejected", async ({
      contactListPage,
      contactFormPage,
    }) => {
      await addContact(contactListPage, contactFormPage, {
        firstName: "Asha",
        lastName: "Tamang",
        birthdate: "99-99-9999",
      });
      await expect(contactFormPage.errorMessage).toBeVisible();
    });
  });

  test.describe("List and session", () => {
    test("CT013 - The contact list of a new user is empty", async ({
      contactListPage,
    }) => {
      await expect(contactListPage.rows).toHaveCount(0);
    });

    test("CT014 - Add two contacts and verify both appear", async ({
      contactListPage,
      contactFormPage,
    }) => {
      await addContact(contactListPage, contactFormPage, fullContact);
      await addContact(contactListPage, contactFormPage, requiredContact);
      await expect(contactListPage.rows).toHaveCount(2);
    });

    test("CT015 - Log out from the contact list", async ({
      page,
      contactListPage,
    }) => {
      await contactListPage.logout();
      await expect(
        page.getByRole("heading", { name: "Contact List App" }),
      ).toBeVisible();
    });
  });
});
