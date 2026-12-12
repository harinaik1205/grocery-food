import { Image, StatusBar, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import { FONTS } from '../../../../shared/utils/constants';
import Lucide from '@react-native-vector-icons/lucide';
import ScreenHeader from './Header';
import { goBack, navigate } from '../../../../shared/utils/navigation';
import ActionButton from './ActionButton';
import { PROFILE_ROUTES } from '../../../../app/navigation/ProfileNavigation';
import usePermissions from '../../../../shared/hooks/usePermissions';
import { useAppDispatch } from '../../../../store/hooks';
import { setShowPermissionModel } from '../../../../store/slices/permissionSlice';

const SavedAddressesEmptyState = () => {
  const { checkPermissions, requestLocation } = usePermissions();
  const dispatch = useAppDispatch();
  const handleNavigate = async () => {
    const status = await checkPermissions('location');

    if (status === 'denied') {
      const locationStatus = await requestLocation();
      if (locationStatus === 'blocked') {
        dispatch(setShowPermissionModel(true));
      }
    } else {
      navigate(PROFILE_ROUTES.SELECT_LOCATION);
    }
  };
  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader onBackPress={goBack} title="Saved addresses" />
      <View style={styles.body}>
        <Image
          source={require('../../../../assets/images/saved-address-empty-state.png')}
          style={styles.illustration}
          resizeMode="contain"
          // Decorative: the title and description carry the meaning.
          accessible={false}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          testID="saved-addresses-empty-state-illustration"
        />
        <Text style={styles.title}>No saved addresses</Text>
        <Text style={styles.description}>
          Add your home, work or any place you order from, so checkout is just a
          tap away.
        </Text>
      </View>

      <View style={styles.actions}>
        <ActionButton
          variant="primary"
          label="Add new address"
          onPress={handleNavigate}
        />
        <ActionButton
          variant="outline"
          icon="locate-fixed"
          label="Use current location"
          onPress={handleNavigate}
        />
      </View>
    </View>
  );
};

export default SavedAddressesEmptyState;

const styles = StyleSheet.create({
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  illustration: {
    width: 220,
    height: 220,
  },
  title: {
    marginTop: 24,
    fontFamily: FONTS.bold,
    fontSize: 20,
    lineHeight: 28,
    textAlign: 'center',
    color: GROCERY_COLOR_THEM.ink,
  },
  description: {
    marginTop: 8,
    maxWidth: 280,
    fontFamily: FONTS.regular,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: GROCERY_COLOR_THEM.muted,
  },
  actions: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 12,
  },
});
