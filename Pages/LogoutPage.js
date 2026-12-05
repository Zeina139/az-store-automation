class LogoutPage {
  constructor(page) {
    this.page = page;

    // Authenticated navigation
    this.myOrdersNavLink = page.getByRole("link", {
      name: "طلباتي",
    });

    // Account menu
    this.accountButton = page.getByRole("button", {
      name: /الحساب/,
    });

    this.userInfo = page.locator(".account-dropdown .user-info");

    this.logoutButton = page.locator(".account-dropdown button.logout");
  }

  // Open the account dropdown menu
  async openAccountMenu() {
    await this.accountButton.click();
  }

  // Log out the current user
  async logout() {
    await this.logoutButton.click();
  }

  // Navigate to a protected page
  async openProtectedPage() {
    await this.page.goto("/myorders", {
      waitUntil: "domcontentloaded",
    });
  }
}

module.exports = { LogoutPage };
