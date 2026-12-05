const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../Pages/LoginPage");

test.describe("Cross-Browser Login - A&Z Store", () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test("1. Login page loads correctly", async ({ page }) => {
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
  });

  test("2. Email and password fields accept input", async () => {
    await loginPage.fillCredentials(
      "browser.test@example.com",
      "TestPassword123!",
    );
    await expect(loginPage.emailInput).toHaveValue("browser.test@example.com");
    await expect(loginPage.passwordInput).toHaveValue("TestPassword123!");
  });

  test("3. Empty login form displays a validation message", async ({
    page,
  }) => {
    await loginPage.submit();
    await expect(page.getByText("يرجى تعبئة جميع الحقول")).toBeVisible();
  });

  test("4. Page content does not overflow horizontally", async ({ page }) => {
    const dimensions = await page.evaluate(() => ({
      viewportWidth: document.documentElement.clientWidth,
      pageWidth: document.documentElement.scrollWidth,
    }));

    expect(
      dimensions.pageWidth,
      `Unexpected horizontal overflow: viewport=${dimensions.viewportWidth}px, page=${dimensions.pageWidth}px`,
    ).toBeLessThanOrEqual(dimensions.viewportWidth);
  });
});
