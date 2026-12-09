import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import { FONTS } from '../../../../shared/utils/constants';

/** Full-screen state shown while the starting location is being read. */
export const LocationLoader = () => (
  <View style={styles.loader}>
    <ActivityIndicator size="large" color={GROCERY_COLOR_THEM.brand} />
    <Text style={styles.loaderText}>Finding your location…</Text>
  </View>
);

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loaderText: {
    fontFamily: FONTS.medium,
    fontSize: 14,
    lineHeight: 20,
    color: GROCERY_COLOR_THEM.muted,
  },
});
