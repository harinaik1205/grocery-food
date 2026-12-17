import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { FONTS } from '../../../../../shared/utils/constants';
import { GROCERY_COLOR_THEM } from '../../../../../shared/utils/theme';
import { formatPrice } from '../../../../../shared/utils/helpers';

type BillRowProps = {
  label: string;
  amount: number;
  isTotal?: boolean;
};

const BillRow = ({ label, amount, isTotal = false }: BillRowProps) => (
  <View style={styles.row}>
    <Text style={[styles.label, isTotal && styles.total]}>{label}</Text>
    <Text style={[styles.amount, isTotal && styles.total]}>
      {formatPrice(amount)}
    </Text>
  </View>
);

export default BillRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    fontFamily: FONTS.medium,
    fontSize: 13,
    lineHeight: 18,
    color: GROCERY_COLOR_THEM.muted,
  },
  amount: {
    fontFamily: FONTS.semiBold,
    fontSize: 13,
    lineHeight: 18,
    color: GROCERY_COLOR_THEM.ink,
  },
  total: {
    fontFamily: FONTS.bold,
    fontSize: 15,
    lineHeight: 20,
    color: GROCERY_COLOR_THEM.ink,
  },
});
