import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com';

test('Sort, add 2 items to cart and checkout', async ({ page }) => {
  // Setup: Login
  await page.goto(BASE_URL);
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL(`${BASE_URL}/inventory.html`);

  // Action 1: Sort by Price High to Low
  await page.locator('[data-test="product-sort-container"]').selectOption('hilo');

  // Action 2: Add first 2 items (most expensive) to cart
  const addToCartButtons = page.locator('[data-test^="add-to-cart"]');
  await addToCartButtons.nth(0).click();
  await addToCartButtons.nth(0).click();

  // Action 3: Go to cart and verify badge shows 2
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(`${BASE_URL}/cart.html`);

  // Checkout: Fill first name, last name (from config), zip code
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill('John');
  await page.locator('[data-test="lastName"]').fill('Doe');
  await page.locator('[data-test="postalCode"]').fill('10000');
  await page.locator('[data-test="continue"]').click();

  // Verification: Click Finish and verify Thank you page
  await page.locator('[data-test="finish"]').click();
  await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
});