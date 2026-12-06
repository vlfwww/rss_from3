import { configureStore } from '@reduxjs/toolkit';
import { githubApi } from '../services/githubApi';

export function createAppStore() {
  return configureStore({
    reducer: {
      [githubApi.reducerPath]: githubApi.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(githubApi.middleware),
  });
}
