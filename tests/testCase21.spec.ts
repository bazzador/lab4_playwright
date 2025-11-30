import { test, expect } from '@playwright/test';

test('Test Case 21: Add review on product', async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    await page.getByRole('listitem').filter({ hasText: ' Products' }).click();
    const productsPage = page.getByText('All Products'); // СТОРІНКА ПРОДУКТІВ ВІДКРИЛАСЯ
    await expect(productsPage).toBeVisible();
    await page.getByRole('link', { name: ' View Product' }).first().click();
    const reviewSection = page.getByText('Write Your Review Thank you'); // СЕКЦІЯ ВІДГУКІВ ВИДИМА
    await expect(reviewSection).toBeVisible();
    await page.getByRole('textbox', { name: 'Your Name' }).fill('latysh');
    await page.getByRole('textbox', { name: 'Email Address', exact: true }).fill('vana95530@gmail.com');
    await page.getByRole('textbox', { name: 'Add Review Here!' }).fill('Test review!');
    await page.getByRole('button', { name: 'Submit' }).click();
    const successReview = page.getByText('Thank you for your review.'); // ВІДГУК ДОДАНО
    await expect(successReview).toBeVisible();
});