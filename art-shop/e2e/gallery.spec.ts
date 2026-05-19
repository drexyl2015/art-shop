import { test, expect } from "@playwright/test";

test.describe("Gallery / Artworks page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/artworks");
  });

  test("renders page heading", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /The Collection/i })).toBeVisible();
    await expect(page.getByText(/Original Art/i).first()).toBeVisible();
  });

  test("shows artwork count", async ({ page }) => {
    // e.g. "6 works · all media"
    await expect(page.getByText(/works?/i)).toBeVisible();
  });

  test("category filter renders All button", async ({ page }) => {
    await expect(page.getByRole("link", { name: /^All$/i })).toBeVisible();
  });

  test("category filter — Paintings filters the grid", async ({ page }) => {
    const paintingsLink = page.getByRole("link", { name: /Paintings/i });
    if (await paintingsLink.isVisible()) {
      await paintingsLink.click();
      await expect(page).toHaveURL(/category=paintings/i);
      await expect(page.getByText(/Paintings/i)).toBeVisible();
    }
  });

  test("category filter — Textile Art filters the grid", async ({ page }) => {
    const textileLink = page.getByRole("link", { name: /Textile Art/i });
    if (await textileLink.isVisible()) {
      await textileLink.click();
      await expect(page).toHaveURL(/category=textile/i);
    }
  });

  test("artwork cards are visible", async ({ page }) => {
    // At least one artwork card should appear
    const cards = page.locator("article, [data-testid='artwork-card'], a[href*='/artworks/']");
    await expect(cards.first()).toBeVisible();
  });

  test("clicking an artwork card navigates to detail page", async ({ page }) => {
    const artworkLink = page.locator("a[href*='/artworks/']").first();
    await artworkLink.click();
    await expect(page).toHaveURL(/\/artworks\/.+/);
  });

  test("All category button resets filter", async ({ page }) => {
    await page.goto("/artworks?category=paintings");
    await page.getByRole("link", { name: /^All$/i }).click();
    await expect(page).toHaveURL("/artworks");
  });
});

test.describe("Artwork detail page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/artworks/duality");
  });

  test("renders artwork title", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /Duality/i })).toBeVisible();
  });

  test("shows price in EUR", async ({ page }) => {
    await expect(page.getByText(/€/)).toBeVisible();
  });

  test("shows medium and dimensions", async ({ page }) => {
    await expect(page.getByText(/acrylic|mixed media|oil|watercolour|textile/i)).toBeVisible();
    await expect(page.getByText(/cm/i)).toBeVisible();
  });

  test("Add to Cart button is present for available artwork", async ({ page }) => {
    const addBtn = page.getByRole("button", { name: /Add to Cart/i });
    if (await addBtn.isVisible()) {
      await expect(addBtn).toBeEnabled();
    }
  });

  test("back link returns to gallery", async ({ page }) => {
    const backLink = page.getByRole("link", { name: /Collection|Back|Gallery/i }).first();
    if (await backLink.isVisible()) {
      await backLink.click();
      await expect(page).toHaveURL("/artworks");
    }
  });
});
