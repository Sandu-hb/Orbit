import { configureStore } from '@reduxjs/toolkit';

import { setupAppListeners } from './appListeners';
import { articlesApi } from '../features/articles/articlesApi';
import { authApi } from '../features/auth/authApi';
import { authListener } from '../features/auth/authListener';
import authReducer from '../features/auth/authSlice';
import favouritesReducer from '../features/favourites/favouritesSlice';
import { favouritesListener } from '../features/favourites/favouritesListener';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    favourites: favouritesReducer,

    [authApi.reducerPath]: authApi.reducer,
    [articlesApi.reducerPath]: articlesApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      // Listeners run first. They save the token and favourites, so reducers stay pure.
      .prepend(authListener.middleware, favouritesListener.middleware)
      .concat(authApi.middleware, articlesApi.middleware),
});

setupAppListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
