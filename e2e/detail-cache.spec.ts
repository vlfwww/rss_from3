import { expect, test, type Page } from '@playwright/test';

const searchResponse = {
  total_count: 1,
  items: [
    {
      id: 1,
      name: 'react',
      full_name: 'facebook/react',
      description: 'A JavaScript library',
      html_url: 'https://github.com/facebook/react',
      stargazers_count: 10,
      forks_count: 4,
      open_issues_count: 2,
      owner: { login: 'facebook', avatar_url: 'https://example.com/avatar.png' },
    },
  ],
};

const detailResponse = {
  ...searchResponse.items[0],
  language: 'JavaScript',
  created_at: '2013-05-24',
  updated_at: '2026-01-01',
  default_branch: 'main',
};

async function mockRepositoryRoutes(page: Page, onDetailRequest: () => void) {
  await page.route('https://api.github.com/search/repositories**', (route) =>
    route.fulfill({ json: searchResponse }),
  );
  await page.route('https://api.github.com/repos/facebook/react', (route) => {
    onDetailRequest();
    return route.fulfill({ json: detailResponse });
  });
}

test('reuses cached repository detail', async ({ page }) => {
  let detailRequests = 0;
  await mockRepositoryRoutes(page, () => {
    detailRequests += 1;
  });
  await page.goto('/?q=react&page=1');
  await page.getByRole('link', { name: /facebook\/react/iu }).click();
  await expect(page.getByRole('heading', { name: 'facebook/react' })).toBeVisible();
  await page.getByRole('button', { name: 'Back' }).click();
  await page.getByRole('link', { name: /facebook\/react/iu }).click();
  await expect(page.getByRole('heading', { name: 'facebook/react' })).toBeVisible();
  expect(detailRequests).toBe(1);
});
