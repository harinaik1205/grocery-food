import { FlatList, ListRenderItem, StyleSheet, View } from 'react-native';
import React, { useCallback, useMemo, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import SavedAddressesEmptyState from '../components/saved-addresses/EmptyState';
import ScreenHeader from '../components/saved-addresses/Header';
import AddressCard from '../components/saved-addresses/AddressCard';

import { goBack, navigate } from '../../../shared/utils/navigation';
import { GROCERY_COLOR_THEM } from '../../../shared/utils/theme';
import {
  AddressType,
  setDefaultAddress,
  deleteAddress,
} from '../../../store/slices/addressSlice';
import CurrentLocation from '../components/saved-addresses/CurrentLocation';
import SectionLabel from '../components/saved-addresses/SeactionLabel';
import { PROFILE_ROUTES } from '../../../app/navigation/ProfileNavigation';
import BottomActionBar from '../components/saved-addresses/BottomActionBar';
import DeleteAddressDialog from '../components/saved-addresses/DeleteAddressDialog';
import AddressOptionsSheet from '../components/saved-addresses/AddressOptionsSheet';
import usePermissions from '../../../shared/hooks/usePermissions';
import { setShowPermissionModel } from '../../../store/slices/permissionSlice';

const ItemSeparator = () => <View style={styles.separator} />;

const SavedAddresses = () => {
  const addresses = useAppSelector(state => state.address.addresses);
  const dispatch = useAppDispatch();
  const { checkPermissions, requestLocation } = usePermissions();

  const savedAddresses = useMemo(() => {
    const newAddresses = [...addresses];
    const idx = newAddresses.findIndex(address => address.isDefault);
    if (idx !== -1) {
      newAddresses.splice(idx, 1);
      return [addresses[idx], ...newAddresses];
    }
    return newAddresses;
  }, [addresses]);

  const [selectedAddress, setSelectedAddress] = useState<AddressType | null>(
    null,
  );
  const [isOptionsVisible, setIsOptionsVisible] = useState(false);
  const [isDeleteVisible, setIsDeleteVisible] = useState(false);

  const handleUseCurrentLocation = useCallback(async () => {
    const status = await checkPermissions('location');

    if (status === 'denied') {
      const locationStatus = await requestLocation();
      if (locationStatus === 'blocked') {
        dispatch(setShowPermissionModel(true));
      }
    } else {
      navigate(PROFILE_ROUTES.SELECT_LOCATION);
    }
  }, []);

  const handleAddAddress = useCallback(async () => {
    const status = await checkPermissions('location');

    if (status === 'denied') {
      const locationStatus = await requestLocation();
      if (locationStatus === 'blocked') {
        dispatch(setShowPermissionModel(true));
      }
    } else {
      navigate(PROFILE_ROUTES.SELECT_LOCATION);
    }
  }, []);

  const handleMenuPress = useCallback((address: AddressType) => {
    setSelectedAddress(address);
    setIsOptionsVisible(true);
  }, []);

  const handleCloseOptions = () => {
    setIsOptionsVisible(false);
  };

  const handleEditAddress = useCallback(() => {
    if (!selectedAddress) {
      return;
    }
    setIsOptionsVisible(false);
    navigate('AddAddressDetails', {
      address: selectedAddress.address,
      selectedAddress,
    });
  }, [selectedAddress]);

  const handleSetDefaultAddress = useCallback(() => {
    if (!selectedAddress) {
      return;
    }
    dispatch(setDefaultAddress(selectedAddress.id));
    setIsOptionsVisible(false);
  }, [dispatch, selectedAddress]);

  const handleDeleteAddressPress = useCallback(() => {
    setIsOptionsVisible(false);
    setIsDeleteVisible(true);
  }, []);

  const handleCancelDelete = useCallback(() => {
    setIsDeleteVisible(false);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (!selectedAddress) {
      return;
    }
    dispatch(deleteAddress(selectedAddress.id));
    setIsDeleteVisible(false);
  }, [dispatch, selectedAddress]);

  const renderItem: ListRenderItem<AddressType> = useCallback(
    ({ item }) => <AddressCard address={item} onMenuPress={handleMenuPress} />,
    [handleMenuPress],
  );

  if (addresses.length === 0) {
    return <SavedAddressesEmptyState />;
  }

  return (
    <View style={styles.container}>
      <ScreenHeader
        onBackPress={() => navigate(PROFILE_ROUTES.PROFILE)}
        title="Saved addresses"
      />
      <FlatList
        data={savedAddresses}
        keyExtractor={item => item.id}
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

      <AddressOptionsSheet
        visible={isOptionsVisible}
        address={selectedAddress}
        onClose={handleCloseOptions}
        onEdit={handleEditAddress}
        onSetDefault={handleSetDefaultAddress}
        onDelete={handleDeleteAddressPress}
      />
      <DeleteAddressDialog
        visible={isDeleteVisible}
        address={selectedAddress}
        onCancel={handleCancelDelete}
        onConfirm={handleConfirmDelete}
      />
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
