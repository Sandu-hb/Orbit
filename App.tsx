import React, { useCallback, useState } from 'react';

import { NavigationBar } from 'expo-navigation-bar';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useAppSelector } from './src/app/hooks';
import { store } from './src/app/store';
import MainTabs from './src/navigation/MainTabs';

import SplashScreen from './src/features/auth/screens/SplashScreen';
import LoginScreen from './src/features/auth/screens/LoginScreen';
import RegisterScreen from './src/features/auth/screens/RegisterScreen';

function AppContent() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const [showSplash, setShowSplash] = useState(true);

  const [screen, setScreen] = useState<'login' | 'register'>('login');
  const showLogin = useCallback(() => setScreen('login'), []);
  const showRegister = useCallback(() => setScreen('register'), []);

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  if (isAuthenticated) {
    return <MainTabs />;
  }

  if (screen === 'register') {
    return <RegisterScreen onLogin={showLogin} />;
  }

  return <LoginScreen onRegister={showRegister} />;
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
