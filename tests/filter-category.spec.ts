import { test } from "@playwright/test";
import { HomePage } from "../pages/HomePage";

test("Filter tools by category", async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goToHomePage();
  await homePage.filterByCategory("Hammer");
  await homePage.expectAllProductsContain("Hammer");
});
