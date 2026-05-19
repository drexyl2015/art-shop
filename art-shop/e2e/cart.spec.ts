import { test, expect } from "@playwright/test";

test.describe("Cart page — empty state", () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage so cart is always empty to start
    await page.goto("/");
    await page.evaluate(() => localStorage.clear());
    await page.goto("/cart");
  });

  test("shows empty cart message", async ({ page }) => {
    await expect(page.getByText(/Your cart is empty/i)).toBeVisible();
  });

  test("empty cart shows browse artworks link", async ({ page }) => {
    await expect(page.getByRole("link", { name: /Browse artworks/i })).toBeVisible();
  });

  test("browse artworks link navigates to gallery", async ({ page }) => {
    await page.getByRole("link", { name: /Browse artworks/i }).click();
    await expect(page).toHaveURL("/artworks");
  });
});

test.describe("Cart page — with items", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    // Seed cart via localStorage (Zustand persists to localStorage)
    await page.evaluate(() => {
      const state = {
        state: {
          items: [
            {
              artworkId: "duality",
              slug: "duality",
              title: "Duality",
              price: 1800,
              image: "/images/gallery/01.jpg",
            },
          ],
        },
        version: 0,
      };
      localStorage.setItem("art-shop-cart", JSON.stringify(state));
    });
    await page.goto("/cart");
  });

  test("shows cart heading", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /Your Cart/i })).toBeVisible();
  });

  test("shows seeded artwork title", async ({ page }) => {
    await expect(page.getByText(/Duality/i)).toBeVisible();
  });

  test("shows Order Summary panel", async ({ page }) => {
    await expect(page.getByText(/Order Summary/i)).toBeVisible();
    await expect(page.getByText(/Total/i)).toBeVisible();
  });

  test("Proceed to Checkout button is visible and enabled", async ({ page }) => {
    const btn = page.getByRole("button", { name: /Proceed to Checkout/i });
    await expect(btn).toBeVisible();
    await expect(btn).toBeEnabled();
  });

  test("remove item empties the cart", async ({ page }) => {
    await page.getByRole("button", { name: /Remove/i }).click();
    await expect(page.getByText(/Your cart is empty/i)).toBeVisible();
  });
});
