import type { ReactNode } from 'react';
import { Image, StatusBar, StyleSheet, View } from 'react-native';
import { colors } from '../theme';

/** Full-screen space background shared by the screens after sign-in. */
export default function AppBackground({ children }: { children: ReactNode }) {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/orbit-app-bg.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
        fadeDuration={0}
      />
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
});
