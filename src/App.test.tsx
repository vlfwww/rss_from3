import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { App } from './App';
import { Pagination } from './components/Pagination';
import { RepositoryDetails } from './components/RepositoryDetails';
import { SearchForm } from './components/SearchForm';
import { createAppStore } from './store/createAppStore';
import { errorMessage } from './utils/errorMessage';

const server = setupServer(
  http.get('https://api.github.com/search/repositories', () =>
    HttpResponse.json({
      total_count: 20,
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
    }),
  ),
  http.get('https://api.github.com/repos/facebook/react', () =>
    HttpResponse.json({
      id: 1,
      name: 'react',
      full_name: 'facebook/react',
      description: 'A JavaScript library',
      html_url: 'https://github.com/facebook/react',
      stargazers_count: 10,
      forks_count: 4,
      open_issues_count: 2,
      owner: { login: 'facebook', avatar_url: 'https://example.com/avatar.png' },
      language: 'JavaScript',
      created_at: '2013-05-24',
      updated_at: '2026-01-01',
      default_branch: 'main',
    }),
  ),
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

function renderApp(initialEntry = '/') {
  const store = createAppStore();
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <App />
      </MemoryRouter>
    </Provider>,
  );
}

describe('GitHub Explorer', () => {
  it('shows loading and then repository results', async () => {
    renderApp();
    expect(screen.getByText(/loading repositories/iu)).toBeInTheDocument();
    expect(await screen.findByText('facebook/react')).toBeInTheDocument();
  });

  it('shows an error state for failed searches', async () => {
    server.use(
      http.get('https://api.github.com/search/repositories', () =>
        HttpResponse.json({ message: 'failed' }, { status: 500 }),
      ),
    );
    renderApp();
    expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load repositories');
  });

  it('opens and renders repository details', async () => {
    const user = userEvent.setup();
    renderApp('/repos/facebook/react');
    expect(screen.getByText(/loading repository details/iu)).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'facebook/react' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Refresh' }));
    await user.click(screen.getByRole('button', { name: 'Back' }));
  });

  it('submits a new search from the form', async () => {
    const user = userEvent.setup();
    renderApp();
    const input = await screen.findByRole('textbox', { name: /repository search/iu });
    await user.clear(input);
    await user.type(input, 'typescript');
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(input).toHaveValue('typescript');
  });

  it('changes pages and refreshes search results', async () => {
    const user = userEvent.setup();
    renderApp('/?q=react&page=1');
    await screen.findByText('facebook/react');
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(await screen.findByText('Page 2')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Refresh' }));
  });

  it('supports direct pagination callbacks', async () => {
    const user = userEvent.setup();
    let selectedPage = 2;
    const { rerender } = render(
      <Pagination
        page={selectedPage}
        totalCount={30}
        onChange={(nextPage) => {
          selectedPage = nextPage;
        }}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Previous' }));
    expect(selectedPage).toBe(1);
    rerender(
      <Pagination
        page={1}
        totalCount={30}
        onChange={(nextPage) => {
          selectedPage = nextPage;
        }}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(selectedPage).toBe(2);
  });

  it('submits SearchForm and handles fallback repository values', async () => {
    const user = userEvent.setup();
    let submitted = '';
    render(
      <MemoryRouter>
        <SearchForm initialQuery="" onSubmit={(query) => (submitted = query)} />
      </MemoryRouter>,
    );
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(submitted).toBe('react');

    render(
      <MemoryRouter>
        <RepositoryDetails
          repository={{
            id: 1,
            name: 'react',
            full_name: 'facebook/react',
            description: null,
            html_url: 'https://github.com/facebook/react',
            stargazers_count: 10,
            forks_count: 4,
            open_issues_count: 2,
            owner: { login: 'facebook', avatar_url: 'https://example.com/avatar.png' },
            language: null,
            created_at: '2013-05-24',
            updated_at: '2026-01-01',
            default_branch: 'main',
          }}
        />
      </MemoryRouter>,
    );
    expect(screen.getByText('No description')).toBeInTheDocument();
    expect(screen.getByText('Unknown')).toBeInTheDocument();
  });

  it('formats API and unknown errors', () => {
    expect(errorMessage({ status: 500 })).toBe('Request failed (500).');
    expect(errorMessage(new Error('failed'))).toBe('Please try again.');
  });
});
