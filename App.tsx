/**
 * Modeler3D Lite - Offline 3D Modeling & Sculpt
 * Production-ready iOS-first app built with React Native
 */

import React, {useEffect} from 'react';
import {StatusBar} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {RootNavigator} from './src/navigation/RootNavigator';
import {useProjectStore} from './src/stores/projectStore';
import {useAssetStore} from './src/stores/assetStore';
import {useIAPStore} from './src/stores/iapStore';

function App(): React.JSX.Element {
  const loadProjects = useProjectStore(state => state.loadProjects);
  const loadAssets = useAssetStore(state => state.loadAssets);
  const loadProducts = useIAPStore(state => state.loadProducts);

  useEffect(() => {
    // Initialize app stores
    loadProjects();
    loadAssets();
    loadProducts();
  }, []);

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <StatusBar barStyle="dark-content" />
      <RootNavigator />
    </GestureHandlerRootView>
  );
}

export default App;
