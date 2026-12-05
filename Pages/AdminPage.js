class AdminPage {
  constructor(page) {
    this.page = page;

    // Admin navigation
    this.adminNavLink = page.getByRole("link", {
      name: "لوحة التحكم",
    });

    // Dashboard
    this.adminPanel = page.getByText("Admin Panel", {
      exact: true,
    });

    this.dashboardHeading = page.getByRole("heading", {
      name: "Admin Dashboard",
      exact: true,
    });

    // Products management
    this.productsLink = page.getByRole("link", {
      name: "Products",
    });

    this.productsHeading = page.getByRole("heading", {
      name: "Products",
      exact: true,
    });

    this.addProductButton = page.getByRole("button", {
      name: /Add Product/i,
    });

    // Orders management
    this.ordersLink = page.getByRole("link", {
      name: "Orders",
    });

    this.ordersHeading = page.getByRole("heading", {
      name: /Orders Management/i,
    });
  }

  // Navigate directly to an admin route
  async openRoute(path) {
    await this.page.goto(path, {
      waitUntil: "commit",
      timeout: 30000,
    });
  }

  // Open the admin dashboard through navigation
  async openDashboard() {
    await this.adminNavLink.click();
  }

  // Open products management through the sidebar
  async openProducts() {
    await this.productsLink.click();
  }

  // Open orders management through the sidebar
  async openOrders() {
    await this.ordersLink.click();
  }
}

module.exports = { AdminPage };
