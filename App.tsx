import React, { useCallback, useEffect, useState } from 'react';

import { NavigationBar } from 'expo-navigation-bar';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { bootstrap } from './src/app/bootstrap';
import { useAppDispatch } from './src/app/hooks';
import { store } from './src/app/store';
import SplashScreen from './src/features/auth/screens/SplashScreen';
import RootNavigator from './src/navigation/RootNavigator';

function AppContent() {
  const dispatch = useAppDispatch();
  const [splashDone, setSplashDone] = useState(false);
  const [ready, setReady] = useState(false);

  // Restores the saved session and favourites while the splash screen shows.
  useEffect(() => {
    bootstrap(dispatch).finally(() => setReady(true));
  }, [dispatch]);

  const handleSplashFinish = useCallback(() => setSplashDone(true), []);

  if (!splashDone || !ready) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return <RootNavigator />;
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <NavigationBar style="light" />
        <AppContent />
      </SafeAreaProvider>
    </Provider>
  );
}
