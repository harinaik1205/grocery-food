import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useAppSelector } from '../../../../store/hooks';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const GroceryCartScreen = () => {
  const insets = useSafeAreaInsets();
  const items = useAppSelector(state => state.groceryCart.items);
  return (
    <View style={{ flex: 1, paddingTop: insets.top }}>
      <Text>GroceryCartScreen {items.length}</Text>
    </View>
  );
};

export default GroceryCartScreen;

const styles = StyleSheet.create({});
