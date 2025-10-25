import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Animated from 'react-native-reanimated';
import {Pressable} from 'react-native';
import {useAnimatedPress} from '../hooks/useAnimatedPress';
import {useTheme} from '../hooks/useTheme';
import {Tool} from '../types';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ToolButtonProps {
  tool: Tool;
  isSelected: boolean;
  onPress: () => void;
}

export const ToolButton: React.FC<ToolButtonProps> = ({tool, isSelected, onPress}) => {
  const theme = useTheme();
  const {animatedStyle, onPressIn, onPressOut} = useAnimatedPress();

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={[
        styles.container,
        {
          backgroundColor: isSelected
            ? theme.colors.primary
            : theme.colors.backgroundSecondary,
          borderColor: isSelected ? theme.colors.primary : theme.colors.border,
        },
        animatedStyle,
      ]}
      accessibilityRole="button"
      accessibilityLabel={tool.name}
      accessibilityState={{selected: isSelected}}>
      <Text
        style={[
          theme.typography.caption1,
          {color: isSelected ? theme.colors.textInverse : theme.colors.text},
        ]}>
        {tool.name}
      </Text>
      {tool.isPro && (
        <View style={[styles.proBadge, {backgroundColor: theme.colors.secondary}]}>
          <Text style={[theme.typography.caption2, {color: theme.colors.textInverse}]}>PRO</Text>
        </View>
      )}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 80,
    minHeight: 60,
  },
  proBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
});
