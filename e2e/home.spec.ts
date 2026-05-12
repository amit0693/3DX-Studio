import { test, expect } from "@playwright/test";

test("homepage loads and shows CTA", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /3D Printing/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Get Instant Quote/i })).toBeVisible();
});

test("navigation links work", async ({ page }) => {
  await page.goto("/");
  await page.click("text=Services");
  await expect(page).toHaveURL("/services");
});

test("quote page accessible", async ({ page }) => {
  await page.goto("/quote");
  await expect(page.getByRole("heading", { name: /Request a Quote/i })).toBeVisible();
});
