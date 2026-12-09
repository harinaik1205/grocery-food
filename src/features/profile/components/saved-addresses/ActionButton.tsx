import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import Lucide from '@react-native-vector-icons/lucide';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import { FONTS } from '../../../../shared/utils/constants';

type LucideIconName = React.ComponentProps<typeof Lucide>['name'];

export type ActionButtonVariant = 'primary' | 'outline';

export type ActionButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ActionButtonVariant;
  icon?: LucideIconName;
  testID?: string;
};

const ActionButton = ({
  label,
  onPress,
  variant = 'primary',
  icon,
  testID,
}: ActionButtonProps) => {
  const isPrimary = variant === 'primary';
  const contentColor = isPrimary
    ? GROCERY_COLOR_THEM.white
    : GROCERY_COLOR_THEM.brand;

  return (
    <Pressable
      onPress={onPress}
      testID={testID}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.outline,
        pressed && (isPrimary ? styles.primaryPressed : styles.outlinePressed),
      ]}
    >
      {icon ? <Lucide name={icon} size={20} color={contentColor} /> : null}
      <Text style={[styles.label, { color: contentColor }]}>{label}</Text>
    </Pressable>
  );
};

export default ActionButton;

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 14,
  },
  primary: {
    height: 56,
    backgroundColor: GROCERY_COLOR_THEM.brand,
  },
  primaryPressed: {
    backgroundColor: GROCERY_COLOR_THEM.brandDark,
  },
  outline: {
    height: 52,
    backgroundColor: GROCERY_COLOR_THEM.white,
    borderWidth: 1,
    borderColor: GROCERY_COLOR_THEM.brand,
  },
  outlinePressed: {
    backgroundColor: GROCERY_COLOR_THEM.brandLight,
  },
  label: {
    fontFamily: FONTS.semiBold,
    fontSize: 15,
    lineHeight: 19,
  },
});
