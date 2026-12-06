import { expect, test } from '@playwright/test';

test('shows loading and error states', async ({ page }) => {
  await page.route('https://api.github.com/search/repositories**', async (route) => {
    await page.waitForTimeout(150);
    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Unavailable' }),
    });
  });

  await page.goto('/?q=react&page=1');
  await expect(page.getByText('Loading repositories...')).toBeVisible();
  await expect(page.getByRole('alert')).toContainText('Unable to load repositories');
});
