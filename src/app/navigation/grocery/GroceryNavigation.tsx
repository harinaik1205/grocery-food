import { StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TabNavigation from './TabNavigation';
import ProductCategories from '../../../features/grocery/explore/screens/ProductCategories';
import { GROCERY_ROUTES } from './routes';
import ProductDetails from '../../../features/grocery/explore/screens/ProductDetails';
import GroceryCartScreen from '../../../features/grocery/cart/screens/GroceryCartScreen';
import FloatingCartPill from '../../../features/grocery/cart/components/FloatingCartPill';

import { useAppSelector } from '../../../store/hooks';
import { OrderSuccessScreen } from '../../../features/grocery';

const Stack = createNativeStackNavigator();

const GroceryNavigation = () => {
  const [activeRoute, setActiveRoute] = useState(GROCERY_ROUTES.GROCERY_TABS);

  return (
    <>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="GroceryTabs"
        screenListeners={({ route }) => ({
          focus: () => setActiveRoute(route.name),
        })}
      >
        <Stack.Screen
          name={GROCERY_ROUTES.GROCERY_TABS}
          component={TabNavigation}
        />
        <Stack.Screen
          name={GROCERY_ROUTES.PRODUCT_CATEGORIES_SCREEN}
          component={ProductCategories}
        />
        <Stack.Screen
          name={GROCERY_ROUTES.PRODUCT_DETAILS_SCREEN}
          component={ProductDetails}
        />

        <Stack.Screen
          name={GROCERY_ROUTES.CART_SCREEN}
          component={GroceryCartScreen}
        />
        <Stack.Screen
          name={GROCERY_ROUTES.ORDER_SUCCESS}
          component={OrderSuccessScreen}
        />
      </Stack.Navigator>
      <FloatingCartPill
        activeRoute={activeRoute}
        bottomOffset={activeRoute === GROCERY_ROUTES.GROCERY_TABS ? 70 : 0}
      />
    </>
  );
};

export default GroceryNavigation;

const styles = StyleSheet.create({});
