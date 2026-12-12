import * as SecureStore from 'expo-secure-store';

const ACCESS_TOKEN_KEY = 'orbit_access_token';

/** Saves the login token in the phone's Keychain (iOS) or Keystore (Android). */
export const secureStorage = {
  async saveToken(token: string): Promise<void> {
    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, token);
  },

  async getToken(): Promise<string | null> {
    return SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
  },

  async deleteToken(): Promise<void> {
    await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
  },
};
