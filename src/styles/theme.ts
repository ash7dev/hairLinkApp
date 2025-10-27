// src/theme/theme.ts
import { DefaultTheme, MD3Theme } from 'react-native-paper';

// Couleurs principales HairLink
export const COLORS = {
  // Couleurs principales
  PRIMARY: '#FF6B00',
  PRIMARY_LIGHT: '#FF8C42',
  PRIMARY_DARK: '#E55A00',
  PRIMARY_GRADIENT: ['#FF6B00', '#FF8C42'],

  // Mode sombre
  BACKGROUND: '#000000',
  SURFACE: '#1A1A1A',
  CARD: '#242424',

  // Textes
  TEXT_PRIMARY: '#FFFFFF',
  TEXT_SECONDARY: '#B0B0B0',
  TEXT_DISABLED: '#666666',

  // États
  ERROR: '#FF4444',
  SUCCESS: '#00C851',
  WARNING: '#FFBB33',
  INFO: '#33B5E5',

  // Bordures et séparateurs
  BORDER: '#333333',
  DIVIDER: '#404040',

  // Opacité
  OVERLAY: 'rgba(0, 0, 0, 0.5)',
} as const;

// Système d'espacement cohérent
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

// Système de typographie amélioré
export const TYPOGRAPHY = {
  hero: {
    fontSize: 32,
    fontWeight: '800' as const,
    letterSpacing: -0.5,
    lineHeight: 40,
  },
  h1: {
    fontSize: 28,
    fontWeight: '700' as const,
    letterSpacing: -0.3,
    lineHeight: 36,
  },
  h2: {
    fontSize: 24,
    fontWeight: '700' as const,
    letterSpacing: -0.2,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    letterSpacing: 0,
    lineHeight: 28,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    letterSpacing: 0.2,
    lineHeight: 24,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 22,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 20,
  },
  caption: {
    fontSize: 13,
    fontWeight: '500' as const,
    letterSpacing: 0.3,
    lineHeight: 18,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    letterSpacing: 0.5,
    textTransform: 'uppercase' as const,
  },
} as const;

// Système de border radius
export const RADIUS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  round: 999,
} as const;

// Système d'ombres premium
export const SHADOWS = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },
  primary: {
    shadowColor: COLORS.PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
} as const;

// Thème HairLink - Mode sombre par défaut
export const HAIRLINK_THEME: MD3Theme = {
  ...DefaultTheme,
  dark: true,
  version: 3,

  colors: {
    primary: COLORS.PRIMARY,
    primaryContainer: COLORS.PRIMARY_DARK,
    secondary: COLORS.PRIMARY_LIGHT,
    secondaryContainer: COLORS.PRIMARY_DARK,
    tertiary: COLORS.INFO,
    tertiaryContainer: '#1A3A4A',

    surface: COLORS.SURFACE,
    surfaceVariant: COLORS.CARD,
    surfaceDisabled: 'rgba(255, 255, 255, 0.12)',

    background: COLORS.BACKGROUND,

    error: COLORS.ERROR,
    errorContainer: '#5F1F1F',

    onPrimary: COLORS.TEXT_PRIMARY,
    onPrimaryContainer: COLORS.TEXT_PRIMARY,
    onSecondary: COLORS.TEXT_PRIMARY,
    onSecondaryContainer: COLORS.TEXT_PRIMARY,
    onTertiary: COLORS.TEXT_PRIMARY,
    onTertiaryContainer: COLORS.TEXT_PRIMARY,
    onSurface: COLORS.TEXT_PRIMARY,
    onSurfaceVariant: COLORS.TEXT_SECONDARY,
    onSurfaceDisabled: COLORS.TEXT_DISABLED,
    onError: COLORS.TEXT_PRIMARY,
    onErrorContainer: COLORS.TEXT_PRIMARY,
    onBackground: COLORS.TEXT_PRIMARY,

    outline: COLORS.BORDER,
    outlineVariant: COLORS.DIVIDER,

    inverseSurface: COLORS.TEXT_PRIMARY,
    inverseOnSurface: COLORS.BACKGROUND,
    inversePrimary: COLORS.PRIMARY_DARK,

    shadow: '#000000',
    scrim: '#000000',

    backdrop: COLORS.OVERLAY,

    elevation: {
      level0: 'transparent',
      level1: COLORS.SURFACE,
      level2: '#212121',
      level3: COLORS.CARD,
      level4: '#2A2A2A',
      level5: '#2F2F2F',
    },
  },

  fonts: {
    ...DefaultTheme.fonts,
    displayLarge: {
      ...DefaultTheme.fonts.displayLarge,
      ...TYPOGRAPHY.hero,
    },
    displayMedium: {
      ...DefaultTheme.fonts.displayMedium,
      ...TYPOGRAPHY.h1,
    },
    displaySmall: {
      ...DefaultTheme.fonts.displaySmall,
      ...TYPOGRAPHY.h2,
    },
    headlineLarge: {
      ...DefaultTheme.fonts.headlineLarge,
      ...TYPOGRAPHY.h2,
    },
    headlineMedium: {
      ...DefaultTheme.fonts.headlineMedium,
      ...TYPOGRAPHY.h3,
    },
    headlineSmall: {
      ...DefaultTheme.fonts.headlineSmall,
      ...TYPOGRAPHY.subtitle,
    },
    titleLarge: {
      ...DefaultTheme.fonts.titleLarge,
      ...TYPOGRAPHY.h3,
    },
    titleMedium: {
      ...DefaultTheme.fonts.titleMedium,
      ...TYPOGRAPHY.subtitle,
    },
    titleSmall: {
      ...DefaultTheme.fonts.titleSmall,
      ...TYPOGRAPHY.body,
    },
    bodyLarge: {
      ...DefaultTheme.fonts.bodyLarge,
      ...TYPOGRAPHY.body,
    },
    bodyMedium: {
      ...DefaultTheme.fonts.bodyMedium,
      ...TYPOGRAPHY.bodySmall,
    },
    bodySmall: {
      ...DefaultTheme.fonts.bodySmall,
      ...TYPOGRAPHY.caption,
    },
    labelLarge: {
      ...DefaultTheme.fonts.labelLarge,
      ...TYPOGRAPHY.button,
    },
    labelMedium: {
      ...DefaultTheme.fonts.labelMedium,
      fontSize: 14,
      fontWeight: '600',
      letterSpacing: 0.4,
    },
    labelSmall: {
      ...DefaultTheme.fonts.labelSmall,
      fontSize: 12,
      fontWeight: '500',
      letterSpacing: 0.4,
    },
  },

  animation: {
    scale: 1.0,
  },

  roundness: RADIUS.md,
};

