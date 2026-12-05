exports.RegisterPage = class RegisterPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.emailInput = page.getByPlaceholder("البريد الإلكتروني");
    this.passwordInput = page.getByPlaceholder("كلمة المرور", { exact: true });
    this.confirmPasswordInput = page.getByPlaceholder("تأكيد كلمة المرور");
    this.submitBtn = page.getByRole("button", { name: "إنشاء حساب" });

    this.successMessage = page.locator(".success");
    this.errorMessage = page.locator(".error");
    this.emptyFieldsError = page.getByText("يرجى تعبئة جميع الحقول");
    this.passwordLengthError = page.getByText(
      "كلمة المرور يجب أن تكون 6 أحرف على الأقل",
    );

    this.passwordToggle = page
      .locator(".password-wrapper")
      .nth(0)
      .locator(".toggle");
    this.confirmPasswordToggle = page
      .locator(".password-wrapper")
      .nth(1)
      .locator(".toggle");
  }

  async open() {
    await this.page.goto("/register");
  }

  async fillForm(email, password, confirmPassword) {
    if (email) await this.emailInput.fill(email);
    if (password) await this.passwordInput.fill(password);
    if (confirmPassword) await this.confirmPasswordInput.fill(confirmPassword);
  }

  async submit() {
    await this.submitBtn.click();
  }
};
