import { Pressable, StyleSheet, Text, View } from 'react-native';

import Feather from '@expo/vector-icons/Feather';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, fontSize, iconSize, touchTarget } from '../../../theme';
import type { IconName } from '../../../types/icons';

interface ProfileMenuItemProps {
  icon: IconName;
  title: string;
  subtitle?: string;
  onPress: () => void;
  /** Red styling for destructive actions such as logging out. */
  danger?: boolean;
}

// Each row is a thin gradient border around a dark gradient fill.
const NORMAL = {
  border: ['#2852D8', '#24317E', '#4A2DB8'] as const,
  fill: ['#030C28', '#08122F', '#0B1036'] as const,
};

const DANGER = {
  border: ['#F0386A', '#B5246F', '#A32FD6'] as const,
  fill: ['#2A0A22', '#2C0F3C', '#4C125A'] as const,
};

export default function ProfileMenuItem({
  icon,
  title,
  subtitle,
  onPress,
  danger = false,
}: ProfileMenuItemProps) {
  const palette = danger ? DANGER : NORMAL;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={subtitle ? `${title}. ${subtitle}` : title}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <LinearGradient
        colors={palette.border}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={[styles.border, danger && styles.borderDanger]}
      >
        <LinearGradient
          colors={palette.fill}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.row}
        >
          <View style={[styles.iconBox, danger && styles.iconBoxDanger]}>
            <Feather name={icon} size={iconSize.medium} color={danger ? colors.danger : colors.textPrimary} />
          </View>

          <View style={styles.texts}>
            <Text style={[styles.title, danger && styles.titleDanger]}>{title}</Text>
            {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          </View>

          {!danger && <Feather name="chevron-right" size={iconSize.medium} color={colors.textPrimary} />}
        </LinearGradient>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
  },

  border: {
    borderRadius: 28,
    padding: 1,
  },

  borderDanger: {
    boxShadow: '0px 0px 14px rgba(240, 56, 106, 0.35)',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: touchTarget + 4,
    paddingVertical: 6,
    paddingLeft: 8,
    paddingRight: 18,
    borderRadius: 27,
  },

  iconBox: {
    width: 44,
    height: 40,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    backgroundColor: colors.iconBackground,
  },

  iconBoxDanger: {
    borderWidth: 0,
    backgroundColor: 'transparent',
  },

  texts: {
    flex: 1,
  },

  title: {
    color: colors.textPrimary,
    fontSize: fontSize.body + 1,
    fontWeight: '600',
  },

  titleDanger: {
    color: colors.danger,
  },

  subtitle: {
    color: '#C3C9DE',
    fontSize: 12.5,
    marginTop: 1,
  },
});
