import React, { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import Lucide from '@react-native-vector-icons/lucide';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import { FONTS } from '../../../../shared/utils/constants';

interface OptionRowProps {
  icon: ComponentProps<typeof Lucide>['name'];
  label: string;
  onPress: () => void;
  destructive?: boolean;
}

const OptionRow = ({ icon, label, onPress, destructive }: OptionRowProps) => {
  const color = destructive
    ? GROCERY_COLOR_THEM.brandDark
    : GROCERY_COLOR_THEM.ink;

  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Lucide name={icon} size={22} color={color} />
      <Text style={[styles.label, { color }]}>{label}</Text>
    </Pressable>
  );
};

export default OptionRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 16,
  },
  rowPressed: {
    opacity: 0.6,
  },
  label: {
    fontFamily: FONTS.bold,
    fontSize: 15,
  },
});
