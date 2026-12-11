import { ImageBackground, StatusBar, StyleSheet, Text } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '../../../theme/colors';
import OrbitLogo from '../components/OrbitLogo';

/** Temporary placeholder until the login form is built. */
export default function LoginScreen() {
  return (
    <ImageBackground
      source={require('../../../../assets/images/orbit-login-bg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar hidden={false} barStyle="light-content" />

      <SafeAreaView style={styles.safeArea}>
        <OrbitLogo />
        <Text style={styles.message}>Login screen coming next</Text>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safeArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    color: colors.textSecondary,
    fontSize: 15,
    marginTop: 32,
  },
});
