import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Article } from '../articles/articleTypes';

export interface FavouritesState {
  /** Saved articles, newest first. */
  items: Article[];
}

const initialState: FavouritesState = {
  items: [],
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    /** Saves the article, or removes it if it is already saved. */
    toggleFavourite(state, action: PayloadAction<Article>) {
      const index = state.items.findIndex((item) => item.id === action.payload.id);

      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.unshift(action.payload);
      }
    },

    removeFavourite(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    /** Replaces the list with the one loaded from storage when the app starts. */
    setFavourites(state, action: PayloadAction<Article[]>) {
      state.items = action.payload;
    },
  },
});

export const { toggleFavourite, removeFavourite, setFavourites } = favouritesSlice.actions;

export const selectFavourites = (state: { favourites: FavouritesState }) => state.favourites.items;

export const selectIsFavourite = (state: { favourites: FavouritesState }, articleId: number) =>
  state.favourites.items.some((item) => item.id === articleId);

export default favouritesSlice.reducer;
