class LoginPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.emailInput = page.getByPlaceholder("البريد الإلكتروني");
    this.passwordInput = page.getByPlaceholder("كلمة المرور");

    this.loginButton = page.getByRole("button", {
      name: "تسجيل الدخول",
    });

    this.errorMessage = page.locator(".error");
  }

  // Navigate to the login page
  async open() {
    await this.page.goto("/login", {
      waitUntil: "domcontentloaded",
    });
  }

  // Fill in the login credentials
  async fillCredentials(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  // Submit the login form
  async submit() {
    await this.loginButton.click();
  }

  // Perform the complete login process
  async login(email, password) {
    await this.fillCredentials(email, password);
    await this.submit();
  }
}

module.exports = { LoginPage };
