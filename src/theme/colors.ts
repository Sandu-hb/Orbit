export const colors = {
  background: '#020817',
  backgroundSecondary: '#07132E',

  primary: '#087DFF',
  primaryBlue: '#168EFF',
  accentPurple: '#A52EFF',
  accentCyan: '#1FD1F9',
  link: '#1FA2FF',

  cardBackground: '#06132D',
  inputBackground: '#091330',
  /** See-through card fill, so the space background shows behind it. */
  glassBackground: 'rgba(10, 16, 60, 0.6)',
  iconBackground: '#0C1C46',

  borderBlue: '#277BFF',
  borderPurple: '#713DDB',
  borderSubtle: '#34429A',
  /** Card borders fade from blue (left) to purple (right). */
  borderLeft: '#2852D8',
  borderMiddle: '#2C3A9C',
  borderRight: '#5A34C8',

  textPrimary: '#FFFFFF',
  textSecondary: '#C3C9E8',
  textMuted: '#A9B0E0',
  placeholder: '#8E99C8',

  error: '#FF8093',
  danger: '#FF4D7D',
  success: '#28D89A',

  /** The neon line under headings. */
  accentGradient: ['#1EEDF3', '#8647F5'] as const,

  /** Dark blue fill for selected items: the active tab and a saved article's heart. */
  activeGradient: ['#06156A', '#2A0B9E', '#460BCA'] as const,
};
