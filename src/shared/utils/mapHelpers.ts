import Config from 'react-native-config';
import type { LatLng } from 'react-native-maps';

// Put this in env (react-native-config / expo-constants), don't hardcode it
const GOOGLE_MAPS_API_KEY = Config.GOOGLE_MAPS_API_KEY!;

export type RouteInfo = {
  coordinates: LatLng[];
  distanceMeters: number;
  durationSeconds: number;
};

/** Decodes a Google encoded polyline string into an array of coordinates */
export const decodePolyline = (encoded: string): LatLng[] => {
  const points: LatLng[] = [];
  let index = 0;
  let lat = 0;
  let lng = 0;

  while (index < encoded.length) {
    let shift = 0;
    let result = 0;
    let byte: number;

    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    lat += result & 1 ? ~(result >> 1) : result >> 1;

    shift = 0;
    result = 0;
    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    lng += result & 1 ? ~(result >> 1) : result >> 1;

    points.push({ latitude: lat / 1e5, longitude: lng / 1e5 });
  }

  return points;
};

/** Fetches the driving route between two points from Google Routes API */
export const getDirections = async (
  origin: LatLng,
  destination: LatLng,
  signal?: AbortSignal,
): Promise<RouteInfo> => {
  const response = await fetch(
    'https://routes.googleapis.com/directions/v2:computeRoutes',
    {
      method: 'POST',
      signal,
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': GOOGLE_MAPS_API_KEY,
        // Only request the fields we need (keeps the cost/latency down)
        'X-Goog-FieldMask':
          'routes.distanceMeters,routes.duration,routes.polyline.encodedPolyline',
      },
      body: JSON.stringify({
        origin: {
          location: {
            latLng: { latitude: origin.latitude, longitude: origin.longitude },
          },
        },
        destination: {
          location: {
            latLng: {
              latitude: destination.latitude,
              longitude: destination.longitude,
            },
          },
        },
        travelMode: 'DRIVE', // 'TWO_WHEELER' is useful for delivery bikes
        polylineQuality: 'HIGH_QUALITY',
      }),
    },
  );

  if (!response.ok) {
    throw new Error(`Routes API error: ${response.status}`);
  }

  const data = await response.json();
  const route = data.routes?.[0];
  console.log(data);

  if (!route?.polyline?.encodedPolyline) {
    throw new Error('No route found');
  }

  return {
    coordinates: decodePolyline(route.polyline.encodedPolyline),
    distanceMeters: route.distanceMeters,
    durationSeconds: parseInt(route.duration, 10), // comes back as "123s"
  };
};

export const customMapStyle = [
  {
    featureType: 'administrative.land_parcel',
    elementType: 'labels',
    stylers: [
      {
        visibility: 'off',
      },
    ],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text',
    stylers: [
      {
        visibility: 'off',
      },
    ],
  },
  {
    featureType: 'poi.business',
    stylers: [
      {
        visibility: 'off',
      },
    ],
  },
  {
    featureType: 'road',
    elementType: 'labels.icon',
    stylers: [
      {
        visibility: 'off',
      },
    ],
  },
  {
    featureType: 'road.local',
    elementType: 'labels',
    stylers: [
      {
        visibility: 'off',
      },
    ],
  },
  {
    featureType: 'transit',
    stylers: [
      {
        visibility: 'off',
      },
    ],
  },
];
