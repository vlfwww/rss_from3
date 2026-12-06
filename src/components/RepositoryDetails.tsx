import type { RepositoryDetails as RepositoryDetailsData } from '../services/githubApi';

interface RepositoryDetailsProps {
  repository: RepositoryDetailsData;
}

export function RepositoryDetails({ repository }: RepositoryDetailsProps) {
  return (
    <article className="detail">
      <img src={repository.owner.avatar_url} alt="" />
      <h1>{repository.full_name}</h1>
      <p>{repository.description ?? 'No description'}</p>
      <dl>
        <dt>Language</dt>
        <dd>{repository.language ?? 'Unknown'}</dd>
        <dt>Stars</dt>
        <dd>{repository.stargazers_count}</dd>
        <dt>Forks</dt>
        <dd>{repository.forks_count}</dd>
        <dt>Open issues</dt>
        <dd>{repository.open_issues_count}</dd>
        <dt>Default branch</dt>
        <dd>{repository.default_branch}</dd>
      </dl>
      <a href={repository.html_url} target="_blank" rel="noreferrer">
        Open on GitHub
      </a>
    </article>
  );
}
