/**
 * Spacing - 8pt grid system
 */

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  round: 9999,
} as const;

export const hitSlop = {
  default: {top: 8, bottom: 8, left: 8, right: 8},
  large: {top: 12, bottom: 12, left: 12, right: 12},
  small: {top: 4, bottom: 4, left: 4, right: 4},
} as const;
