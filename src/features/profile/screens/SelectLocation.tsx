import React, { useCallback, useEffect, useRef, useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import MapView, { type Region } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';

import { RESULTS, type PermissionStatus } from 'react-native-permissions';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GROCERY_COLOR_THEM } from '../../../shared/utils/theme';
import { FONTS } from '../../../shared/utils/constants';
import {
  getCurrentCoordinates,
  getPermissionErrorMessage,
  LOCATION_UNAVAILABLE_MESSAGE,
  reverseGeoCoding,
} from '../../../shared/services/locationServices';
import usePermissions from '../../../shared/hooks/usePermissions';

import {
  LocationLoader,
  LocationPin,
  MapSearchBar,
  RecenterButton,
} from '../components/select-location';
import { LocationSheet } from '../components/select-location/LocationSheet';
import { Coordinates } from '../../../shared/types';
import PlacesModal from '../components/select-location/PlacesModal';
import { navigate } from '../../../shared/utils/navigation';
import { PROFILE_ROUTES } from '../../../app/navigation/ProfileNavigation';
import { useAppSelector } from '../../../store/hooks';

export type SelectedLocation = Coordinates & {
  address: string;
};

const FALLBACK_COORDINATES: Coordinates = {
  latitude: 20.5937,
  longitude: 78.9629,
};

export const STREET_LEVEL_DELTA = 0.005; // zoom used once we know where the user is
const FALLBACK_DELTA = 10; // wide zoom used for the fallback view
const RECENTER_ANIMATION_MS = 500;

const toRegion = (
  { latitude, longitude }: Coordinates,
  delta: number = STREET_LEVEL_DELTA,
): Region => ({
  latitude,
  longitude,
  latitudeDelta: delta,
  longitudeDelta: delta,
});

const SelectLocationScreen = ({}) => {
  const mapRef = useRef<MapView>(null);

  const [initialRegion, setInitialRegion] = useState<Region | null>(null);
  const [isMoving, setIsMoving] = useState(false);

  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [address, setAddress] = useState('');
  const [isResolvingAddress, setIsResolvingAddress] = useState(false);
  const [addressFailed, setAddressFailed] = useState(false);

  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const [isSearchModalVisible, setIsSearchModalVisible] = useState(false);

  const resolveAddress = useCallback(
    async ({ latitude, longitude }: Coordinates) => {
      setIsResolvingAddress(true);
      setAddressFailed(false);

      try {
        const result = await reverseGeoCoding(latitude, longitude);
        if (!result) {
          throw new Error('Empty address');
        }
        setAddress(result);
      } catch {
        setAddress('');
        setAddressFailed(true);
      } finally {
        setIsResolvingAddress(false);
      }
    },
    [],
  );

  const updateSelectedLocation = useCallback(
    (next: Coordinates) => {
      setCoordinates(next);
      resolveAddress(next);
    },
    [resolveAddress],
  );

  const moveToCoordinate = useCallback((target: Coordinates) => {
    mapRef.current?.animateToRegion(toRegion(target), RECENTER_ANIMATION_MS);
  }, []);

  useEffect(() => {
    const handleUserLocation = async () => {
      Geolocation.getCurrentPosition(
        position => {
          const coords = position.coords;
          setInitialRegion(toRegion(coords));
        },
        error => setLocationError(error.message),
      );
    };

    handleUserLocation();
  }, []);

  useEffect(() => {
    if (initialRegion) {
      updateSelectedLocation({
        latitude: initialRegion.latitude,
        longitude: initialRegion.longitude,
      });
    }
  }, [initialRegion, updateSelectedLocation]);

  const handleMapMoveStart = useCallback(() => {
    setIsMoving(true);
  }, []);

  const handleRegionChangeComplete = useCallback(
    (region: Coordinates) => {
      setIsMoving(false);
      updateSelectedLocation({
        latitude: region.latitude,
        longitude: region.longitude,
      });
    },
    [updateSelectedLocation],
  );

  const handleRecenterPress = useCallback(async () => {
    setIsLocating(true);
    Geolocation.getCurrentPosition(
      position => {
        const coords = position.coords;
        setIsLocating(false);
        moveToCoordinate(coords);
      },
      error => setLocationError(error.message),
    );
  }, []);

  const handleRetryAddress = useCallback(() => {
    if (coordinates) {
      resolveAddress(coordinates);
    }
  }, [coordinates, resolveAddress]);

  const handleSearchPress = useCallback(() => {
    setIsSearchModalVisible(true);
  }, []);

  const handleConfirmPress = () => {
    if (coordinates && address) {
      navigate(PROFILE_ROUTES.ADD_ADDRESS_DETAILS, {
        address,
        coordinates,
      });
    }
  };
  const canConfirm =
    Boolean(coordinates && address) && !isResolvingAddress && !isMoving;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {initialRegion ? (
        <>
          <View style={styles.mapContainer}>
            <MapView
              ref={mapRef}
              style={StyleSheet.absoluteFill}
              initialRegion={initialRegion}
              onPanDrag={handleMapMoveStart}
              onRegionChange={handleMapMoveStart}
              onRegionChangeComplete={handleRegionChangeComplete}
              showsMyLocationButton={false}
            />

            <LocationPin isLifted={isMoving} />

            <MapSearchBar
              isSearchOpen={isSearchModalVisible}
              onSearchPress={handleSearchPress}
            />

            <RecenterButton
              isLocating={isLocating}
              onPress={handleRecenterPress}
            />
          </View>

          <LocationSheet
            address={address}
            isAddressLoading={isResolvingAddress}
            addressFailed={addressFailed}
            locationError={locationError}
            canConfirm={canConfirm}
            onRetryAddress={handleRetryAddress}
            onConfirm={handleConfirmPress}
          />
        </>
      ) : (
        <LocationLoader />
      )}

      <PlacesModal
        setShowModal={setIsSearchModalVisible}
        showModal={isSearchModalVisible}
        setInitialRegion={setInitialRegion}
        handleRegioChange={handleRegionChangeComplete}
        moveToCoordinate={moveToCoordinate}
      />
    </View>
  );
};

export default SelectLocationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GROCERY_COLOR_THEM.white,
  },
  mapContainer: {
    flex: 1,
  },
});
