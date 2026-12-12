import { colors } from './colors';

export { colors };

/** Spacing scale in dp, used for padding, margins and gaps. */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 8,
  md: 16,
  lg: 24,
  pill: 999,
};

export const fontSize = {
  caption: 12,
  small: 13,
  body: 15,
  subtitle: 17,
  title: 20,
  heading: 24,
  display: 32,
};

/** Smallest comfortable size for something the user taps (Android 48 dp). */
export const touchTarget = 48;

/** Icon sizes. All icons come from Feather. */
export const iconSize = {
  small: 16,
  medium: 22,
  large: 28,
};

export const theme = { colors, spacing, radius, fontSize, touchTarget, iconSize };
