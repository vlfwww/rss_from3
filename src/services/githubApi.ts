import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface RepositorySummary {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  owner: { login: string; avatar_url: string };
}

export interface RepositorySearchResponse {
  total_count: number;
  items: RepositorySummary[];
}

export interface RepositoryDetails extends RepositorySummary {
  language: string | null;
  created_at: string;
  updated_at: string;
  default_branch: string;
}

const ttlSeconds = Number(import.meta.env.VITE_CACHE_TTL_SECONDS ?? '60');

export const githubApi = createApi({
  reducerPath: 'githubApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://api.github.com' }),
  tagTypes: ['Search', 'Repository'],
  keepUnusedDataFor: Number.isFinite(ttlSeconds) && ttlSeconds >= 0 ? ttlSeconds : 60,
  endpoints: (builder) => ({
    searchRepositories: builder.query<RepositorySearchResponse, { query: string; page: number }>({
      query: ({ query, page }) =>
        `/search/repositories?q=${encodeURIComponent(query)}&per_page=10&page=${page}`,
      providesTags: ['Search'],
    }),
    getRepository: builder.query<RepositoryDetails, { owner: string; repo: string }>({
      query: ({ owner, repo }) => `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
      providesTags: (_result, _error, arg) => [
        { type: 'Repository', id: arg.owner + '/' + arg.repo },
      ],
    }),
  }),
});

export const { useSearchRepositoriesQuery, useGetRepositoryQuery } = githubApi;
