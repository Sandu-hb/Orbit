import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import Feather from '@expo/vector-icons/Feather';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, fontSize, iconSize, touchTarget } from '../theme';
import type { IconName } from '../types/icons';

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  isLoading?: boolean;
  /** Optional icon on the right side of the button. */
  icon?: IconName;
}

export default function GradientButton({
  title,
  onPress,
  isLoading = false,
  icon,
}: GradientButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={isLoading}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ busy: isLoading }}
      style={({ pressed }) => (pressed || isLoading) && styles.pressed}
    >
      <LinearGradient
        colors={['#19B5FF', '#0B4DFF', '#5B2BFF', '#C463FF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.button}
      >
        {isLoading ? (
          <ActivityIndicator color={colors.textPrimary} />
        ) : (
          <>
            <Text style={styles.text}>{title}</Text>
            {icon && (
              <Feather name={icon} size={iconSize.medium} color={colors.textPrimary} style={styles.icon} />
            )}
          </>
        )}
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: touchTarget,
    borderRadius: touchTarget / 2,
    borderWidth: 1,
    borderColor: 'rgba(190, 160, 255, 0.45)',
  },

  text: {
    color: colors.textPrimary,
    fontSize: fontSize.subtitle,
    fontWeight: '600',
  },

  icon: {
    position: 'absolute',
    right: 22,
  },

  pressed: {
    opacity: 0.7,
  },
});
