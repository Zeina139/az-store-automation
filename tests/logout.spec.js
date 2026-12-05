const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../Pages/LoginPage");
const { LogoutPage } = require("../Pages/LogoutPage");

test("User login, verify state, logout, and verify route security", async ({
  page,
}) => {
  test.setTimeout(60000);

  const email = process.env.TEST_USER_EMAIL;
  const password = process.env.TEST_USER_PASSWORD;

  expect(email, "TEST_USER_EMAIL must be set in .env").toBeTruthy();
  expect(password, "TEST_USER_PASSWORD must be set in .env").toBeTruthy();

  const loginPage = new LoginPage(page);
  const logoutPage = new LogoutPage(page);

  await loginPage.open();
  await loginPage.login(email, password);

  await expect(page).not.toHaveURL(/\/login(?:[?#].*)?$/, { timeout: 30000 });
  await expect(logoutPage.myOrdersNavLink).toBeVisible({ timeout: 15000 });

  await logoutPage.openAccountMenu();
  await expect(logoutPage.userInfo).toHaveText(email);
  await expect(logoutPage.logoutButton).toBeVisible();

  await logoutPage.logout();
  await expect(page).toHaveURL(/\/login\/?([?#].*)?$/, { timeout: 15000 });
  await expect(logoutPage.myOrdersNavLink).toBeHidden();

  await logoutPage.openProtectedPage();
  await expect(page).toHaveURL(/\/login\/?([?#].*)?$/, { timeout: 15000 });
  await expect(loginPage.emailInput).toBeVisible();
});
