import { StyleSheet, Text, View } from 'react-native';
import React, { FC, useEffect, useRef, useState } from 'react';
import MapView, { Camera, LatLng, Polyline } from 'react-native-maps';
import { screenHeight } from '../../../explore/components/ProductItem';
import { getDirections } from '../../../../../shared/utils/mapHelpers';
import { DeliveryMarker, PickupMarker, RiderMarker } from './MapMarkers';

interface LiveMapProps {
  pickupLocation: LatLng;
  deliveryLocation: LatLng;
  deliveryPersonLocation?: LatLng;
  hasAccepted?: boolean;
  hasPicked?: boolean;
}

const LiveMap: FC<LiveMapProps> = ({
  pickupLocation,
  deliveryLocation,
  deliveryPersonLocation,
  hasAccepted,
  hasPicked,
}) => {
  const [routeCoords, setRouteCoords] = useState<LatLng[]>([]);

  const mapRef = useRef<MapView | null>(null);

  const initialCamera: Camera = {
    center: pickupLocation,
    pitch: 0,
    heading: 0,
    zoom: 15,
    altitude: 1000,
  };

  // Fetch the road route
  useEffect(() => {
    const controller = new AbortController();

    let origin = pickupLocation;

    if (deliveryPersonLocation) {
      console.log('delivery person coords');
      origin = deliveryPersonLocation;
    }

    getDirections(origin, deliveryLocation, controller.signal)
      .then(route => setRouteCoords(route.coordinates))
      .catch(error => {
        if (error.name === 'AbortError') return;
        console.warn('Directions failed, falling back to straight line', error);
        setRouteCoords([pickupLocation, deliveryLocation]);
      });

    return () => controller.abort();
  }, [pickupLocation, deliveryLocation, deliveryPersonLocation]);

  // Zoom the map so the whole route is visible
  useEffect(() => {
    if (routeCoords.length > 1) {
      mapRef.current?.fitToCoordinates(routeCoords, {
        edgePadding: { top: 80, right: 60, bottom: 60, left: 60 },
        animated: true,
      });
    }
  }, [routeCoords]);

  console.log('dpl->', deliveryPersonLocation);
  console.log('hasAccepted', hasAccepted);
  console.log('hasPicked', hasPicked);

  return (
    <View style={{ width: '100%', height: screenHeight * 0.35 }}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        provider="google"
        userInterfaceStyle="dark"
        camera={initialCamera}
        // customMapStyle={customMapStyle}
      >
        {routeCoords.length > 0 && (
          <>
            {/* outline, gives the Google-style border */}
            <Polyline
              coordinates={routeCoords}
              strokeColor="#FFFFFF"
              strokeWidth={2}
              lineCap="round"
              lineJoin="round"
            />
            <Polyline
              coordinates={routeCoords}
              strokeColor="#4285F4"
              strokeWidth={2}
              lineCap="round"
              lineJoin="round"
            />
          </>
        )}

        <DeliveryMarker coordinate={deliveryLocation} etaLabel={`${12} min`} />

        {deliveryPersonLocation && (hasAccepted || hasPicked) ? (
          <RiderMarker coordinate={deliveryPersonLocation} />
        ) : (
          <PickupMarker coordinate={pickupLocation} />
        )}
      </MapView>
    </View>
  );
};

export default LiveMap;

const styles = StyleSheet.create({});
