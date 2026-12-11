import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

/** Dark card with a blue-to-purple glowing border. */
export default function GlowingCard({ children }: { children: ReactNode }) {
  return (
    <LinearGradient
      colors={['#35BFFF', '#1B3A9E', '#16297A', '#8C6BFF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.border}
    >
      <View style={styles.content}>{children}</View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  border: {
    borderRadius: 48,
    padding: 1.5,
    boxShadow: '0px 0px 18px rgba(22, 112, 255, 0.55)',
  },

  content: {
    backgroundColor: 'rgba(3, 10, 34, 0.96)',
    borderRadius: 47,
    paddingHorizontal: 25,
    paddingTop: 24,
    paddingBottom: 28,
  },
});
