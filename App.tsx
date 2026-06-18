import React, { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import { loadCartData } from './src/store/cartSlice';
import { loadWishlist } from './src/store/wishlistSlice';
import RootNavigator from './src/navigation/StackScreen';

const AppInner = () => {
  useEffect(() => {
    // Load persisted data from AsyncStorage into Redux on startup
    store.dispatch(loadCartData());
    store.dispatch(loadWishlist());
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const App = () => (
  <Provider store={store}>
    <AppInner />
  </Provider>
);

export default App;
