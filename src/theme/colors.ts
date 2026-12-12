/**
 * Every colour in the app. Components use these names and never write a colour value themselves.
 */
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
  /** Thin line between sections, such as the profile stats. */
  divider: 'rgba(80, 100, 200, 0.3)',

  textPrimary: '#FFFFFF',
  /** Slightly softer white for captions and small details. */
  textSoft: '#E6E9F5',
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
  /** Border around a selected item. */
  activeBorder: '#5B63FF',

  /** The news source badge on cards and on the Details screen. */
  tag: {
    border: '#4F7BFF',
    background: 'rgba(22, 40, 150, 0.75)',
  },

  /** Main call-to-action button, such as Login and "Read full article". */
  button: {
    gradient: ['#19B5FF', '#0B4DFF', '#5B2BFF', '#C463FF'] as const,
    border: 'rgba(190, 160, 255, 0.45)',
  },

  /** Round icon button, such as the heart on the Details screen. */
  roundButton: {
    border: 'rgba(70, 100, 190, 0.6)',
    background: 'rgba(6, 21, 62, 0.85)',
  },

  checkboxBorder: '#6075BD',

  tabBar: {
    border: '#21419A',
    background: 'rgba(2, 11, 42, 0.75)',
  },

  /** Dark shades laid over pictures so text and the background blend in. */
  overlay: {
    /** Background colour (#020817) at 60% and 0%, to fade a picture's edge into it. */
    backgroundFade: 'rgba(2, 8, 23, 0.6)',
    backgroundClear: 'rgba(2, 8, 23, 0)',
    /** Darkens the top of the Details picture so the status bar stays readable. */
    heroTop: 'rgba(2, 8, 23, 0.55)',
    /** Carousel card: dark on the left, clear on the right. */
    carouselSide: ['rgba(3, 8, 40, 0.95)', 'rgba(3, 8, 40, 0.6)', 'rgba(3, 8, 40, 0.05)'] as const,
    /** Carousel card: dark at the bottom, behind the title. */
    carouselBottom: ['transparent', 'rgba(3, 8, 40, 0.85)'] as const,
  },

  /** Home carousel card, whose border fades from blue to purple. */
  featured: {
    borderTop: '#3FA2FF',
    borderLeft: '#2F7BFF',
    borderRight: '#9B4DFF',
    borderBottom: '#6A5BFF',
    background: '#050B2E',
    dotInactive: '#2E347A',
  },

  /** Login and Register card. */
  authCard: {
    borderGradient: ['#35BFFF', '#1B3A9E', '#16297A', '#8C6BFF'] as const,
    background: 'rgba(3, 10, 34, 0.96)',
  },

  /** Spinning ring on the splash screen. */
  splash: {
    ringTop: '#2FB4FF',
    ringLeft: '#2A7BFF',
    ringRight: '#533BFF',
    ringBottom: '#8B2CF5',
    text: '#E0E5F5',
  },

  /** Profile card at the top of the Profile screen. */
  profile: {
    borderGradient: ['#3FA2FF', '#2F5BFF', '#3A2BC8', '#9B4DFF'] as const,
    fillGradient: ['#06205E', '#020A26', '#030822', '#1E0A66'] as const,
    statIcon: '#4A7DFF',
    editButtonBorder: '#3A7BFF',
    editButtonBackground: '#0A1235',
  },

  /** Rows on the Profile screen. The danger row is Logout. */
  menuItem: {
    borderGradient: ['#2852D8', '#24317E', '#4A2DB8'] as const,
    fillGradient: ['#030C28', '#08122F', '#0B1036'] as const,
    dangerBorderGradient: ['#F0386A', '#B5246F', '#A32FD6'] as const,
    dangerFillGradient: ['#2A0A22', '#2C0F3C', '#4C125A'] as const,
    iconBorder: 'rgba(255, 255, 255, 0.06)',
    subtitle: '#C3C9DE',
  },

  /** Glow colours, used by the shadows in theme/index.ts. */
  glow: {
    card: 'rgba(84, 92, 255, 0.6)',
    avatar: 'rgba(91, 140, 255, 0.6)',
    tabBar: 'rgba(40, 80, 255, 0.35)',
    active: 'rgba(91, 99, 255, 0.55)',
    authCard: 'rgba(22, 112, 255, 0.55)',
    danger: 'rgba(240, 56, 106, 0.35)',
  },
};
