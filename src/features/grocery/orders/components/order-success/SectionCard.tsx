import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { FONTS } from '../../../../../shared/utils/constants';
import { GROCERY_COLOR_THEM } from '../../../../../shared/utils/theme';

type SectionCardProps = {
  title: string;
  children: React.ReactNode;
};

const SectionCard = ({ title, children }: SectionCardProps) => (
  <View style={styles.card}>
    <Text style={styles.title}>{title}</Text>
    {children}
  </View>
);

export default SectionCard;

const styles = StyleSheet.create({
  card: {
    gap: 12,
    padding: 16,
    borderWidth: 1,
    borderRadius: 16,
    borderColor: GROCERY_COLOR_THEM.divider,
    backgroundColor: GROCERY_COLOR_THEM.white,
  },
  title: {
    fontFamily: FONTS.semiBold,
    fontSize: 15,
    lineHeight: 20,
    color: GROCERY_COLOR_THEM.ink,
  },
});
