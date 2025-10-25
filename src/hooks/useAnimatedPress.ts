import {useSharedValue, useAnimatedStyle, withSpring, withTiming} from 'react-native-reanimated';
import {GestureType} from '../types';

interface PressAnimationConfig {
  scale?: number;
  duration?: number;
  springConfig?: {
    stiffness: number;
    damping: number;
  };
}

export const useAnimatedPress = (config: PressAnimationConfig = {}) => {
  const {
    scale = 0.96,
    duration = 260,
    springConfig = {stiffness: 240, damping: 18},
  } = config;

  const pressed = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: 1 - (1 - scale) * pressed.value}],
    opacity: 0.75 + 0.25 * (1 - pressed.value),
  }));

  const onPressIn = () => {
    'worklet';
    pressed.value = withSpring(1, springConfig);
  };

  const onPressOut = () => {
    'worklet';
    pressed.value = withTiming(0, {duration});
  };

  return {
    animatedStyle,
    onPressIn,
    onPressOut,
    pressed,
  };
};
