import { Pressable, StyleSheet, Text } from 'react-native';
import React from 'react';
import Lucide, { LucideIconName } from '@react-native-vector-icons/lucide';
import { FONTS } from '../../../../../shared/utils/constants';
import { GROCERY_COLOR_THEM } from '../../../../../shared/utils/theme';

type HeroButtonProps = {
  icon: LucideIconName;
  /** Renders a pill with text. Without it the button is an icon-only circle. */
  label?: string;
  accessibilityLabel?: string;
  onPress: () => void;
};

const HeroButton = ({
  icon,
  label,
  accessibilityLabel = label,
  onPress,
}: HeroButtonProps) => (
  <Pressable
    onPress={onPress}
    hitSlop={8}
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel}
    style={({ pressed }) => [
      styles.button,
      label ? styles.pill : styles.circle,
      pressed && styles.pressed,
    ]}
  >
    <Lucide
      name={icon}
      size={label ? 16 : 18}
      color={GROCERY_COLOR_THEM.white}
    />
    {label && <Text style={styles.label}>{label}</Text>}
  </Pressable>
);

export default HeroButton;

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: GROCERY_COLOR_THEM.whiteAlpha20,
  },
  circle: {
    width: 36,
    height: 36,
  },
  pill: {
    gap: 6,
    paddingVertical: 8,
    paddingLeft: 12,
    paddingRight: 14,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    fontFamily: FONTS.semiBold,
    fontSize: 12,
    lineHeight: 16,
    color: GROCERY_COLOR_THEM.white,
  },
});
