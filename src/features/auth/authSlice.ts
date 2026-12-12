import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { AuthState, User } from './authTypes';

const initialState: AuthState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,

  reducers: {
    /**
     * Signs the user in. `remember` says whether the token should stay saved on the phone.
     * The reducer ignores it: authListener saves or deletes the token.
     */
    setCredentials: (
      state,
      action: PayloadAction<{
        user: User;
        accessToken: string;
        remember: boolean;
      }>
    ) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.isAuthenticated = true;
    },

    /** Logs out. authListener also deletes the saved token. */
    clearCredentials: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setCredentials, clearCredentials } = authSlice.actions;

export default authSlice.reducer;
