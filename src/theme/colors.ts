/**
 * Color Tokens - Accessible palette with light/dark variants
 * Semantic colors for success/warning/info
 */

export interface ColorPalette {
  // Primary Colors
  primary: string;
  primaryLight: string;
  primaryDark: string;

  // Secondary Colors
  secondary: string;
  secondaryLight: string;
  secondaryDark: string;

  // Backgrounds
  background: string;
  backgroundSecondary: string;
  backgroundTertiary: string;

  // Surfaces
  surface: string;
  surfaceElevated: string;
  surfaceOverlay: string;

  // Text
  text: string;
  textSecondary: string;
  textTertiary: string;
  textInverse: string;

  // Borders
  border: string;
  borderLight: string;
  borderStrong: string;

  // Semantic
  success: string;
  warning: string;
  error: string;
  info: string;

  // Viewport
  viewportBackground: string;
  gridLine: string;
  axis: {
    x: string;
    y: string;
    z: string;
  };
}

export const lightColors: ColorPalette = {
  primary: '#007AFF',
  primaryLight: '#5AC8FA',
  primaryDark: '#0051D5',

  secondary: '#FF9500',
  secondaryLight: '#FFCC00',
  secondaryDark: '#FF6B00',

  background: '#FFFFFF',
  backgroundSecondary: '#F2F2F7',
  backgroundTertiary: '#E5E5EA',

  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceOverlay: 'rgba(0, 0, 0, 0.5)',

  text: '#000000',
  textSecondary: '#3C3C43',
  textTertiary: '#8E8E93',
  textInverse: '#FFFFFF',

  border: '#C6C6C8',
  borderLight: '#E5E5EA',
  borderStrong: '#8E8E93',

  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  info: '#007AFF',

  viewportBackground: '#1C1C1E',
  gridLine: 'rgba(255, 255, 255, 0.1)',
  axis: {
    x: '#FF453A',
    y: '#32D74B',
    z: '#0A84FF',
  },
};

export const darkColors: ColorPalette = {
  primary: '#0A84FF',
  primaryLight: '#64D2FF',
  primaryDark: '#0051D5',

  secondary: '#FF9F0A',
  secondaryLight: '#FFD60A',
  secondaryDark: '#FF6B00',

  background: '#000000',
  backgroundSecondary: '#1C1C1E',
  backgroundTertiary: '#2C2C2E',

  surface: '#1C1C1E',
  surfaceElevated: '#2C2C2E',
  surfaceOverlay: 'rgba(0, 0, 0, 0.7)',

  text: '#FFFFFF',
  textSecondary: '#EBEBF5',
  textTertiary: '#8E8E93',
  textInverse: '#000000',

  border: '#38383A',
  borderLight: '#2C2C2E',
  borderStrong: '#545456',

  success: '#32D74B',
  warning: '#FF9F0A',
  error: '#FF453A',
  info: '#0A84FF',

  viewportBackground: '#000000',
  gridLine: 'rgba(255, 255, 255, 0.08)',
  axis: {
    x: '#FF453A',
    y: '#32D74B',
    z: '#0A84FF',
  },
};
