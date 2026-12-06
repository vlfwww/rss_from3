import { Link } from 'react-router-dom';
import type { RepositorySummary } from '../services/githubApi';

interface RepositoryListProps {
  repositories: RepositorySummary[];
  totalCount: number;
}

export function RepositoryList({ repositories, totalCount }: RepositoryListProps) {
  return (
    <>
      <p>{totalCount.toLocaleString()} repositories</p>
      <ul className="repository-list">
        {repositories.map((repository) => (
          <li key={repository.id}>
            <Link to={`/repos/${repository.owner.login}/${repository.name}`}>
              <strong>{repository.full_name}</strong>
              <span>{repository.description ?? 'No description'}</span>
              <span>
                ★ {repository.stargazers_count} · {repository.forks_count} forks
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
