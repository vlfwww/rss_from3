import { expect, test } from '@playwright/test';

test('searches and paginates repositories', async ({ page }) => {
  await page.route('https://api.github.com/search/repositories**', async (route) => {
    const url = new URL(route.request().url());
    const pageNumber = url.searchParams.get('page') ?? '1';
    await route.fulfill({
      contentType: 'application/json',
      body: JSON.stringify({
        total_count: 20,
        items: [
          {
            id: Number(pageNumber),
            name: `repo-${pageNumber}`,
            full_name: `facebook/repo-${pageNumber}`,
            description: 'Mock repository',
            html_url: 'https://github.com/facebook/repo',
            stargazers_count: 10,
            forks_count: 4,
            open_issues_count: 2,
            owner: { login: 'facebook', avatar_url: 'https://example.com/avatar.png' },
          },
        ],
      }),
    });
  });

  await page.goto('/?q=facebook&page=1');
  await expect(page.getByText('facebook/repo-1')).toBeVisible();
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page).toHaveURL(/page=2/u);
  await expect(page.getByText('facebook/repo-2')).toBeVisible();
});
