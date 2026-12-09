import React from 'react';
import {
  Pressable,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';

type CircleButtonProps = Omit<PressableProps, 'style'> & {
  style?: StyleProp<ViewStyle>;
};

/** 44px round floating button; pass the icon (or spinner) as children. */
export const CircleButton = ({
  style,
  ...pressableProps
}: CircleButtonProps) => (
  <Pressable
    accessibilityRole="button"
    {...pressableProps}
    style={[styles.circleButton, style]}
  />
);

const styles = StyleSheet.create({
  circleButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GROCERY_COLOR_THEM.white,
    shadowColor: GROCERY_COLOR_THEM.ink,
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
});
