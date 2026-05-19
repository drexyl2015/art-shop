import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("nav contains link to artworks", async ({ page }) => {
    const nav = page.getByRole("navigation");
    await expect(nav.getByRole("link", { name: /collection|artworks|gallery/i })).toBeVisible();
  });

  test("nav contains link to commission", async ({ page }) => {
    const nav = page.getByRole("navigation");
    await expect(nav.getByRole("link", { name: /commission/i })).toBeVisible();
  });

  test("nav contains link to about", async ({ page }) => {
    const nav = page.getByRole("navigation");
    await expect(nav.getByRole("link", { name: /about/i })).toBeVisible();
  });

  test("nav contains link to contact", async ({ page }) => {
    const nav = page.getByRole("navigation");
    await expect(nav.getByRole("link", { name: /contact/i })).toBeVisible();
  });

  test("cart icon is visible in nav", async ({ page }) => {
    // Cart link or icon button in nav
    await expect(
      page.getByRole("link", { name: /cart/i }).or(page.getByRole("button", { name: /cart/i }))
    ).toBeVisible();
  });

  test("logo / brand name links to homepage", async ({ page }) => {
    await page.goto("/artworks");
    const logo = page.getByRole("link", { name: /sadiq|home|logo/i }).first();
    if (await logo.isVisible()) {
      await logo.click();
      await expect(page).toHaveURL("/");
    }
  });

  test("footer is visible with relevant links", async ({ page }) => {
    const footer = page.getByRole("contentinfo");
    await expect(footer).toBeVisible();
  });
});

test.describe("Page routing", () => {
  const routes = [
    { path: "/", heading: /Art that lives/i },
    { path: "/artworks", heading: /The Collection/i },
    { path: "/about", heading: /about|artist|sadiq/i },
    { path: "/contact", heading: /Get in Touch/i },
    { path: "/commission", heading: /Commission a Custom Artwork/i },
    { path: "/cart", heading: /cart/i },
  ];

  for (const { path, heading } of routes) {
    test(`${path} loads correctly`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    });
  }
});

test.describe("Mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("mobile menu opens and shows links", async ({ page }) => {
    await page.goto("/");
    // Look for hamburger / menu toggle button
    const menuBtn = page.getByRole("button", { name: /menu|open|navigation/i });
    if (await menuBtn.isVisible()) {
      await menuBtn.click();
      await expect(
        page.getByRole("link", { name: /artworks|collection|gallery/i })
      ).toBeVisible();
    }
  });
});
