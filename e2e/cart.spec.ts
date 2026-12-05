import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('https://fakestoreapi.com/products', async (route) => {
    await route.fulfill({
      json: [{ id: 1, title: 'Classic Tee', price: 25, image: '/tee.png' }],
    });
  });
});

test('adds a product to the cart', async ({ page }) => {
  await page.goto('/');

  const cartSummary = page.getByLabel('Cart summary');
  await expect(cartSummary).toContainText('0 items');
  await expect(cartSummary).toContainText('$0.00');

  await page.getByRole('button', { name: 'Add to cart' }).click();

  await expect(cartSummary).toContainText('1 items');
  await expect(cartSummary).toContainText('$25.00');

  await page.getByRole('link', { name: 'Cart' }).click();
  await expect(page.getByRole('heading', { name: 'Classic Tee' })).toBeVisible();
  await expect(page.getByLabel('Quantity', { exact: true })).toHaveText('1');
});

test('updates and removes a cart item when its quantity changes', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Cart' }).click();

  const cartItem = page.getByRole('listitem').filter({ hasText: 'Classic Tee' });
  const quantity = cartItem.getByLabel('Quantity', { exact: true });
  const cartSummary = page.getByLabel('Cart summary');

  await expect(quantity).toHaveText('1');
  await expect(page.getByText('1 items - $25.00')).toBeVisible();

  await cartItem.getByRole('button', { name: 'Increase Classic Tee quantity' }).click();
  await expect(quantity).toHaveText('2');
  await expect(cartSummary).toContainText('2 items');
  await expect(cartSummary).toContainText('$50.00');
  await expect(page.getByText('2 items - $50.00')).toBeVisible();

  await cartItem.getByRole('button', { name: 'Decrease Classic Tee quantity' }).click();
  await expect(quantity).toHaveText('1');
  await expect(cartSummary).toContainText('1 items');
  await expect(cartSummary).toContainText('$25.00');
  await expect(page.getByText('1 items - $25.00')).toBeVisible();

  await cartItem.getByRole('button', { name: 'Decrease Classic Tee quantity' }).click();
  await expect(page.getByText('Your cart is empty.')).toBeVisible();
  await expect(cartSummary).toContainText('0 items');
  await expect(cartSummary).toContainText('$0.00');
});

test('preserves the cart while navigating between products and cart', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add to cart' }).click();

  const cartSummary = page.getByLabel('Cart summary');
  await expect(cartSummary).toContainText('1 items');
  await expect(cartSummary).toContainText('$25.00');

  await page.getByRole('link', { name: 'Cart' }).click();
  await expect(page.getByRole('heading', { name: 'Classic Tee' })).toBeVisible();
  await expect(page.getByLabel('Quantity', { exact: true })).toHaveText('1');
  await expect(page.getByText('1 items - $25.00')).toBeVisible();

  await page.getByRole('link', { name: 'Products' }).click();
  await expect(page.getByText('In cart: 1', { exact: true })).toBeVisible();
  await expect(cartSummary).toContainText('1 items');
  await expect(cartSummary).toContainText('$25.00');

  await page.getByRole('link', { name: 'Cart' }).click();
  await expect(page.getByRole('heading', { name: 'Classic Tee' })).toBeVisible();
  await expect(page.getByLabel('Quantity', { exact: true })).toHaveText('1');
  await expect(page.getByText('1 items - $25.00')).toBeVisible();
});

test('restores the cart after reloading the page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Cart' }).click();

  await expect(page.getByLabel('Quantity', { exact: true })).toHaveText('1');
  await page.reload();

  await expect(page.getByRole('heading', { name: 'Classic Tee' })).toBeVisible();
  await expect(page.getByLabel('Quantity', { exact: true })).toHaveText('1');
  await expect(page.getByText('1 items - $25.00')).toBeVisible();
});
