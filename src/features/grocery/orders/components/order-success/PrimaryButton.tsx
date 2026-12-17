import { Pressable, StyleSheet, Text } from 'react-native';
import React from 'react';
import { FONTS } from '../../../../../shared/utils/constants';
import { GROCERY_COLOR_THEM } from '../../../../../shared/utils/theme';

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
};

const PrimaryButton = ({ title, onPress }: PrimaryButtonProps) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
    <Text style={styles.title}>{title}</Text>
  </Pressable>
);

export default PrimaryButton;

const styles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GROCERY_COLOR_THEM.brand,
  },
  pressed: {
    backgroundColor: GROCERY_COLOR_THEM.brandDark,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: 15,
    lineHeight: 20,
    color: GROCERY_COLOR_THEM.white,
  },
});
