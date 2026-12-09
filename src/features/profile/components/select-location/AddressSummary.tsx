import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Lucide from '@react-native-vector-icons/lucide';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import { FONTS } from '../../../../shared/utils/constants';

type AddressSummaryProps = {
  address: string;
  isLoading: boolean;
  hasFailed: boolean;
  onRetry: () => void;
};

const LoadingState = () => (
  <View style={styles.addressLoading}>
    <ActivityIndicator size="small" color={GROCERY_COLOR_THEM.brand} />
    <Text style={styles.addressPlaceholder}>Fetching address…</Text>
  </View>
);

const ErrorState = ({ onRetry }: Pick<AddressSummaryProps, 'onRetry'>) => (
  <View style={styles.addressLoading}>
    <Text style={styles.addressPlaceholder}>Unable to fetch the address.</Text>
    <Pressable
      onPress={onRetry}
      accessibilityRole="button"
      accessibilityLabel="Retry fetching address"
      hitSlop={8}
    >
      <Text style={styles.retryText}>Retry</Text>
    </Pressable>
  </View>
);

const AddressBody = ({
  address,
  isLoading,
  hasFailed,
  onRetry,
}: AddressSummaryProps) => {
  if (isLoading) {
    return <LoadingState />;
  }
  if (hasFailed) {
    return <ErrorState onRetry={onRetry} />;
  }
  return (
    <Text
      style={styles.addressText}
      numberOfLines={2}
      accessibilityLiveRegion="polite"
    >
      {address}
    </Text>
  );
};

/** One row: pin icon + the address, a loading indicator, or a retry prompt. */
export const AddressSummary = (props: AddressSummaryProps) => (
  <View style={styles.addressRow}>
    <View style={styles.addressIcon}>
      <Lucide name="map-pin" size={18} color={GROCERY_COLOR_THEM.brand} />
    </View>

    <AddressBody {...props} />
  </View>
);

const styles = StyleSheet.create({
  addressRow: {
    marginTop: 12,
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  addressIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GROCERY_COLOR_THEM.brandLight,
  },
  addressText: {
    flex: 1,
    fontFamily: FONTS.semiBold,
    fontSize: 15,
    lineHeight: 21,
    color: GROCERY_COLOR_THEM.ink,
  },
  addressLoading: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addressPlaceholder: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    lineHeight: 20,
    color: GROCERY_COLOR_THEM.muted,
  },
  retryText: {
    fontFamily: FONTS.semiBold,
    fontSize: 14,
    lineHeight: 20,
    color: GROCERY_COLOR_THEM.brand,
  },
});
