
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type { AuthResponse, LoginCredentials, RegisterData, User } from './authTypes';

interface AuthRootState {
  auth: {
    accessToken: string | null;
  };
}

export const authApi = createApi({
  reducerPath: 'authApi',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com/',

    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as AuthRootState).auth.accessToken;

      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }

      return headers;
    },
  }),

  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginCredentials>({
      query: (credentials) => ({
        url: 'auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),

    // DummyJSON only simulates this: the new user is not saved.
    register: builder.mutation<User, RegisterData>({
      query: (data) => ({
        url: 'users/add',
        method: 'POST',
        body: data,
      }),
    }),

    getCurrentUser: builder.query<User, void>({
      query: () => 'auth/me',
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetCurrentUserQuery,
} = authApi;
