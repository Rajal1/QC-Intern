export function createContactFormPage(page) {
  const fields = {
    firstName: page.locator("#firstName"),
    lastName: page.locator("#lastName"),
    birthdate: page.locator("#birthdate"),
    email: page.locator("#email"),
    phone: page.locator("#phone"),
    street1: page.locator("#street1"),
    street2: page.locator("#street2"),
    city: page.locator("#city"),
    stateProvince: page.locator("#stateProvince"),
    postalCode: page.locator("#postalCode"),
    country: page.locator("#country"),
  };
  const submitButton = page.getByRole("button", { name: "Submit" });
  const cancelButton = page.getByRole("button", { name: "Cancel" });
  const errorMessage = page.locator("#error");

  async function fillForm(contact) {
    for (const [fieldName, value] of Object.entries(contact)) {
      await fields[fieldName].fill(value);
    }
  }

  async function submit() {
    await submitButton.click();
  }

  async function cancel() {
    await cancelButton.click();
  }

  return { fields, errorMessage, fillForm, submit, cancel };
}