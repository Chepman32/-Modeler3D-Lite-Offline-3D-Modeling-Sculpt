import React, {useState} from 'react';
import {View, Text, StyleSheet, SafeAreaView, ScrollView, Pressable} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {GestureDetector, Gesture} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import {RootStackParamList} from '../navigation/RootNavigator';
import {useTheme} from '../hooks/useTheme';
import {useToolStore} from '../stores/toolStore';
import {useViewportStore} from '../stores/viewportStore';
import {Button} from '../components/Button';
import {ToolButton} from '../components/ToolButton';
import {Canvas} from '@shopify/react-native-skia';

type Props = NativeStackScreenProps<RootStackParamList, 'Viewport'>;

export default function ViewportScreen({navigation, route}: Props) {
  const theme = useTheme();
  const {project} = route.params;
  const {tools, currentTool, setCurrentTool} = useToolStore();
  const {gridVisible, axisVisible, toggleGrid, toggleAxis} = useViewportStore();

  // Camera controls
  const rotationX = useSharedValue(0);
  const rotationY = useSharedValue(0);
  const scale = useSharedValue(1);

  const panGesture = Gesture.Pan().onChange(event => {
    rotationY.value += event.changeX * 0.01;
    rotationX.value += event.changeY * 0.01;
  });

  const pinchGesture = Gesture.Pinch()
    .onChange(event => {
      scale.value = Math.max(0.5, Math.min(3, scale.value * event.scale));
    })
    .onEnd(() => {
      scale.value = withSpring(Math.max(0.5, Math.min(3, scale.value)));
    });

  const composed = Gesture.Simultaneous(panGesture, pinchGesture);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {rotateX: `${rotationX.value}rad`},
      {rotateY: `${rotationY.value}rad`},
      {scale: scale.value},
    ],
  }));

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      {/* Header */}
      <View style={[styles.header, {backgroundColor: theme.colors.surface}]}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={[theme.typography.body, {color: theme.colors.primary}]}>Back</Text>
        </Pressable>
        <Text style={[theme.typography.headline, {color: theme.colors.text}]}>
          {project.name}
        </Text>
        <Pressable onPress={() => {}}>
          <Text style={[theme.typography.body, {color: theme.colors.primary}]}>Export</Text>
        </Pressable>
      </View>

      {/* Viewport */}
      <View style={styles.viewport}>
        <GestureDetector gesture={composed}>
          <Animated.View
            style={[
              styles.viewportContent,
              {backgroundColor: theme.colors.viewportBackground},
              animatedStyle,
            ]}>
            <Canvas style={StyleSheet.absoluteFill}>
              {/* 3D rendering goes here */}
            </Canvas>
            <View style={styles.viewportOverlay}>
              <Text style={{color: theme.colors.textInverse}}>3D Viewport</Text>
              <Text style={{color: theme.colors.textInverse, fontSize: 12}}>
                Pan to rotate • Pinch to zoom
              </Text>
            </View>
          </Animated.View>
        </GestureDetector>

        {/* Viewport Controls */}
        <View style={styles.viewportControls}>
          <Button title={gridVisible ? 'Hide Grid' : 'Show Grid'} onPress={toggleGrid} size="small" variant="secondary" />
          <Button title={axisVisible ? 'Hide Axis' : 'Show Axis'} onPress={toggleAxis} size="small" variant="secondary" />
        </View>
      </View>

      {/* Tools Panel */}
      <View style={[styles.toolsPanel, {backgroundColor: theme.colors.surface}]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.toolsList}>
          {tools.map(tool => (
            <ToolButton
              key={tool.type}
              tool={tool}
              isSelected={currentTool === tool.type}
              onPress={() => setCurrentTool(tool.type)}
            />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  viewport: {
    flex: 1,
    position: 'relative',
  },
  viewportContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewportOverlay: {
    alignItems: 'center',
    gap: 8,
  },
  viewportControls: {
    position: 'absolute',
    top: 16,
    right: 16,
    gap: 8,
  },
  toolsPanel: {
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  toolsList: {
    gap: 8,
    paddingHorizontal: 4,
  },
});
