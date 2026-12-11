import React, { useCallback, useState } from 'react';

import { NavigationBar } from 'expo-navigation-bar';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { store } from './src/app/store';

import SplashScreen from './src/features/auth/screens/SplashScreen';
import LoginScreen from './src/features/auth/screens/LoginScreen';

function AppContent() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return <LoginScreen />;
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
