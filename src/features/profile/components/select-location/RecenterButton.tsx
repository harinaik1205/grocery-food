import React from 'react';
import { ActivityIndicator, StyleSheet } from 'react-native';
import Lucide from '@react-native-vector-icons/lucide';

import { CircleButton } from './CircleButton';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';

const EDGE_MARGIN = 16;
export const SHEET_OVERLAP = 24;

type RecenterButtonProps = {
  isLocating: boolean;
  onPress: () => void;
};

/** "Use my current location" button, anchored above the bottom sheet. */
export const RecenterButton = ({
  isLocating,
  onPress,
}: RecenterButtonProps) => (
  <CircleButton
    onPress={onPress}
    disabled={isLocating}
    accessibilityLabel="Use my current location"
    style={styles.locateButton}
  >
    {isLocating ? (
      <ActivityIndicator color={GROCERY_COLOR_THEM.brand} />
    ) : (
      <Lucide name="locate-fixed" size={22} color={GROCERY_COLOR_THEM.brand} />
    )}
  </CircleButton>
);

const styles = StyleSheet.create({
  locateButton: {
    position: 'absolute',
    right: EDGE_MARGIN,
    bottom: SHEET_OVERLAP + EDGE_MARGIN,
  },
});
