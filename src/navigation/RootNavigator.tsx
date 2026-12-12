import { DarkTheme, NavigationContainer, type Theme } from '@react-navigation/native';

import { useAppSelector } from '../app/hooks';
import { colors } from '../theme';
import AppNavigator from './AppNavigator';
import AuthNavigator from './AuthNavigator';

const navigationTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.background,
    primary: colors.primaryBlue,
  },
};

/**
 * Shows the login flow or the app, depending on whether the user is signed in.
 * Signing in or out swaps the whole navigator, so the back button can never
 * return to the other flow.
 */
export default function RootNavigator() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  return (
    <NavigationContainer theme={navigationTheme}>
      {isAuthenticated ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
