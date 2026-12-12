import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

import { colors, shadows } from '../../../theme';

/** Dark card with a blue-to-purple glowing border. */
export default function GlowingCard({ children }: { children: ReactNode }) {
  return (
    <LinearGradient
      colors={colors.authCard.borderGradient}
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
    boxShadow: shadows.authCard,
  },

  content: {
    backgroundColor: colors.authCard.background,
    borderRadius: 47,
    paddingHorizontal: 25,
    paddingTop: 24,
    paddingBottom: 28,
  },
});
