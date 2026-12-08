import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import QuickActionItem from './QuickActionItem';
import Lucide from '@react-native-vector-icons/lucide';
import { GROCERY_COLOR_THEM } from '../../../shared/utils/theme';

const QuickActions = () => {
  return (
    <View style={styles.container}>
      <QuickActionItem
        icon={
          <Lucide
            name="receipt-text"
            size={22}
            color={GROCERY_COLOR_THEM.brandDark}
          />
        }
        title="Orders"
        subTittle="Track & reorder"
      />
      <QuickActionItem
        icon={
          <Lucide
            name="wallet"
            size={22}
            color={GROCERY_COLOR_THEM.brandDark}
          />
        }
        title="Wallet"
        subTittle="₹0 balance"
      />
      <QuickActionItem
        icon={
          <Lucide
            name="headphones"
            size={22}
            color={GROCERY_COLOR_THEM.brandDark}
          />
        }
        title="Support"
        subTittle="Get help"
      />
    </View>
  );
};

export default QuickActions;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 20,
  },
});
