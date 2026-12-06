import { expect, test } from '@playwright/test';

test('manual refresh refetches active repository query', async ({ page }) => {
  let requests = 0;
  await page.route('https://api.github.com/search/repositories**', async (route) => {
    requests += 1;
    await route.fulfill({
      contentType: 'application/json',
      body: JSON.stringify({
        total_count: 1,
        items: [
          {
            id: requests,
            name: 'react',
            full_name: 'facebook/react',
            description: `Request ${requests}`,
            html_url: 'https://github.com/facebook/react',
            stargazers_count: 10,
            forks_count: 4,
            open_issues_count: 2,
            owner: { login: 'facebook', avatar_url: 'https://example.com/avatar.png' },
          },
        ],
      }),
    });
  });

  await page.goto('/?q=react&page=1');
  await expect(page.getByText('Request 1')).toBeVisible();
  await page.getByRole('button', { name: 'Refresh' }).click();
  await expect(page.getByText('Request 2')).toBeVisible();
  expect(requests).toBe(2);
});
