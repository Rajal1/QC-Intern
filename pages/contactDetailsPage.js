export function createContactDetailsPage(page) {
  const editButton = page.locator("#edit-contact");
  const deleteButton = page.locator("#delete");
  const returnButton = page.locator("#return");
  const details = page.locator("body");

  async function edit() {
    await editButton.click();
  }

  async function deleteAndAccept() {
    page.once("dialog", (dialog) => dialog.accept());
    await deleteButton.click();
  }

  async function deleteAndCancel() {
    page.once("dialog", (dialog) => dialog.dismiss());
    await deleteButton.click();
  }

  async function backToList() {
    await returnButton.click();
  }

  return { details, edit, deleteAndAccept, deleteAndCancel, backToList };
}