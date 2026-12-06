import { useDispatch } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { Pagination } from '../components/Pagination';
import { RepositoryList } from '../components/RepositoryList';
import { SearchForm } from '../components/SearchForm';
import { githubApi, useSearchRepositoriesQuery } from '../services/githubApi';
import type { AppDispatch } from '../store';
import { errorMessage } from '../utils/errorMessage';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? 'react';
  const initialPage = Math.max(1, Number(searchParams.get('page') ?? '1') || 1);
  const dispatch = useDispatch<AppDispatch>();
  const { data, isLoading, isFetching, isError, error } = useSearchRepositoriesQuery(
    { query: initialQuery, page: initialPage },
    { refetchOnMountOrArgChange: false },
  );

  return (
    <main className="app-shell">
      <header className="header">
        <h1>GitHub Explorer</h1>
        <button
          type="button"
          onClick={() => dispatch(githubApi.util.invalidateTags(['Search', 'Repository']))}
          disabled={isFetching}
        >
          Refresh
        </button>
      </header>
      <SearchForm
        initialQuery={initialQuery}
        onSubmit={(query) => setSearchParams({ q: query, page: '1' })}
      />
      {isLoading && <output>Loading repositories...</output>}
      {isError && <p role="alert">Unable to load repositories. {errorMessage(error)}</p>}
      {data && (
        <>
          <RepositoryList repositories={data.items} totalCount={data.total_count} />
          <Pagination
            page={initialPage}
            totalCount={data.total_count}
            onChange={(page) => setSearchParams({ q: initialQuery, page: String(page) })}
          />
        </>
      )}
    </main>
  );
}
