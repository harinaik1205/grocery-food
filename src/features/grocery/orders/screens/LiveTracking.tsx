import { ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MapView, { Camera, LatLng, Marker, Polyline } from 'react-native-maps';

import { orderDetails } from '../../../../shared/data/dummyData';
import { replace } from '../../../../shared/utils/navigation';
import { GROCERY_ROUTES } from '../../../../app/navigation/grocery/routes';

import {
  DeliveryDetails,
  DeliveryMarker,
  HeroButton,
  PickupMarker,
} from '../components';
import {
  getDirections,
  customMapStyle,
} from '../../../../shared/utils/mapHelpers';
import LiveHeader from '../components/live-tracking/LiveHeader';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import { screenHeight } from '../../../../shared/utils/scaling';
import Lucide from '@react-native-vector-icons/lucide';
import { FONTS } from '../../../../shared/utils/constants';
import OrderSummary from '../components/live-tracking/OrderSummary';

const LiveTracking = () => {
  const insets = useSafeAreaInsets();
  const mapRef = useRef<MapView>(null);
  const [routeCoords, setRouteCoords] = useState<LatLng[]>([]);

  const { pickupLocation, deliveryLocation } = orderDetails;

  const onClosePress = () => {
    replace(GROCERY_ROUTES.GROCERY_TABS);
  };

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

    getDirections(pickupLocation, deliveryLocation, controller.signal)
      .then(route => setRouteCoords(route.coordinates))
      .catch(error => {
        if (error.name === 'AbortError') return;
        console.warn('Directions failed, falling back to straight line', error);
        setRouteCoords([pickupLocation, deliveryLocation]);
      });

    return () => controller.abort();
  }, [pickupLocation, deliveryLocation]);

  // Zoom the map so the whole route is visible
  useEffect(() => {
    if (routeCoords.length > 1) {
      mapRef.current?.fitToCoordinates(routeCoords, {
        edgePadding: { top: 80, right: 60, bottom: 60, left: 60 },
        animated: true,
      });
    }
  }, [routeCoords]);

  let msg = 'Packing your order';
  let time = 'Arriving in 10 minutes';

  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <LiveHeader title={msg} secondTitle={time} />
      <ScrollView>
        <View style={{ width: '100%', height: screenHeight * 0.35 }}>
          <MapView
            ref={mapRef}
            style={StyleSheet.absoluteFill}
            provider="google"
            userInterfaceStyle="dark"
            camera={initialCamera}
            customMapStyle={customMapStyle}
          >
            {routeCoords.length > 0 && (
              <>
                {/* outline, gives the Google-style border */}
                <Polyline
                  coordinates={routeCoords}
                  strokeColor="#FFFFFF"
                  strokeWidth={8}
                  lineCap="round"
                  lineJoin="round"
                />
                <Polyline
                  coordinates={routeCoords}
                  strokeColor="#4285F4"
                  strokeWidth={5}
                  lineCap="round"
                  lineJoin="round"
                />
              </>
            )}
            <PickupMarker coordinate={pickupLocation} />
            <DeliveryMarker
              coordinate={deliveryLocation}
              etaLabel={`${12} min`}
            />
          </MapView>
        </View>
        <View
          style={{
            flex: 1,
            backgroundColor: 'white',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
          }}
        >
          <View style={styles.flexRow}>
            <View style={styles.iconContainer}>
              <Lucide
                name={'shopping-bag'}
                color={GROCERY_COLOR_THEM.muted}
                size={20}
              />
            </View>
            <View>
              <Text style={styles.deliveryPartnerName}>
                {orderDetails?.deliveryPartner?.name ||
                  'We will soon assign delivery partner'}
              </Text>
              {orderDetails?.deliveryPartner && (
                <Text style={styles.deliveryPartnerName}>
                  {orderDetails?.deliveryPartner?.phone ||
                    'We will soon assign delivery partner'}
                </Text>
              )}
              <Text>
                {orderDetails?.deliveryPartner
                  ? 'For Delivery instructions you can contact here'
                  : msg}
              </Text>
            </View>
          </View>
        </View>
        <DeliveryDetails details={orderDetails?.customer} />
        <OrderSummary order={orderDetails} />
      </ScrollView>
    </View>
  );
};

export default LiveTracking;

const styles = StyleSheet.create({
  actions: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    position: 'absolute',
    top: 10,
    left: 10,
    zIndex: 10,
  },
  scrollContent: {
    paddingBottom: 150,
    // backgroundColor: Colors.backgroundSecondary,
    padding: 15,
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    width: '100%',
    borderRadius: 15,
    marginTop: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
    padding: 10,
    borderBottomWidth: 0.7,
    borderColor: GROCERY_COLOR_THEM.border,
  },
  iconContainer: {
    backgroundColor: GROCERY_COLOR_THEM.backgroundSecondary,
    borderRadius: 20,
    width: 40,
    height: 40,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deliveryPartnerName: {
    fontSize: 12,
    fontFamily: FONTS.semiBold,
  },
  deliveryPartnerPhone: {
    fontSize: 12,
    fontFamily: FONTS.medium,
  },
  deliveryInstructions: {
    fontSize: 8,
    fontFamily: FONTS.medium,
  },
});
