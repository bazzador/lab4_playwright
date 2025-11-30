import { test, expect } from '@playwright/test';

let userEmail = '';

test.beforeEach('Signup new User', async ({ page }) => {
    userEmail = `vana95530+${Date.now()}@gmail.com`;
    await page.goto('https://automationexercise.com/');

    await page.getByRole('listitem').filter({ hasText: 'Signup / Login' }).click();

    await page.getByRole('textbox', { name: 'Name' }).fill('latysh');
    await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill(userEmail);
    await page.getByRole('button', { name: 'Signup' }).click();

    await page.getByRole('radio', { name: 'Mr.' }).check();
    await page.getByRole('textbox', { name: 'Password *' }).fill('123123!');
    await page.locator('#days').selectOption('3');
    await page.locator('#months').selectOption('3');
    await page.locator('#years').selectOption('2003');
    await page.getByRole('textbox', { name: 'First name *' }).fill('.');
    await page.getByRole('textbox', { name: 'Last name *' }).fill('.');
    await page.getByRole('textbox', { name: 'Address * (Street address, P.' }).fill('.');
    await page.getByLabel('Country *').selectOption('Israel');
    await page.getByRole('textbox', { name: 'State *' }).fill('.');
    await page.getByRole('textbox', { name: 'City * Zipcode *' }).fill('.');
    await page.locator('#zipcode').fill('.');
    await page.getByRole('textbox', { name: 'Mobile Number *' }).fill('.');
    await page.getByRole('button', { name: 'Create Account' }).click();

    const successSignup = page.getByText('Account Created! Congratulations! Your new account has been successfully'); // УСПІШНА РЕЄСТРАЦІЯ
    await expect(successSignup).toBeVisible();
    await page.getByRole('link', { name: 'Continue' }).click();

    await page.getByRole('listitem').filter({ hasText: 'Logout' }).click();

    await page.getByRole('listitem').filter({ hasText: 'Home' }).click();
});

test('Test Case 2: Login User with correct email and password', async ({ page }) => {
    await page.goto('https://automationexercise.com/');

    await page.getByRole('listitem').filter({ hasText: 'Signup / Login' }).click();
    const loginScreen = page.getByText('Login to your account Login OR New User Signup! Signup'); // ВІДКРИВСЯ ЕКРАН ЛОГІНУ
    await expect(loginScreen).toBeVisible();
    await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill(userEmail);
    await page.getByRole('textbox', { name: 'Password' }).fill('123123!');
    await page.getByRole('button', { name: 'Login' }).click();
    const successLogin = page.getByText('Logged in as latysh'); // УСПІШНИЙ ЛОГІН
    await expect(successLogin).toBeVisible();
    await page.getByRole('link', { name: ' Delete Account' }).click();
    const successDelete = page.getByText('Account Deleted!'); // АККАУНТ ВИДАЛЕНО
    await expect(successDelete).toBeVisible();
    await page.getByRole('link', { name: 'Continue' }).click();
});