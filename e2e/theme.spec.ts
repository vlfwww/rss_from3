import { expect, test, type Locator } from '@playwright/test';

async function expectThemeState(themeSwitch: Locator, theme: 'light' | 'dark') {
  await expect(themeSwitch).toHaveAttribute('aria-checked', String(theme === 'dark'));
  await expect(themeSwitch).toHaveText(theme === 'dark' ? 'Dark' : 'Light');
}

function readBackground(locator: Locator) {
  return locator.evaluate((element) => getComputedStyle(element).backgroundColor);
}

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

  const lightPageBackground = await readBackground(pageRoot);
  const lightCardBackground = await readBackground(productCard);

  const themeSwitch = page.getByRole('switch', { name: 'Dark theme' });
  await expectThemeState(themeSwitch, 'light');
  await themeSwitch.click();
  await expectThemeState(themeSwitch, 'dark');

  await expect.poll(() => readBackground(pageRoot)).not.toBe(lightPageBackground);
  await expect.poll(() => readBackground(productCard)).not.toBe(lightCardBackground);

  const darkPageBackground = await readBackground(pageRoot);
  const darkCardBackground = await readBackground(productCard);

  await page.reload();
  await expectThemeState(themeSwitch, 'dark');
  await expect.poll(() => readBackground(pageRoot)).toBe(darkPageBackground);
  await expect.poll(() => readBackground(productCard)).toBe(darkCardBackground);

  await themeSwitch.click();
  await expectThemeState(themeSwitch, 'light');
  await expect.poll(() => readBackground(pageRoot)).toBe(lightPageBackground);
  await expect.poll(() => readBackground(productCard)).toBe(lightCardBackground);
});