// Thème HairLink - Mode clair
export const HAIRLINK_LIGHT_THEME: MD3Theme = {
  ...DefaultTheme,
  dark: false,
  version: 3,

  colors: {
    primary: COLORS.PRIMARY,
    primaryContainer: '#FFE5D9',
    secondary: COLORS.PRIMARY_DARK,
    secondaryContainer: '#FFEEE6',
    tertiary: COLORS.INFO,
    tertiaryContainer: '#D6EFFF',

    surface: '#FFFFFF',
    surfaceVariant: '#F5F5F5',
    surfaceDisabled: 'rgba(0, 0, 0, 0.12)',

    background: '#FAFAFA',

    error: COLORS.ERROR,
    errorContainer: '#FFE6E6',

    onPrimary: '#FFFFFF',
    onPrimaryContainer: '#1A0000',
    onSecondary: '#FFFFFF',
    onSecondaryContainer: '#1A0000',
    onTertiary: '#FFFFFF',
    onTertiaryContainer: '#001F2A',
    onSurface: '#1A1A1A',
    onSurfaceVariant: '#666666',
    onSurfaceDisabled: '#B0B0B0',
    onError: '#FFFFFF',
    onErrorContainer: '#5F0000',
    onBackground: '#1A1A1A',

    outline: '#D0D0D0',
    outlineVariant: '#E0E0E0',

    inverseSurface: '#2F2F2F',
    inverseOnSurface: '#F5F5F5',
    inversePrimary: COLORS.PRIMARY_LIGHT,

    shadow: '#000000',
    scrim: '#000000',

    backdrop: 'rgba(0, 0, 0, 0.4)',

    elevation: {
      level0: 'transparent',
      level1: '#FFFFFF',
      level2: '#F7F7F7',
      level3: '#F0F0F0',
      level4: '#EEEEEE',
      level5: '#E8E8E8',
    },
  },

  fonts: HAIRLINK_THEME.fonts,
  animation: HAIRLINK_THEME.animation,
  roundness: RADIUS.md,
};

// Animations prédéfinies
export const ANIMATIONS = {
  timing: {
    fast: 200,
    normal: 300,
    slow: 500,
  },
  easing: {
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
} as const;

// Export des types
export type HairLinkColors = typeof COLORS;
export type HairLinkSpacing = typeof SPACING;
export type HairLinkTypography = typeof TYPOGRAPHY;
export type HairLinkRadius = typeof RADIUS;
export type HairLinkShadows = typeof SHADOWS;
export type HairLinkTheme = typeof HAIRLINK_THEME;
