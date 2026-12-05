const { test, expect } = require("@playwright/test");
const { MailSlurp } = require("mailslurp-client");
const { RegisterPage } = require("../Pages/RegisterPage");
const { LoginPage } = require("../Pages/LoginPage");

test("registers a new user and verifies their email", async ({ page }) => {
  test.setTimeout(120000);

  const apiKey = process.env.MAILSLURP_API_KEY;
  expect(apiKey, "MAILSLURP_API_KEY must be set in .env").toBeTruthy();

  const mailslurp = new MailSlurp({ apiKey });
  const inbox = await mailslurp.createInbox();
  expect(inbox.id).toBeTruthy();

  const uniqueEmail = inbox.emailAddress;
  console.log("Created a fresh test inbox:", uniqueEmail);

  const registerPage = new RegisterPage(page);
  const loginPage = new LoginPage(page);

  // 1. Fill and submit registration form
  await registerPage.open();
  await registerPage.fillForm(uniqueEmail, "QaTest2002!", "QaTest2002!");
  await registerPage.submit();

  await expect(registerPage.successMessage).toBeVisible({ timeout: 15000 });
  await expect(registerPage.successMessage).toContainText(uniqueEmail);
  await expect(registerPage.errorMessage).toBeHidden();
  console.log("Registration success message displayed.");

  // 2. Wait for verification email
  console.log("Waiting for the verification email...");
  const email = await mailslurp.waitForLatestEmail(inbox.id, 60000, true);
  expect(email.subject).toContain("Confirm Your Signup");

  const content = [
    email.body || "",
    email.bodyExcerpt || "",
    typeof email.html === "string" ? email.html : "",
  ].join("\n");
  const urls = content.match(/https?:\/\/[^\s"'<>]+/g) || [];

  const verificationUrl = urls
    .map((url) => url.replace(/&/g, "&").replace(/[),.;]+$/, ""))
    .find((url) => /\/auth\/v1\/verify\?/i.test(url));

  expect(
    verificationUrl,
    "A Supabase verification link should exist in the email",
  ).toBeTruthy();
  console.log("Verification link found.");

  // 3. Open verification link
  await page.goto(verificationUrl, {
    waitUntil: "domcontentloaded",
    timeout: 30000,
  });

  const currentUrl = page.url();
  if (
    currentUrl.includes("error_code=otp_expired") ||
    currentUrl.includes("error=access_denied")
  ) {
    throw new Error(`Email verification failed. Current URL: ${currentUrl}`);
  }

  await page.waitForURL(
    (url) => url.pathname.replace(/\/+$/, "") === "/login",
    { timeout: 20000 },
  );
  await expect(page).toHaveURL(/\/login\/?([?#].*)?$/);

  // 4. Log in with the newly registered account
  await loginPage.login(uniqueEmail, "QaTest2002!");
  await expect(page).not.toHaveURL(/\/login\/?([?#].*)?$/, { timeout: 30000 });
  console.log("Newly registered user logged in successfully.");
});
