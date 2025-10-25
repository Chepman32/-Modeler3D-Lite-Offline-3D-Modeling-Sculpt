import React from 'react';
import {Pressable, Text, StyleSheet, ViewStyle, TextStyle} from 'react-native';
import Animated from 'react-native-reanimated';
import {useAnimatedPress} from '../hooks/useAnimatedPress';
import {useTheme} from '../hooks/useTheme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  style,
}) => {
  const theme = useTheme();
  const {animatedStyle, onPressIn, onPressOut} = useAnimatedPress();

  const getButtonStyle = (): ViewStyle => {
    const base: ViewStyle = {
      borderRadius: theme.borderRadius.md,
      alignItems: 'center',
      justifyContent: 'center',
    };

    const sizeStyles = {
      small: {paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm},
      medium: {paddingHorizontal: theme.spacing.lg, paddingVertical: theme.spacing.md},
      large: {paddingHorizontal: theme.spacing.xl, paddingVertical: theme.spacing.lg},
    };

    const variantStyles = {
      primary: {backgroundColor: theme.colors.primary},
      secondary: {
        backgroundColor: theme.colors.backgroundSecondary,
        borderWidth: 1,
        borderColor: theme.colors.border,
      },
      ghost: {backgroundColor: 'transparent'},
    };

    return {...base, ...sizeStyles[size], ...variantStyles[variant]};
  };

  const getTextStyle = (): TextStyle => {
    const sizeStyles = {
      small: theme.typography.footnote,
      medium: theme.typography.body,
      large: theme.typography.headline,
    };

    const variantStyles = {
      primary: {color: theme.colors.textInverse},
      secondary: {color: theme.colors.text},
      ghost: {color: theme.colors.primary},
    };

    return {...sizeStyles[size], ...variantStyles[variant]};
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={disabled}
      style={[getButtonStyle(), animatedStyle, disabled && styles.disabled, style]}
      accessibilityRole="button"
      accessibilityLabel={title}>
      <Text style={getTextStyle()}>{title}</Text>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  disabled: {
    opacity: 0.5,
  },
});
