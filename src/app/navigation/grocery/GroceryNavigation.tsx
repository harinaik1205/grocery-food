import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TabNavigation from './TabNavigation';
import ProductCategories from '../../../features/grocery/explore/screens/ProductCategories';
import { GROCERY_ROUTES } from './routes';
import ProductDetails from '../../../features/grocery/explore/screens/ProductDetails';
import GroceryCartScreen from '../../../features/grocery/cart/GroceryCartScreen';

const Stack = createNativeStackNavigator();

const GroceryNavigation = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName="GroceryTabs"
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
    </Stack.Navigator>
  );
};

export default GroceryNavigation;

const styles = StyleSheet.create({});
