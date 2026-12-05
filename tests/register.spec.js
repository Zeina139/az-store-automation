const { test, expect } = require("@playwright/test");
const { RegisterPage } = require("../Pages/RegisterPage");

test.describe("Registration form validation", () => {
  let registerPage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    await registerPage.open();
  });

  test("shows an error when all fields are empty", async () => {
    await registerPage.submit();
    await expect(registerPage.emptyFieldsError).toBeVisible();
  });

  test("shows an error when the password is shorter than six characters", async () => {
    await registerPage.fillForm("qa-test@example.com", "12345", "12345");
    await registerPage.submit();

    await expect(registerPage.passwordLengthError).toBeVisible();
  });

  test("shows an error when passwords do not match", async () => {
    await registerPage.fillForm(
      "qa-test@example.com",
      "Secret123",
      "Different123",
    );
    await registerPage.submit();

    await expect(registerPage.errorMessage).toContainText(
      "كلمتا المرور غير متطابقتين",
    );
  });

  test("shows an error when Supabase rejects an invalid email", async ({
    page,
  }) => {
    await registerPage.fillForm("zeinaurwa44@", "1234567", "1234567");

    const signupResponse = page.waitForResponse(
      (response) =>
        response.url().includes("/auth/v1/signup") &&
        response.request().method() === "POST",
    );

    await registerPage.submit();
    const response = await signupResponse;

    expect(response.status()).toBe(400);
    await expect(registerPage.errorMessage).toContainText(
      "حدث خطأ أثناء إنشاء الحساب",
    );
    await expect(registerPage.successMessage).toBeHidden();
    await expect(page).toHaveURL(/\/register/);
  });

  test("toggles password visibility", async () => {
    await registerPage.passwordInput.fill("Secret123");
    await expect(registerPage.passwordInput).toHaveAttribute(
      "type",
      "password",
    );

    await registerPage.passwordToggle.click();
    await expect(registerPage.passwordInput).toHaveAttribute("type", "text");

    await registerPage.passwordToggle.click();
    await expect(registerPage.passwordInput).toHaveAttribute(
      "type",
      "password",
    );
  });
});
