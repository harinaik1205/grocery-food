import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Lucide from '@react-native-vector-icons/lucide';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import { FONTS } from '../../../../shared/utils/constants';

interface CurrentLocationProps {
  onPress: () => void;
  title?: string;
  subtitle?: string;
}

const CurrentLocation = ({
  onPress,
  title = 'Use current location',
  subtitle = 'Using GPS',
}: CurrentLocationProps) => (
  <Pressable
    style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={title}
  >
    <View style={styles.iconWrap}>
      <Lucide name="locate-fixed" size={22} color={GROCERY_COLOR_THEM.brand} />
    </View>
    <View style={styles.text}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
    <Lucide name="chevron-right" size={18} color={GROCERY_COLOR_THEM.muted} />
  </Pressable>
);

export default CurrentLocation;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderRadius: 16,
    borderColor: GROCERY_COLOR_THEM.border,
    backgroundColor: GROCERY_COLOR_THEM.white,
  },
  rowPressed: {
    backgroundColor: GROCERY_COLOR_THEM.brandTint,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GROCERY_COLOR_THEM.brandLight,
  },
  text: {
    flex: 1,
    gap: 1,
  },
  title: {
    fontFamily: FONTS.semiBold,
    fontSize: 14,
    lineHeight: 18,
    color: GROCERY_COLOR_THEM.ink,
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    lineHeight: 15,
    color: GROCERY_COLOR_THEM.muted,
  },
});
