const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../Pages/LoginPage");
const { LogoutPage } = require("../Pages/LogoutPage");

test("logged-out user is redirected from my orders to login", async ({
  page,
}) => {
  const loginPage = new LoginPage(page);
  const logoutPage = new LogoutPage(page);

  await logoutPage.openProtectedPage();

  await expect(page).toHaveURL(/\/login\/?([?#].*)?$/, { timeout: 15000 });
  await expect(loginPage.emailInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
});
