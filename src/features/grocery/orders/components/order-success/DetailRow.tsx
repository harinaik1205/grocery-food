import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Lucide, { LucideIconName } from '@react-native-vector-icons/lucide';
import { FONTS } from '../../../../../shared/utils/constants';
import { GROCERY_COLOR_THEM } from '../../../../../shared/utils/theme';

type DetailRowProps = {
  icon: LucideIconName;
  title: string;
  subtitle: string;
};

const DetailRow = ({ icon, title, subtitle }: DetailRowProps) => (
  <View style={styles.row}>
    <View style={styles.iconWrapper}>
      <Lucide name={icon} size={18} color={GROCERY_COLOR_THEM.brand} />
    </View>
    <View style={styles.info}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  </View>
);

export default DetailRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GROCERY_COLOR_THEM.brandLight,
  },
  info: {
    flex: 1,
  },
  title: {
    fontFamily: FONTS.semiBold,
    fontSize: 13,
    lineHeight: 18,
    color: GROCERY_COLOR_THEM.ink,
  },
  subtitle: {
    fontFamily: FONTS.medium,
    fontSize: 12,
    lineHeight: 16,
    color: GROCERY_COLOR_THEM.muted,
  },
});
