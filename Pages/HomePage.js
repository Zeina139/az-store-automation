exports.HomePage = class HomePage {
  constructor(page) {
    this.page = page;
    this.firstProductCard = page.locator(".products-grid .card").first();
    this.loginButtonInsideCard = this.firstProductCard
      .getByRole("button", { name: /سجل الدخول/ })
      .first();
  }

  async open() {
    await this.page.goto("/");
  }

  async hoverFirstProduct() {
    await this.firstProductCard.hover();
  }

  async clickLoginOnFirstProduct() {
    await this.loginButtonInsideCard.click();
  }
};
