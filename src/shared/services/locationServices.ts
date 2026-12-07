import axios from 'axios';
import Config from 'react-native-config';
import Geolocation from '@react-native-community/geolocation';

export const reverseGeoCoding = async (lat: number, lng: number) => {
  console.log(Config.GOOGLE_MAPS_API_KEY);
  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${Config.GOOGLE_MAPS_API_KEY}`,
    );
    console.log('reverGeocoding', response);

    if (response.data.status === 'OK') {
      const address = response.data.results[0].formatted_address;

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
