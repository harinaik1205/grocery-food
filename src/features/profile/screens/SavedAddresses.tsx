import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useAppSelector } from '../../../store/hooks';
import SavedAddressesEmptyState from '../components/saved-addresses/EmptyState';

const SavedAddresses = () => {
  const addresses = useAppSelector(state => state.address.addresses);
  if (addresses.length === 0) {
    return <SavedAddressesEmptyState />;
  }
  return (
    <View>
      <Text>SavedAddresses</Text>
    </View>
  );
};

export default SavedAddresses;

const styles = StyleSheet.create({});
