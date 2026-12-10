import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import { FONTS } from '../../../../shared/utils/constants';
interface SectionLabelProps {
  title: string;
}

const SectionLabel = ({ title }: SectionLabelProps) => (
  <Text style={styles.label} accessibilityRole="header">
    {title}
  </Text>
);

export default SectionLabel;

const styles = StyleSheet.create({
  label: {
    fontFamily: FONTS.bold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: GROCERY_COLOR_THEM.muted,
  },
});
