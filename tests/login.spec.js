const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../Pages/LoginPage");

test.describe("Login form validation", () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test("shows an error when all fields are empty", async ({ page }) => {
    await loginPage.submit();
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      "يرجى تعبئة جميع الحقول",
    );
    await expect(page).toHaveURL(/\/login\/?([?#].*)?$/);
  });

  test("shows an error when a registered user enters the wrong password", async ({
    page,
  }) => {
    const email = process.env.TEST_USER_EMAIL;
    expect(email, "TEST_USER_EMAIL must be set in .env").toBeTruthy();

    await loginPage.login(email, "DefinitelyWrongPassword123!");
    await expect(loginPage.errorMessage).toBeVisible({ timeout: 30000 });
    await expect(loginPage.errorMessage).toContainText(
      "بيانات تسجيل الدخول غير صحيحة",
    );
    await expect(page).toHaveURL(/\/login\/?([?#].*)?$/);
  });

  test("shows an error when an unregistered email is used", async ({
    page,
  }) => {
    test.setTimeout(60000);
    const unregisteredEmail = `unregistered-qa-${Date.now()}@example.com`;

    await loginPage.login(unregisteredEmail, "Password123!");
    await expect(loginPage.errorMessage).toBeVisible({ timeout: 30000 });
    await expect(loginPage.errorMessage).toContainText(
      "بيانات تسجيل الدخول غير صحيحة",
    );
    await expect(page).toHaveURL(/\/login\/?([?#].*)?$/);
  });

  test("logs in successfully with valid credentials", async ({ page }) => {
    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;

    expect(email, "TEST_USER_EMAIL must be set in .env").toBeTruthy();
    expect(password, "TEST_USER_PASSWORD must be set in .env").toBeTruthy();

    await loginPage.login(email, password);
    await expect(page).not.toHaveURL(/\/login/, { timeout: 30000 });
    await expect(page.getByRole("button", { name: /الحساب/ })).toBeVisible({
      timeout: 15000,
    });
    await expect(loginPage.errorMessage).toBeHidden();
  });
});
