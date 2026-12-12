import { authApi } from '../features/auth/authApi';
import { setCredentials } from '../features/auth/authSlice';
import { setFavourites } from '../features/favourites/favouritesSlice';
import { favouritesStorage } from '../services/favouritesStorage';
import { secureStorage } from '../services/secureStorage';
import type { AppDispatch } from './store';

/** Signs the user back in if "Remember me" saved a token that is still valid. */
async function restoreSession(dispatch: AppDispatch) {
  let token: string | null = null;

  try {
    token = await secureStorage.getToken();
  } catch {
    // SecureStore is unavailable on web.
    return;
  }

  if (!token) return;

  const result = await dispatch(
    authApi.endpoints.getCurrentUser.initiate(token, { subscribe: false, forceRefetch: true })
  );

  if (result.data) {
    // The token was saved by "Remember me", so it stays saved.
    dispatch(setCredentials({ user: result.data, accessToken: token, remember: true }));
    return;
  }

  // Only forget the token if the server rejected it, not when the phone is offline.
  const error = result.error;
  if (error && 'status' in error && error.status === 401) {
    await secureStorage.deleteToken().catch(() => undefined);
  }
}

async function loadFavourites(dispatch: AppDispatch) {
  try {
    dispatch(setFavourites(await favouritesStorage.load()));
  } catch (error) {
    console.warn('Could not load favourites', error);
  }
}

/** Work done while the splash screen is showing. */
export async function bootstrap(dispatch: AppDispatch) {
  await Promise.all([restoreSession(dispatch), loadFavourites(dispatch)]);
}
