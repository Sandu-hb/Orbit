
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type {
  Article,
  PaginatedResponse,
} from './articleTypes';

const PAGE_SIZE = 10;

export const articlesApi = createApi({
  reducerPath: 'articlesApi',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.spaceflightnewsapi.net/v4/',
  }),

  // Load fresh articles when the app returns from the background or the
  // internet reconnects (see app/appListeners.ts).
  refetchOnFocus: true,
  refetchOnReconnect: true,

  endpoints: (builder) => ({
    // Infinite scrolling article query
    getArticles: builder.infiniteQuery<
      PaginatedResponse<Article>,
      void,
      number
    >({
      infiniteQueryOptions: {
        initialPageParam: 0,

        getNextPageParam: (
          lastPage,
          _allPages,
          lastPageParam
        ) => {
          return lastPage.next
            ? lastPageParam + PAGE_SIZE
            : undefined;
        },
      },

      query: ({ pageParam }) => ({
        url: 'articles/',
        params: {
          limit: PAGE_SIZE,
          offset: pageParam,
        },
      }),
    }),

    // Fetch an individual article
    getArticleById: builder.query<Article, number>({
      query: (id) => `articles/${id}/`,
    }),
  }),
});

export const {
  useGetArticlesInfiniteQuery,
  useGetArticleByIdQuery,
} = articlesApi;
