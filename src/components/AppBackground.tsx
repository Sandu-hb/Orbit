import type { ReactNode } from 'react';
import { Image, StatusBar, StyleSheet, View } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

import { colors } from '../theme';

interface AppBackgroundProps {
  children: ReactNode;
  /** Starts the picture this far down the screen, e.g. below a header image. */
  imageTop?: number;
}

/** Full-screen space background shared by the screens after sign-in. */
export default function AppBackground({ children, imageTop = 0 }: AppBackgroundProps) {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/orbit-app-bg.png')}
        style={[StyleSheet.absoluteFill, { top: imageTop }]}
        resizeMode="cover"
        fadeDuration={0}
      />
      {imageTop > 0 && (
        // Blends the picture's top edge into the dark colour above it.
        <LinearGradient
          colors={[colors.background, colors.overlay.backgroundFade, colors.overlay.backgroundClear]}
          locations={[0, 0.4, 1]}
          style={[styles.fade, { top: imageTop }]}
        />
      )}
      <StatusBar barStyle="light-content" />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  fade: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 90,
  },
});
