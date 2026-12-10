import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import { FONTS } from '../../../../shared/utils/constants';
import ActionButton from './ActionButton';
import Lucide from '@react-native-vector-icons/lucide';

interface BottomActionBarProps {
  title: string;
  onPress: () => void;
}

// If you already have a shared primary button, render it in place of the Pressable below.
const BottomActionBar = ({ title, onPress }: BottomActionBarProps) => (
  <View style={styles.bar}>
    {/* <Pressable
      style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable> */}
    <ActionButton label={title} onPress={onPress} />
  </View>
);

export default BottomActionBar;

const styles = StyleSheet.create({
  // Figma: bar is 98 tall => 14 top + 56 button + 28 bottom, 16 side padding
  bar: {
    paddingTop: 14,
    paddingBottom: 28,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: GROCERY_COLOR_THEM.divider,
    backgroundColor: GROCERY_COLOR_THEM.white,
  },
  button: {
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GROCERY_COLOR_THEM.brand,
  },
  buttonPressed: {
    backgroundColor: GROCERY_COLOR_THEM.brandDark,
  },
  buttonText: {
    fontFamily: FONTS.semiBold,
    fontSize: 16,
    lineHeight: 20,
    color: GROCERY_COLOR_THEM.white,
  },
});
