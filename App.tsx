/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { RootStack } from './src/app/navigation';
import { navigationRef, resetAndNavigate } from './src/shared/utils/navigation';
import { Provider } from 'react-redux';
import { store } from './src/store';
import { mmkvStorage } from './src/shared/utils/storage';
import { useEffect, useState } from 'react';
import { getAuth, onAuthStateChanged } from '@react-native-firebase/auth';
import AppWrapper from './src/shared/components/no-internet/AppWrapper';
import { GROCERY_ROUTES } from './src/app/navigation/grocery/routes';

const linking = {
  prefixes: ['zesta://', 'https://grocery-delivery-app-deeplinking.vercel.app'],
  config: {
    screens: {
      vertical: {
        screens: {
          [GROCERY_ROUTES.PRODUCT_DETAILS_SCREEN]: 'products/:productId',
          [GROCERY_ROUTES.CART_SCREEN]: 'share=cart/:cartId',
          [GROCERY_ROUTES.PRODUCT_CATEGORIES_SCREEN]:
            'products/categories/:categoryId',
        },
      },
    },
  },
};

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const subscriber = onAuthStateChanged(getAuth(), handleAuthStateChanged);
    return subscriber;
  }, []);

  function handleAuthStateChanged(user: any) {
    if (user) {
      mmkvStorage.setItem('user', JSON.stringify(user));
      resetAndNavigate('vertical');
      console.log('auth state changed');
      // Some Android devices auto-retrieve the SMS code and complete sign-in
      // without the user typing it. Hide the code UI and navigate away when
      // this fires; entering the same code again will fail because it was used.
    } else {
      console.log('auth state changed');
      mmkvStorage.removeItem('user');
      resetAndNavigate('login');
    }
    setInitializing(false);
  }

  if (initializing) return null;
  return (
    <NavigationContainer ref={navigationRef} linking={linking}>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        {/* <AppContent /> */}

        <Provider store={store}>
          <AppWrapper>
            <RootStack />
          </AppWrapper>
          {/* <NoInternet /> */}
        </Provider>
      </SafeAreaProvider>
    </NavigationContainer>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
