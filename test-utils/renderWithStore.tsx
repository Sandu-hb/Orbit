import type { ReactElement } from 'react';

import { configureStore } from '@reduxjs/toolkit';
import { render } from '@testing-library/react-native';
import { Provider } from 'react-redux';

import { articlesApi } from '../src/features/articles/articlesApi';
import type { Article } from '../src/features/articles/articleTypes';
import { authApi } from '../src/features/auth/authApi';
import { authListener } from '../src/features/auth/authListener';
import authReducer from '../src/features/auth/authSlice';
import favouritesReducer from '../src/features/favourites/favouritesSlice';

/**
 * The app's store without its start-up side effects: no app-state listeners and no saving
 * favourites. The token listener is kept, so tests can check it through a mocked secureStorage.
 */
export function createTestStore(favourites: Article[] = []) {
  return configureStore({
    reducer: {
      auth: authReducer,
      favourites: favouritesReducer,
      [authApi.reducerPath]: authApi.reducer,
      [articlesApi.reducerPath]: articlesApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware()
        .prepend(authListener.middleware)
        .concat(authApi.middleware, articlesApi.middleware),
    preloadedState: { favourites: { items: favourites } },
  });
}

export async function renderWithStore(ui: ReactElement, store = createTestStore()) {
  const result = await render(<Provider store={store}>{ui}</Provider>);
  return { store, ...result };
}

export function makeArticle(id: number, overrides: Partial<Article> = {}): Article {
  return {
    id,
    title: `Article ${id}`,
    url: `https://example.com/${id}`,
    image_url: '',
    news_site: 'NASA',
    summary: 'Summary',
    published_at: '2026-12-10T10:00:00Z',
    updated_at: '2026-12-10T10:00:00Z',
    ...overrides,
  };
}
