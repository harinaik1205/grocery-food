import axios from 'axios';
import Config from 'react-native-config';
import Geolocation from '@react-native-community/geolocation';
import { Coordinates } from '../types';
import { PermissionStatus, RESULTS } from 'react-native-permissions';

export const reverseGeoCoding = async (lat: number, lng: number) => {
  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${Config.GOOGLE_MAPS_API_KEY}`,
    );

    if (response.data.status === 'OK') {
      const address = response.data.results[0].formatted_address;
      console.log('reverGeocoding', response);

      return address;
    } else {
      console.error('Geo code Failed', response.data);
      return null;
    }
  } catch (error) {
    console.error('reverse geo coding error', error);
    throw new Error(error instanceof Error ? error.message : String(error));
  }
};

export const getCurrentLocation = async () => {
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      async position => {
        try {
          const { latitude, longitude } = position.coords;
          const location = await reverseGeoCoding(latitude, longitude);
          resolve(location);
        } catch (error) {
          reject(error);
        }
      },
      error => {
        reject(error);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
    );
  });
};

export const getCurrentCoordinates = (): Promise<Coordinates> =>
  new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      ({ coords }) =>
        resolve({ latitude: coords.latitude, longitude: coords.longitude }),
      reject,
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
    );
  });

const PERMISSION_DENIED_MESSAGE =
  'Location permission is off. Move the map to pick your spot.';
const PERMISSION_BLOCKED_MESSAGE =
  'Location access is blocked. Enable it in Settings, or move the map to pick your spot.';
const LOCATION_SERVICE_UNAVAILABLE_MESSAGE =
  'Location is not available on this device. Move the map to pick your spot.';
export const LOCATION_UNAVAILABLE_MESSAGE =
  'Unable to read your location. Move the map to pick your spot.';

export const getPermissionErrorMessage = (status: PermissionStatus): string => {
  switch (status) {
    case RESULTS.BLOCKED:
      return PERMISSION_BLOCKED_MESSAGE;
    case RESULTS.UNAVAILABLE:
      return LOCATION_SERVICE_UNAVAILABLE_MESSAGE;
    default:
      return PERMISSION_DENIED_MESSAGE;
  }
};
