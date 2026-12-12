import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Article } from '../features/articles/articleTypes';

// Favourites are not secret, so AsyncStorage is fine here.
// The login token is kept in SecureStore instead (see secureStorage.ts).
const FAVOURITES_KEY = 'orbit_favourites';

export const favouritesStorage = {
  async load(): Promise<Article[]> {
    const json = await AsyncStorage.getItem(FAVOURITES_KEY);
    if (!json) return [];

    const parsed: unknown = JSON.parse(json);
    return Array.isArray(parsed) ? (parsed as Article[]) : [];
  },

  async save(items: Article[]): Promise<void> {
    await AsyncStorage.setItem(FAVOURITES_KEY, JSON.stringify(items));
  },
};
