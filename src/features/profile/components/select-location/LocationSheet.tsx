import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import { FONTS } from '../../../../shared/utils/constants';
import { AddressSummary } from './AddressSummary';

const DEFAULT_HINT = 'Move the map to adjust the pin';
const BOTTOM_PADDING = 16; // added on top of the safe-area inset
const SHEET_OVERLAP = 24;

type LocationSheetProps = {
  address: string;
  isAddressLoading: boolean;
  addressFailed: boolean;
  /** Shown instead of the default hint when the device location failed. */
  locationError: string | null;
  canConfirm: boolean;
  onRetryAddress: () => void;
  onConfirm: () => void;
};

/** Bottom sheet showing the selected address and the confirm button. */
export const LocationSheet = ({
  address,
  isAddressLoading,
  addressFailed,
  locationError,
  canConfirm,
  onRetryAddress,
  onConfirm,
}: LocationSheetProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[styles.sheet, { paddingBottom: insets.bottom + BOTTOM_PADDING }]}
    >
      <Text style={styles.sheetLabel}>Selected location</Text>

      <AddressSummary
        address={address}
        isLoading={isAddressLoading}
        hasFailed={addressFailed}
        onRetry={onRetryAddress}
      />

      <Text style={[styles.hint, locationError ? styles.hintError : null]}>
        {locationError ?? DEFAULT_HINT}
      </Text>

      <Pressable
        onPress={onConfirm}
        disabled={!canConfirm}
        accessibilityRole="button"
        accessibilityState={{ disabled: !canConfirm }}
        style={({ pressed }) => [
          styles.confirmButton,
          !canConfirm && styles.confirmButtonDisabled,
          pressed && canConfirm && styles.confirmButtonPressed,
        ]}
      >
        <Text style={styles.confirmButtonText}>Confirm location</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  sheet: {
    marginTop: -SHEET_OVERLAP,
    paddingTop: 20,
    paddingHorizontal: 24,
    borderTopLeftRadius: SHEET_OVERLAP,
    borderTopRightRadius: SHEET_OVERLAP,
    backgroundColor: GROCERY_COLOR_THEM.white,
    shadowColor: GROCERY_COLOR_THEM.ink,
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -2 },
    elevation: 8,
  },
  sheetLabel: {
    fontFamily: FONTS.semiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: GROCERY_COLOR_THEM.muted,
  },
  hint: {
    marginTop: 12,
    fontFamily: FONTS.regular,
    fontSize: 13,
    lineHeight: 18,
    color: GROCERY_COLOR_THEM.muted,
  },
  hintError: {
    color: GROCERY_COLOR_THEM.brandDark,
  },
  confirmButton: {
    marginTop: 16,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GROCERY_COLOR_THEM.brand,
  },
  confirmButtonPressed: {
    backgroundColor: GROCERY_COLOR_THEM.brandDark,
  },
  confirmButtonDisabled: {
    opacity: 0.5,
  },
  confirmButtonText: {
    fontFamily: FONTS.semiBold,
    fontSize: 16,
    lineHeight: 20,
    color: GROCERY_COLOR_THEM.white,
  },
});
