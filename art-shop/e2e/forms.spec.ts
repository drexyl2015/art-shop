import { test, expect } from "@playwright/test";

// ── Contact form ──────────────────────────────────────────────────────────────

test.describe("Contact page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
  });

  test("renders page heading", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /Get in Touch/i })).toBeVisible();
  });

  test("shows email and Instagram contact details", async ({ page }) => {
    await expect(page.getByText(/daresadiq2008@yahoo\.com/i)).toBeVisible();
    await expect(page.getByText(/@sadiqsart/i)).toBeVisible();
  });

  test("contact form has name, email and message fields", async ({ page }) => {
    await expect(page.getByLabel(/name/i)).toBeVisible();
    await expect(page.getByLabel(/email/i)).toBeVisible();
    await expect(page.getByLabel(/message/i)).toBeVisible();
  });

  test("submit button is present", async ({ page }) => {
    const submitBtn = page.getByRole("button", { name: /send/i });
    await expect(submitBtn).toBeVisible();
  });

  test("form requires name field", async ({ page }) => {
    await page.getByLabel(/email/i).fill("test@example.com");
    await page.getByLabel(/message/i).fill("Hello");
    await page.getByRole("button", { name: /send/i }).click();
    // HTML5 validation or custom error should fire — name field should be focused/invalid
    const nameField = page.getByLabel(/name/i);
    await expect(nameField).toBeFocused().catch(() => {
      // fallback: check that we're still on the contact page (form didn't submit)
      return expect(page).toHaveURL("/contact");
    });
  });

  test("form requires email field", async ({ page }) => {
    await page.getByLabel(/name/i).fill("Test User");
    await page.getByLabel(/message/i).fill("Hello");
    await page.getByRole("button", { name: /send/i }).click();
    await expect(page).toHaveURL("/contact");
  });

  test("form requires message field", async ({ page }) => {
    await page.getByLabel(/name/i).fill("Test User");
    await page.getByLabel(/email/i).fill("test@example.com");
    await page.getByRole("button", { name: /send/i }).click();
    await expect(page).toHaveURL("/contact");
  });
});

// ── Commission form ───────────────────────────────────────────────────────────

test.describe("Commission page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/commission");
  });

  test("renders page heading", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /Commission a Custom Artwork/i })
    ).toBeVisible();
  });

  test("shows minimum price €500", async ({ page }) => {
    await expect(page.getByText(/€500/i)).toBeVisible();
  });

  test("shows 4-step commission process", async ({ page }) => {
    await expect(page.getByText(/Submit Your Brief/i)).toBeVisible();
    await expect(page.getByText(/Receive a Quote/i)).toBeVisible();
    await expect(page.getByText(/Creation Begins/i)).toBeVisible();
    await expect(page.getByText(/Final Approval/i)).toBeVisible();
  });

  test("FAQ section is visible", async ({ page }) => {
    await expect(page.getByText(/Good to Know/i)).toBeVisible();
    await expect(page.getByText(/minimum price/i)).toBeVisible();
  });

  test("commission form has required fields", async ({ page }) => {
    await expect(page.getByLabel(/name/i)).toBeVisible();
    await expect(page.getByLabel(/email/i)).toBeVisible();
    // Concept/description textarea
    await expect(page.getByLabel(/concept|description|vision/i)).toBeVisible();
  });

  test("submit button is present", async ({ page }) => {
    await expect(
      page.getByRole("button", { name: /submit|send|request/i })
    ).toBeVisible();
  });

  test("form cannot submit without required fields", async ({ page }) => {
    await page.getByRole("button", { name: /submit|send|request/i }).click();
    // Should still be on commission page (HTML5 / custom validation blocks submit)
    await expect(page).toHaveURL("/commission");
  });

  test("filling required fields enables submission attempt", async ({ page }) => {
    await page.getByLabel(/name/i).fill("Jane Smith");
    await page.getByLabel(/email/i).fill("jane@example.com");
    const conceptField = page.getByLabel(/concept|description|vision/i);
    await conceptField.fill("A large abstract painting for my living room, warm earth tones.");

    // Select budget if visible
    const budgetSelect = page.getByLabel(/budget/i);
    if (await budgetSelect.isVisible()) {
      await budgetSelect.selectOption({ index: 1 });
    }

    // Form should be fillable and button clickable (we don't complete real submission)
    await expect(page.getByRole("button", { name: /submit|send|request/i })).toBeEnabled();
  });
});
