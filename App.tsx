/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { NavigationContainer } from '@react-navigation/native';
import {
  Button,
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { RootStack } from './src/app/navigation';
import { navigationRef, resetAndNavigate } from './src/shared/utils/navigation';
import { Provider } from 'react-redux';
import { persistor, store } from './src/store';
import { PersistGate } from 'redux-persist/integration/react';
import { useEffect, useState } from 'react';
import { getAuth, onAuthStateChanged } from '@react-native-firebase/auth';
import AppWrapper from './src/shared/components/no-internet/AppWrapper';
import { GROCERY_ROUTES } from './src/app/navigation/grocery/routes';
import AuthListener from './src/shared/components/AuthListener';

import Geolocation from '@react-native-community/geolocation';
import AskLocation from './src/shared/components/AskLocation';

import {
  getMessaging,
  onRegistered,
  register,
} from '@react-native-firebase/messaging';

import {
  getCrashlytics,
  log,
  crash,
  recordError,
} from '@react-native-firebase/crashlytics';
import { getApp } from '@react-native-firebase/app';
import { registerDeviceForPushNotifications } from './src/services/notification';

Geolocation.setRNConfiguration({
  skipPermissionRequests: false,
  authorizationLevel: 'always',
  enableBackgroundLocationUpdates: true,
  locationProvider: 'auto',
});

function readCrashlyticsInstance() {
  const crashlytics = getCrashlytics();
  const sameDefaultApp = getCrashlytics(getApp());
  console.log('Default app name:', crashlytics.app.name);
  console.log(
    'Collection enabled:',
    crashlytics.isCrashlyticsCollectionEnabled,
  );
  console.log('Same Instance for default app:', sameDefaultApp === crashlytics);
}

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

  useEffect(() => {
    const messaging = getMessaging();
    const unsubscribe = onRegistered(messaging, async installationId => {
      console.log('Registered with FID:', installationId);
      await registerDeviceForPushNotifications(installationId);
    });

    register(messaging)
      .then(res => console.log('Registered for push notifications:', res))
      .catch(err =>
        console.error('Error registering for push notifications:', err),
      );

    readCrashlyticsInstance();
    return () => unsubscribe();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {/* <AppContent /> */}

      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <AuthListener>
            <NavigationContainer ref={navigationRef} linking={linking}>
              <AppWrapper>
                <RootStack />
                <AskLocation />
                {/* <Button title="Test crash" onPress={() => crash(crashlytics)} />
                <Button
                  title="Test non-fatal error"
                  onPress={() =>
                    recordError(crashlytics, new Error('Test non-fatal'))
                  }
                /> */}
              </AppWrapper>
            </NavigationContainer>
          </AuthListener>
        </PersistGate>
      </Provider>
    </SafeAreaProvider>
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
