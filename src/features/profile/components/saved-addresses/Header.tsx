import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Lucide from '@react-native-vector-icons/lucide';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import { FONTS } from '../../../../shared/utils/constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export type ScreenHeaderProps = {
  title: string;
  onBackPress: () => void;
};

const ScreenHeader = ({ title, onBackPress }: ScreenHeaderProps) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.row}>
        <Pressable
          onPress={onBackPress}
          hitSlop={8}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.backButtonPressed,
          ]}
        >
          <Lucide
            name={'chevron-left'}
            size={22}
            color={GROCERY_COLOR_THEM.ink}
          />
        </Pressable>
        <Text style={styles.title} numberOfLines={1} accessibilityRole="header">
          {title}
        </Text>
      </View>
    </View>
  );
};

export default ScreenHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: GROCERY_COLOR_THEM.white,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: GROCERY_COLOR_THEM.divider,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: GROCERY_COLOR_THEM.border,
  },
  backButtonPressed: {
    backgroundColor: GROCERY_COLOR_THEM.brandTint,
  },
  title: {
    flex: 1,
    fontFamily: FONTS.bold,
    fontSize: 18,
    lineHeight: 25,
    color: GROCERY_COLOR_THEM.ink,
  },
});
