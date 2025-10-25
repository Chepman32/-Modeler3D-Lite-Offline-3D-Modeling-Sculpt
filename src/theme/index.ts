/**
 * Theme System - Centralized theme configuration
 */

import {ColorPalette, lightColors, darkColors} from './colors';
import {Typography, typography} from './typography';
import {spacing, borderRadius, hitSlop} from './spacing';

export interface Theme {
  colors: ColorPalette;
  typography: Typography;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  hitSlop: typeof hitSlop;
  isDark: boolean;
}

export const lightTheme: Theme = {
  colors: lightColors,
  typography,
  spacing,
  borderRadius,
  hitSlop,
  isDark: false,
};

export const darkTheme: Theme = {
  colors: darkColors,
  typography,
  spacing,
  borderRadius,
  hitSlop,
  isDark: true,
};

export * from './colors';
export * from './typography';
export * from './spacing';
