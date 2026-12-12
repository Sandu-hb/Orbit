import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type { AuthResponse, LoginCredentials, RegisterData, User } from './authTypes';

/** Keep the session for 30 days, so "Remember me" lasts between app launches. */
const SESSION_MINUTES = 60 * 24 * 30;

export const authApi = createApi({
  reducerPath: 'authApi',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com/',
  }),

  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginCredentials>({
      query: (credentials) => ({
        url: 'auth/login',
        method: 'POST',
        body: { ...credentials, expiresInMins: SESSION_MINUTES },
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

    /** Loads the signed-in user for a saved token. Used to restore the session at start-up. */
    getCurrentUser: builder.query<User, string>({
      query: (token) => ({
        url: 'auth/me',
        headers: { Authorization: `Bearer ${token}` },
      }),
      transformResponse: ({ id, username, email, firstName, lastName, image }: User) => ({
        id,
        username,
        email,
        firstName,
        lastName,
        image,
      }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
