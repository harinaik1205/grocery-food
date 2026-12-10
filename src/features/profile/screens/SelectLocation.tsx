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
  const { checkPermissions, requestLocation } = usePermissions();
  const mapRef = useRef<MapView>(null);

  // Map
  const [initialRegion, setInitialRegion] = useState<Region | null>(null);
  const [isMoving, setIsMoving] = useState(false);

  // Selected location (the coordinates under the pin) and its address
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [address, setAddress] = useState('');
  const [isResolvingAddress, setIsResolvingAddress] = useState(false);
  const [addressFailed, setAddressFailed] = useState(false);

  // Device location
  const [isLocating, setIsLocating] = useState(false);
  const [hasLocationPermission, setHasLocationPermission] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  // Dummy search bar: pressing it opens the search modal (built separately).
  const [isSearchModalVisible, setIsSearchModalVisible] = useState(false);

  /* ------------------------------ Geocoding ------------------------------- */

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

  /* --------------------------- Device location ---------------------------- */

  const ensureLocationPermission =
    useCallback(async (): Promise<PermissionStatus> => {
      const current = await checkPermissions('location');
      return current === RESULTS.DENIED ? requestLocation() : current;
    }, [checkPermissions, requestLocation]);

  const locateUser = useCallback(async (): Promise<Coordinates | null> => {
    setLocationError(null);
    try {
      const status = await ensureLocationPermission();
      const isAllowed =
        status === RESULTS.GRANTED || status === RESULTS.LIMITED;

      setHasLocationPermission(isAllowed);
      if (!isAllowed) {
        setLocationError(getPermissionErrorMessage(status));
        return null;
      }

      return await getCurrentCoordinates();
    } catch {
      setLocationError(LOCATION_UNAVAILABLE_MESSAGE);
      return null;
    }
  }, [ensureLocationPermission]);

  const moveToCoordinate = useCallback((target: Coordinates) => {
    mapRef.current?.animateToRegion(toRegion(target), RECENTER_ANIMATION_MS);
  }, []);

  // 1. On mount: read the device location once and use it as the starting view.
  useEffect(() => {
    let cancelled = false;

    const handleUserLocation = async () => {
      const current = await locateUser();
      if (cancelled) {
        return;
      }
      setInitialRegion(
        current
          ? toRegion(current)
          : toRegion(FALLBACK_COORDINATES, FALLBACK_DELTA),
      );
    };

    handleUserLocation();

    return () => {
      cancelled = true;
    };
  }, [locateUser]);

  // 2. Resolve the address for the starting view as soon as the map mounts.
  useEffect(() => {
    if (initialRegion) {
      updateSelectedLocation({
        latitude: initialRegion.latitude,
        longitude: initialRegion.longitude,
      });
    }
  }, [initialRegion, updateSelectedLocation]);

  /* ------------------------------- Handlers -------------------------------- */

  const handleMapMoveStart = useCallback(() => {
    setIsMoving(true);
  }, []);

  // The pin is fixed at the map centre, so dragging the map moves the pin.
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
    const current = await locateUser();
    setIsLocating(false);
    if (current) {
      moveToCoordinate(current);
    }
  }, [locateUser, moveToCoordinate]);

  const handleRetryAddress = useCallback(() => {
    if (coordinates) {
      resolveAddress(coordinates);
    }
  }, [coordinates, resolveAddress]);

  const handleSearchPress = useCallback(() => {
    // TODO(search modal): render
    //   <SearchLocationModal
    //     visible={isSearchModalVisible}
    //     onClose={() => setIsSearchModalVisible(false)}
    //     onSelect={moveToCoordinate}   // recentres the map and re-geocodes
    //   />
    setIsSearchModalVisible(true);
  }, []);

  const handleConfirmPress = () => {
    if (coordinates && address) {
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
              showsUserLocation={hasLocationPermission}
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
