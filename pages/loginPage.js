
export function createLoginPage(page) {

    // Locators
    const emailInput = page.locator("#email");
    const passwordInput = page.locator("xpath=//input[@id='password']");
    const submitButton = page.getByRole("button", { name: "Submit" });
    const heading = page.getByRole("heading", { name: "Contact List App" });
    const errorMessage = page.getByText("Incorrect  username or password");

    // Open login page
    async function open() {
        await page.goto("/");
    }

    // Login function
    async function login(email, password) {
        await emailInput.fill(email);
        await passwordInput.fill(password);
        await submitButton.click();
    }

    // Return locators and methods
    return {
        emailInput,
        passwordInput,
        submitButton,
        heading,
        errorMessage,
        open,
        login
    };
}
