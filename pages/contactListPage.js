export function createContactListPage(page) {
  const addContactButton = page.locator("#add-contact");
  const logoutButton = page.locator("#logout");
  const rows = page.locator("xpath=//tr[td]");

  function rowByName(name) {
    return page.locator(
      `xpath=//tr[td[contains(normalize-space(.), '${name}')]]`,
    );
  }

  function emailCellOf(name) {
    return page.locator(
      `xpath=//td[contains(normalize-space(.), '${name}')]/following-sibling::td[contains(., '@')]`,
    );
  }

  async function openContact(name) {
    await rowByName(name).click();
  }

  async function logout() {
    await logoutButton.click();
  }

  return {
    addContactButton,
    rows,
    rowByName,
    emailCellOf,
    openContact,
    logout,
  };
}