import { test, expect } from '@playwright/test';

test('Test Case 22: Add to cart from Recommended items', async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    const recommendedItems = page.getByText('recommended items'); // РЕКОМЕНДОВАНІ ТОВАРИ ВИДИМІ
    await expect(recommendedItems).toBeVisible();
    const productName = await page.locator('.item > div > .product-image-wrapper .productinfo p').first().textContent();

    await page.locator('.item > div > .product-image-wrapper > .single-products > .productinfo > .btn').first().click(); // ДОДАВАННЯ ТОВАР В КОШИК
    await page.getByRole('paragraph').filter({ hasText: 'View Cart' }).click();

    await expect(page.getByRole('row', { name: new RegExp(productName!) })).toBeVisible(); // ТОВАР ДОБАВЛЕНО В КОШИК
});