const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../Pages/LoginPage");

test.describe("Mobile Login - A&Z Store", () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test("1. Login page loads correctly on mobile", async ({ page }) => {
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
  });

  test("2. User can enter email and password on mobile", async () => {
    await loginPage.fillCredentials(
      "mobile.test@example.com",
      "TestPassword123!",
    );
    await expect(loginPage.emailInput).toHaveValue("mobile.test@example.com");
    await expect(loginPage.passwordInput).toHaveValue("TestPassword123!");
  });

  test("3. Empty login form displays a validation message", async ({
    page,
  }) => {
    await loginPage.submit();
    await expect(page.getByText("يرجى تعبئة جميع الحقول")).toBeVisible();
  });

  test("4. Login page has no horizontal overflow on mobile", async ({
    page,
  }) => {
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
