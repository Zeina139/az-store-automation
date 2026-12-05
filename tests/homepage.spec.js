const { test, expect } = require("@playwright/test");
const { HomePage } = require("../Pages/HomePage");

test("guest is redirected to login when clicking a product action", async ({
  page,
}) => {
  const homePage = new HomePage(page);

  await homePage.open();
  await expect(homePage.firstProductCard).toBeVisible();

  await homePage.hoverFirstProduct();
  await expect(homePage.loginButtonInsideCard).toBeVisible();

  await homePage.clickLoginOnFirstProduct();

  await expect(page).toHaveURL(/\/login(?:\?.*)?$/);
});
