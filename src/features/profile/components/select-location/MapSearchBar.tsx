import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Lucide from '@react-native-vector-icons/lucide';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import { FONTS } from '../../../../shared/utils/constants';
import { goBack } from '../../../../shared/utils/navigation';
import { CircleButton } from './CircleButton';

const TOP_OFFSET = 12; // gap below the status bar / notch

type MapSearchBarProps = {
  onBackPress?: () => void;
  onSearchPress?: () => void;
  /** Whether the search modal is currently open (for accessibility). */
  isSearchOpen: boolean;
};

/** Back button + dummy search bar floating over the top of the map. */
export const MapSearchBar = ({
  onSearchPress,
  isSearchOpen,
}: MapSearchBarProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.topBar, { top: insets.top + TOP_OFFSET }]}>
      <CircleButton onPress={goBack} accessibilityLabel="Go back">
        <Lucide name="arrow-left" size={22} color={GROCERY_COLOR_THEM.ink} />
      </CircleButton>

      <Pressable
        onPress={onSearchPress}
        accessibilityRole="search"
        accessibilityLabel="Search for area or street name"
        accessibilityState={{ expanded: isSearchOpen }}
        style={styles.searchBar}
      >
        <Lucide name="search" size={18} color={GROCERY_COLOR_THEM.muted} />
        <Text style={styles.searchText} numberOfLines={1}>
          Search for area, street name…
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  topBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  searchBar: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    backgroundColor: GROCERY_COLOR_THEM.white,
    shadowColor: GROCERY_COLOR_THEM.ink,
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  searchText: {
    flex: 1,
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: GROCERY_COLOR_THEM.placeholder,
  },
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
