import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import Feather from '@expo/vector-icons/Feather';

import { colors, fontSize, iconSize, radius, spacing, touchTarget } from '../theme';
import type { IconName } from '../types/icons';

interface BadgeButtonProps {
  label: string;
  icon: IconName;
  onPress: () => void;
  accessibilityLabel?: string;
  expanded?: boolean;
  /** Extra style for the tap area, for example a smaller gap above the badge. */
  style?: StyleProp<ViewStyle>;
}

/** Small pill badge under a list, such as "Scroll" or "Show more". */
export default function BadgeButton({ label, icon, onPress, accessibilityLabel, expanded, style }: BadgeButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      // The tap area stays 48 tall, but the badge sits at its top, close to the list.
      style={({ pressed }) => [styles.area, style, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={expanded === undefined ? undefined : { expanded }}
    >
      <View style={styles.badge}>
        <Feather name={icon} size={iconSize.small} color={colors.accentCyan} />
        <Text style={styles.text}>{label}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  area: {
    minHeight: touchTarget,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: spacing.md,
  },

  pressed: {
    opacity: 0.7,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.borderLeft,
    backgroundColor: colors.glassBackground,
  },

  text: {
    color: colors.textPrimary,
    fontSize: fontSize.caption,
    fontWeight: '600',
  },
});
