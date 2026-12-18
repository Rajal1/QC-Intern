export function createSignUpPage(page) {
  const signUpButton = page.getByRole("button", { name: "Sign up" });
  const firstNameInput = page.locator("#firstName");
  const lastNameInput = page.locator("#lastName");
  const emailInput = page.locator("#email");
  const passwordInput = page.locator("#password");
  const submitButton = page.getByRole("button", { name: "Submit" });

  async function open() {
    await page.goto("/");
    await signUpButton.click();
  }

  async function signUp(user) {
    await firstNameInput.fill(user.firstName);
    await lastNameInput.fill(user.lastName);
    await emailInput.fill(user.email);
    await passwordInput.fill(user.password);
    await submitButton.click();
  }

  return { open, signUp };
}