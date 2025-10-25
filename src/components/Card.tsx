import React from 'react';
import {View, StyleSheet, ViewStyle, Pressable} from 'react-native';
import Animated from 'react-native-reanimated';
import {useAnimatedPress} from '../hooks/useAnimatedPress';
import {useTheme} from '../hooks/useTheme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  elevated?: boolean;
}

export const Card: React.FC<CardProps> = ({children, onPress, style, elevated = true}) => {
  const theme = useTheme();
  const {animatedStyle, onPressIn, onPressOut} = useAnimatedPress();

  const cardStyle: ViewStyle = {
    backgroundColor: elevated ? theme.colors.surfaceElevated : theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    shadowColor: '#000',
    shadowOffset: elevated ? {width: 0, height: 2} : {width: 0, height: 0},
    shadowOpacity: elevated ? 0.1 : 0,
    shadowRadius: elevated ? 8 : 0,
    elevation: elevated ? 4 : 0,
  };

  if (onPress) {
    return (
      <AnimatedPressable
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={[cardStyle, animatedStyle, style]}>
        {children}
      </AnimatedPressable>
    );
  }

  return <View style={[cardStyle, style]}>{children}</View>;
};

const styles = StyleSheet.create({});
