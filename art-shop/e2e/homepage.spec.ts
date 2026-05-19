import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders hero section with headline and CTA buttons", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /Art that lives/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Browse the Collection/i }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /About the Artist/i })).toBeVisible();
  });

  test("stats bar is visible", async ({ page }) => {
    await expect(page.getByText(/Every piece is one of a kind/i)).toBeVisible();
    await expect(page.getByText(/Worldwide shipping/i)).toBeVisible();
    await expect(page.getByText(/Secure checkout via Stripe/i)).toBeVisible();
  });

  test("How It Works section renders both paths", async ({ page }) => {
    await expect(page.getByText(/Buy from the Collection/i)).toBeVisible();
    await expect(page.getByText(/Commission Custom Art/i)).toBeVisible();
    await expect(page.getByText(/Starting from/i)).toBeVisible();
    await expect(page.getByText("€500")).toBeVisible();
  });

  test("Browse the Collection CTA navigates to artworks", async ({ page }) => {
    await page.getByRole("link", { name: /Browse the Collection/i }).first().click();
    await expect(page).toHaveURL("/artworks");
  });

  test("Start a Commission CTA navigates to commission page", async ({ page }) => {
    await page.getByRole("link", { name: /Start a Commission/i }).click();
    await expect(page).toHaveURL("/commission");
  });

  test("Instagram gallery section renders", async ({ page }) => {
    await expect(page.getByText(/@sadiqsart/i).first()).toBeVisible();
    await expect(page.getByText(/From the Studio/i)).toBeVisible();
  });

  test("Contact CTA links to contact page", async ({ page }) => {
    await page.getByRole("link", { name: /Send a message/i }).click();
    await expect(page).toHaveURL("/contact");
  });

  test("page title is set", async ({ page }) => {
    await expect(page).toHaveTitle(/Sadiq/i);
  });
});
