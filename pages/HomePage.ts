import { Page, Locator, expect } from "@playwright/test";

export class HomePage {
    readonly page: Page;
    readonly productNames: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productNames = page.locator('[data-test="product-name"]');
    }

    async goToHomePage() {
        await this.page.goto("https://practicesoftwaretesting.com/");
    }

    async filterByCategory(categoryName: string) {
        await this.page.getByRole("checkbox", { name: categoryName }).check();
    }

    async expectAllProductsContain(categoryName: string) {
        const productNamePattern = new RegExp(categoryName, "i");

        await expect(this.productNames.first()).toContainText(productNamePattern);

        const count = await this.productNames.count();
        expect(count).toBeGreaterThan(0);

        for (let i = 0; i < count; i++) {
            await expect(this.productNames.nth(i)).toContainText(productNamePattern);
        }
    }
}
