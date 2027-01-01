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
  LiveMap,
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
import { useAppDispatch, useAppSelector } from '../../../../store/hooks';
import { appAxios } from '../../../../shared/services/apiInterceptors';
import { getOrderById } from '../../cart/services/orderServices';
import { setCurrentOrder } from '../store/orderSlice';
import { io } from 'socket.io-client';
import { SOCKET_URL } from '../../../../services/config';

const LiveTracking = () => {
  const currentOrder = useAppSelector(state => state.order.currentOrder);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        const data = await getOrderById(currentOrder?._id!);
        if (data?.status === 'delivered') {
          dispatch(setCurrentOrder(null));
        } else {
          dispatch(setCurrentOrder(data));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchOrderDetails();

    if (currentOrder) {
      const socket = io(SOCKET_URL, {
        transports: ['websocket'],
        withCredentials: true,
      });
      // client-side
      socket.on('connect', () => {
        console.log(socket.id); // x8WIv7-mJelg7on_ALbx
      });

      socket.emit('joinRoom', currentOrder?._id);

      socket.on('liveTrackingUpdates', updatedOrder => {
        console.log('RECEIVING LIVE UPDATES');
        fetchOrderDetails();
      });
      socket.on('orderConfirmed', confirmOrder => {
        fetchOrderDetails();
        console.log('ORDER CONFIRMATION LIVE UPDATES');
      });

      return () => {
        socket.disconnect();
      };
    }
  }, []);

  let msg = 'Packing your order';
  let time = 'Arriving in 10 minutes';

  if (currentOrder?.status === 'confirmed') {
    msg = 'Order Confirmed';
    time = 'Arriving in 8 minutes';
  } else if (currentOrder?.status === 'arriving') {
    msg = 'Order Picked Up';
    time = 'Arrving in 6 miutes';
  } else if (currentOrder?.status === 'delivered') {
    msg = 'Order Delivered';
    time = 'Fastest Delivery';
  }

  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <LiveHeader title={msg} secondTitle={time} />
      <ScrollView>
        {currentOrder?.pickupLocation && (
          <LiveMap
            pickupLocation={currentOrder.pickupLocation}
            deliveryLocation={currentOrder?.customer?.liveLocation}
            deliveryPersonLocation={currentOrder?.deliveryPersonLocation}
            hasAccepted={currentOrder?.status === 'confirmed'}
            hasPicked={currentOrder?.status === 'arriving'}
          />
        )}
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
                {currentOrder?.deliveryPartner?.name ||
                  'We will soon assign delivery partner'}
              </Text>
              {currentOrder?.deliveryPartner && (
                <Text style={styles.deliveryPartnerName}>
                  {currentOrder?.deliveryPartner?.phone ||
                    'We will soon assign delivery partner'}
                </Text>
              )}
              <Text>
                {currentOrder?.deliveryPartner
                  ? 'For Delivery instructions you can contact here'
                  : msg}
              </Text>
            </View>
          </View>
        </View>
        <DeliveryDetails details={currentOrder?.customer} />
        <OrderSummary order={currentOrder} />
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
