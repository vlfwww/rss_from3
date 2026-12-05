import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('https://fakestoreapi.com/products', async (route) => {
    await route.fulfill({
      json: [{ id: 1, title: 'Classic Tee', price: 25, image: '/tee.png' }],
    });
  });
});

test('toggles and preserves the theme across reloads', async ({ page }) => {
  await page.goto('/');

  const pageRoot = page.locator('html');
  const productCard = page.getByRole('article');
  await expect(productCard).toBeVisible();

  const lightPageBackground = await pageRoot.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );
  const lightCardBackground = await productCard.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();

  await expect
    .poll(() => pageRoot.evaluate((element) => getComputedStyle(element).backgroundColor))
    .not.toBe(lightPageBackground);
  await expect
    .poll(() => productCard.evaluate((element) => getComputedStyle(element).backgroundColor))
    .not.toBe(lightCardBackground);

  const darkPageBackground = await pageRoot.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );
  const darkCardBackground = await productCard.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );

  await page.reload();
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
  await expect
    .poll(() => pageRoot.evaluate((element) => getComputedStyle(element).backgroundColor))
    .toBe(darkPageBackground);
  await expect
    .poll(() => productCard.evaluate((element) => getComputedStyle(element).backgroundColor))
    .toBe(darkCardBackground);

  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.getByRole('button', { name: 'Switch to dark theme' })).toBeVisible();
  await expect
    .poll(() => pageRoot.evaluate((element) => getComputedStyle(element).backgroundColor))
    .toBe(lightPageBackground);
  await expect
    .poll(() => productCard.evaluate((element) => getComputedStyle(element).backgroundColor))
    .toBe(lightCardBackground);
});
