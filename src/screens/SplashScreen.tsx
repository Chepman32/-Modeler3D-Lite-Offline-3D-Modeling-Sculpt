import React, {useEffect} from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';
import {Canvas, Circle, Group, useValue} from '@shopify/react-native-skia';
import {
  useSharedValue,
  withSpring,
  withTiming,
  useAnimatedStyle,
  runOnJS,
} from 'react-native-reanimated';
import Animated from 'react-native-reanimated';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/RootNavigator';
import {useTheme} from '../hooks/useTheme';
import {storage} from '../utils/storage';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const {width, height} = Dimensions.get('window');

export default function SplashScreen({navigation}: Props) {
  const theme = useTheme();
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.5);

  useEffect(() => {
    // Initialize app
    const init = async () => {
      await storage.init();
      // Simulate loading
      await new Promise(resolve => setTimeout(resolve, 2000));
      navigation.replace('ProjectsList');
    };

    // Animate splash
    opacity.value = withTiming(1, {duration: 600});
    scale.value = withSpring(1, {
      stiffness: 240,
      damping: 18,
    });

    init();
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{scale: scale.value}],
  }));

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <Animated.View style={[styles.content, animatedStyle]}>
        <Text style={[theme.typography.largeTitle, {color: theme.colors.text}]}>
          Modeler3D Lite
        </Text>
        <Text style={[theme.typography.subheadline, {color: theme.colors.textSecondary}]}>
          Offline 3D Modeling & Sculpt
        </Text>
      </Animated.View>

      {/* Skia animated particles */}
      <Canvas style={styles.canvas}>
        <Group>
          <Circle cx={width / 2} cy={height / 2} r={50} color={theme.colors.primary} />
        </Group>
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    gap: 16,
    zIndex: 1,
  },
  canvas: {
    position: 'absolute',
    width,
    height,
  },
});
