import { test, expect } from "@playwright/test";

test("adding a product from its page displays it in the shopping cart", async ({ page }) => {
  await page.goto("https://practicesoftwaretesting.com");

  await page.getByRole("heading", { name: "Combination Pliers", exact: true }).click();
  await expect(page).toHaveURL(/\/product\/[^/]+$/);
  await expect(page.getByRole("heading", { name: "Combination Pliers", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByRole("alert", { name: "Product added to shopping cart." })).toBeVisible();

  await page.getByRole("link", { name: "cart", exact: true }).click();

  await expect(page.getByRole("table")).toBeVisible();
  await expect(page.getByRole("row", { name: /Combination Pliers/ })).toBeVisible();
});
