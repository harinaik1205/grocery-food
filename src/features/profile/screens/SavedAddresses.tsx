import { FlatList, ListRenderItem, StyleSheet, View } from 'react-native';
import React, { useCallback } from 'react';
import { useAppSelector } from '../../../store/hooks';
import SavedAddressesEmptyState from '../components/saved-addresses/EmptyState';
import ScreenHeader from '../components/saved-addresses/Header';
import AddressCard from '../components/saved-addresses/AddressCard';

import { goBack, navigate } from '../../../shared/utils/navigation';
import { GROCERY_COLOR_THEM } from '../../../shared/utils/theme';
import { AddressType } from '../../../store/slices/addressSlice';
import CurrentLocation from '../components/saved-addresses/CurrentLocation';
import SectionLabel from '../components/saved-addresses/SeactionLabel';
import { PROFILE_ROUTES } from '../../../app/navigation/ProfileNavigation';
import BottomActionBar from '../components/saved-addresses/BottomActionBar';

// AddressType has no id, so index keeps keys unique. Add an id to the type if you can.
const keyExtractor = (item: AddressType, index: number) =>
  `${item.addressType}-${item.houseNo}-${index}`;

const ItemSeparator = () => <View style={styles.separator} />;

const SavedAddresses = () => {
  const addresses = useAppSelector(state => state.address.addresses);

  const handleUseCurrentLocation = useCallback(() => {
    navigate(PROFILE_ROUTES.SELECT_LOCATION);
  }, []);

  const handleAddAddress = useCallback(() => {
    navigate(PROFILE_ROUTES.SELECT_LOCATION);
  }, []);

  const handleMenuPress = useCallback((_address: AddressType) => {
    // TODO: open the "Address options" bottom sheet for this address
  }, []);

  const renderItem: ListRenderItem<AddressType> = useCallback(
    ({ item }) => <AddressCard address={item} onMenuPress={handleMenuPress} />,
    [handleMenuPress],
  );

  if (addresses.length === 0) {
    return <SavedAddressesEmptyState />;
  }

  return (
    <View style={styles.container}>
      <ScreenHeader onBackPress={goBack} title="Saved addresses" />
      <FlatList
        data={addresses}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <CurrentLocation onPress={handleUseCurrentLocation} />
            <SectionLabel title="Saved addresses" />
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
      <BottomActionBar title="Add new address" onPress={handleAddAddress} />
    </View>
  );
};

export default SavedAddresses;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GROCERY_COLOR_THEM.white,
  },
  listContent: {
    padding: 16,
  },
  // Figma: 16 between location row, section label and first card
  listHeader: {
    gap: 16,
    marginBottom: 16,
  },
  separator: {
    height: 16,
  },
});
