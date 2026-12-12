import { configureStore } from '@reduxjs/toolkit';

import { setupAppListeners } from './appListeners';
import { articlesApi } from '../features/articles/articlesApi';
import { authApi } from '../features/auth/authApi';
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
      // Runs first, so saving favourites happens outside the reducers.
      .prepend(favouritesListener.middleware)
      .concat(authApi.middleware, articlesApi.middleware),
});

setupAppListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
