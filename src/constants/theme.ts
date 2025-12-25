import { lightColors, darkColors } from './colors';
import { fontSizes, fontWeights, lineHeights } from './fonts';

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
};

export const theme = {
  light: {
    colors: lightColors,
    spacing,
    borderRadius,
    shadows,
    fonts: {
      sizes: fontSizes,
      weights: fontWeights,
      lineHeights,
    },
  },
  dark: {
    colors: darkColors,
    spacing,
    borderRadius,
    shadows,
    fonts: {
      sizes: fontSizes,
      weights: fontWeights,
      lineHeights,
    },
  },
};

export type Theme = typeof theme.light;
