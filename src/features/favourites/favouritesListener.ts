import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';

import { favouritesStorage } from '../../services/favouritesStorage';
import { removeFavourite, toggleFavourite, type FavouritesState } from './favouritesSlice';

/**
 * Saves the favourites to the phone every time the user adds or removes one,
 * so they are still there after the app restarts.
 */
export const favouritesListener = createListenerMiddleware();

favouritesListener.startListening({
  matcher: isAnyOf(toggleFavourite, removeFavourite),
  effect: async (_action, listenerApi) => {
    const { favourites } = listenerApi.getState() as { favourites: FavouritesState };

    try {
      await favouritesStorage.save(favourites.items);
    } catch (error) {
      console.warn('Could not save favourites', error);
    }
  },
});
