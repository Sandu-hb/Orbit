import React, { useEffect } from 'react';

import {
  View,
  ImageBackground,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import OrbitLogo from '../components/OrbitLogo';
import SplashLoader from '../components/SplashLoader';
import { colors } from '../../../theme';

interface SplashScreenProps {
  onFinish: () => void;
}

export default function SplashScreen({
  onFinish,
}: SplashScreenProps) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <ImageBackground
      source={require('../../../../assets/images/orbit-splash-bg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" />

      <View style={styles.logoContainer}>
        <OrbitLogo />
      </View>

      <View
        style={[
          styles.loaderContainer,
          { bottom: Math.max(insets.bottom + 12, height * 0.08) },
        ]}
      >
        <SplashLoader />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // Centres the logo slightly above the middle of the screen, as designed.
  logoContainer: {
    position: 'absolute',
    top: 0,
    bottom: '6%',
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },

  loaderContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
});
