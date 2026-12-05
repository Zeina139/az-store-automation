const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../Pages/LoginPage");
const { AdminPage } = require("../Pages/AdminPage");

const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const TEST_USER_EMAIL = process.env.TEST_USER_EMAIL;
const TEST_USER_PASSWORD = process.env.TEST_USER_PASSWORD;

const ADMIN_PATHS = ["/admin", "/admin/products", "/admin/orders"];

test.describe("Admin access control", () => {
  test.setTimeout(90_000);

  test("admin can access the dashboard, products, and orders pages", async ({
    page,
  }) => {
    test.skip(
      !ADMIN_EMAIL || !ADMIN_PASSWORD,
      "Set ADMIN_EMAIL and ADMIN_PASSWORD in the local .env file.",
    );

    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);

    await loginPage.open();
    await loginPage.login(ADMIN_EMAIL, ADMIN_PASSWORD);
    await expect(page).not.toHaveURL(/\/login(?:[/?#]|$)/, { timeout: 25000 });

    await expect(adminPage.adminNavLink).toBeVisible({ timeout: 20000 });

    await adminPage.openDashboard();
    await expect(page).toHaveURL(/\/admin\/?$/);
    await expect(adminPage.adminPanel).toBeVisible();
    await expect(adminPage.dashboardHeading).toBeVisible();

    await adminPage.openProducts();
    await expect(page).toHaveURL(/\/admin\/products\/?$/);
    await expect(adminPage.productsHeading).toBeVisible();
    await expect(adminPage.addProductButton).toBeVisible();

    await adminPage.openOrders();
    await expect(page).toHaveURL(/\/admin\/orders\/?$/);
    await expect(adminPage.ordersHeading).toBeVisible();
  });

  test("regular user cannot access any admin route", async ({ page }) => {
    test.skip(
      !TEST_USER_EMAIL || !TEST_USER_PASSWORD,
      "Set TEST_USER_EMAIL and TEST_USER_PASSWORD in the local .env file.",
    );

    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);

    await loginPage.open();
    await loginPage.login(TEST_USER_EMAIL, TEST_USER_PASSWORD);

    await expect(page).not.toHaveURL(/\/login(?:[/?#]|$)/, {
      timeout: 25000,
    });

    for (const path of ADMIN_PATHS) {
      await adminPage.openRoute(path);

      await expect(page).toHaveURL(/\/?$/, {
        timeout: 20000,
      });

      await expect(adminPage.adminPanel).toHaveCount(0);
    }
  });

  test("guest cannot access any admin route", async ({ page }) => {
    const adminPage = new AdminPage(page);

    for (const path of ADMIN_PATHS) {
      await adminPage.openRoute(path);

      await expect(page).toHaveURL(/\/?$/, {
        timeout: 20000,
      });

      await expect(adminPage.adminPanel).toHaveCount(0);
    }
  });
});
