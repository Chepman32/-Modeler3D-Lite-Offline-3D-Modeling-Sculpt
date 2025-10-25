import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Project} from '../types';

// Screens
import SplashScreen from '../screens/SplashScreen';
import ProjectsListScreen from '../screens/ProjectsListScreen';
import ViewportScreen from '../screens/ViewportScreen';
import SettingsScreen from '../screens/SettingsScreen';

export type RootStackParamList = {
  Splash: undefined;
  ProjectsList: undefined;
  Viewport: {project: Project};
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          gestureEnabled: true,
          gestureDirection: 'horizontal',
        }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="ProjectsList" component={ProjectsListScreen} />
        <Stack.Screen name="Viewport" component={ViewportScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
