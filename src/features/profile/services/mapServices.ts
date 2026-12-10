import axios from 'axios';
import Config from 'react-native-config';
import { Region } from 'react-native-maps';

export const getPlacesAutoComplete = async (input: string) => {
  try {
    const config = {
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': Config.GOOGLE_MAPS_API_KEY,
      },
    };
    const payload = { input };
    const response = await axios.post(
      'https://places.googleapis.com/v1/places:autocomplete',
      payload,
      config,
    );

    return response.data;
  } catch (error) {
    console.log('auto complete places api error', error);
    throw error;
  }
};

export const getPlaceDetails = async (
  placeId: string,
): Promise<{ latitude: number; longitude: number }> => {
  try {
    const response = await axios.get(
      `https://places.googleapis.com/v1/places/${placeId}?fields=location&key=${Config.GOOGLE_MAPS_API_KEY}`,
    );
    console.log('place details', response);

    return response?.data.location;
  } catch (error) {
    console.log('place details api error', error);
    throw error;
  }
};
