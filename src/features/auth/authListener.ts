import { createListenerMiddleware } from '@reduxjs/toolkit';

import { secureStorage } from '../../services/secureStorage';
import { clearCredentials, setCredentials } from './authSlice';

/**
 * Keeps the token in secure storage (Keychain / Keystore) in step with the session.
 * Screens only dispatch actions; this is the one place that writes the token.
 */
export const authListener = createListenerMiddleware();

authListener.startListening({
  actionCreator: setCredentials,
  effect: async ({ payload }) => {
    try {
      if (payload.remember) {
        await secureStorage.saveToken(payload.accessToken);
      } else {
        // Without "Remember me", no token from an earlier session should be left behind.
        await secureStorage.deleteToken();
      }
    } catch (error) {
      // SecureStore is unavailable on web. Signing in should still work.
      console.warn('Could not update the saved token', error);
    }
  },
});

authListener.startListening({
  actionCreator: clearCredentials,
  effect: async () => {
    try {
      await secureStorage.deleteToken();
    } catch (error) {
      // SecureStore is unavailable on web. Logging out should still work.
      console.warn('Could not delete the saved token', error);
    }
  },
});
