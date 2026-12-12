import { AppState } from 'react-native';

import { setupListeners } from '@reduxjs/toolkit/query';
import * as Network from 'expo-network';

import type { AppDispatch } from './store';

/**
 * Tells RTK Query when the app comes back to the foreground or the
 * internet comes back, so queries with refetchOnFocus / refetchOnReconnect
 * load fresh data. RTK Query's default listeners use browser events,
 * which React Native does not have, so this uses AppState and expo-network.
 */
export function setupAppListeners(dispatch: AppDispatch) {
  return setupListeners(dispatch, (dispatchAction, { onFocus, onFocusLost, onOnline, onOffline }) => {
    let appState = AppState.currentState;
    let isOnline = true;

    const appStateSubscription = AppState.addEventListener('change', (nextState) => {
      // Only a real return from the background counts, not every state change.
      if (appState !== 'active' && nextState === 'active') {
        dispatchAction(onFocus());
      } else if (appState === 'active' && nextState !== 'active') {
        dispatchAction(onFocusLost());
      }
      appState = nextState;
    });

    const networkSubscription = Network.addNetworkStateListener((state) => {
      const nextOnline = state.isConnected !== false && state.isInternetReachable !== false;

      // RTK Query refetches on every onOnline, so send it only when going from offline to online.
      if (!isOnline && nextOnline) {
        dispatchAction(onOnline());
      } else if (isOnline && !nextOnline) {
        dispatchAction(onOffline());
      }
      isOnline = nextOnline;
    });

    return () => {
      appStateSubscription.remove();
      networkSubscription.remove();
    };
  });
}
