import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { RepositoryDetails } from '../components/RepositoryDetails';
import { githubApi, useGetRepositoryQuery } from '../services/githubApi';
import type { AppDispatch } from '../store';
import { errorMessage } from '../utils/errorMessage';

export function DetailPage() {
  const { owner = '', repo = '' } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { data, isLoading, isFetching, isError, error } = useGetRepositoryQuery(
    { owner, repo },
    { refetchOnMountOrArgChange: false },
  );

  return (
    <main className="app-shell">
      <button type="button" onClick={() => navigate(-1)}>
        Back
      </button>
      <button
        type="button"
        onClick={() => dispatch(githubApi.util.invalidateTags(['Repository']))}
        disabled={isFetching}
      >
        Refresh
      </button>
      {isLoading && <output>Loading repository details...</output>}
      {isError && <p role="alert">Unable to load repository details. {errorMessage(error)}</p>}
      {data && <RepositoryDetails repository={data} />}
    </main>
  );
}
