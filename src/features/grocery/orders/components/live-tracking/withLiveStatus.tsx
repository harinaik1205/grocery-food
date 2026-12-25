import React, { FC } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../../../../store/hooks';
import { COLORS, FONTS } from '../../../../../shared/utils/constants';
import Lucide from '@react-native-vector-icons/lucide';
import { GROCERY_COLOR_THEM } from '../../../../../shared/utils/theme';
import { navigate } from '../../../../../shared/utils/navigation';
import { GROCERY_ROUTES } from '../../../../../app/navigation/grocery/routes';

export const withLiveStatus = <P extends object>(
  WrapperComponent: React.ComponentType,
) => {
  const WithLiveStatusComponent: FC<P> = props => {
    const { currentOrder } = useAppSelector(state => state.order);
    const dispatch = useAppDispatch();

    let msg = 'Packing your order';
    let time = '10';

    if (currentOrder?.status === 'confirmed') {
      msg = 'Arriving soon';
      time = '8';
    } else if (currentOrder?.status === 'arriving') {
      msg = 'Order Picked Up';
      time = '6';
    } else if (currentOrder?.status === 'delivered') {
      msg = 'Order Delivered';
      time = 'Fastest Delivery';
    }

    const handleNavigate = () => {
      navigate(GROCERY_ROUTES.LIVE_TRACKING);
    };

    return (
      <View style={{ flex: 1 }}>
        <WrapperComponent {...props} />
        {currentOrder && (
          <View style={styles.container}>
            <Pressable
              onPress={handleNavigate}
              style={[styles.content, styles.flexRowBetween]}
            >
              <View style={styles.flexRow}>
                <View style={styles.timeContainer}>
                  <Text style={styles.timeText}>{time}</Text>
                  <Text style={styles.minsText}>MINS</Text>
                </View>
                <Text style={styles.msgText}>{msg}</Text>
              </View>
              <View
                style={{
                  width: 30,
                  height: 30,
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: 'rgba(255, 255, 255, 0.18)',
                  borderRadius: 15,
                  marginRight: 10,
                }}
              >
                <Lucide
                  name="chevron-right"
                  size={18}
                  color={GROCERY_COLOR_THEM.white}
                />
              </View>
            </Pressable>
          </View>
        )}
      </View>
    );
  };

  return WithLiveStatusComponent;
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 100,
    alignItems: 'center',
    zIndex: 100,
  },
  content: {
    width: '95%',
    borderRadius: 100,
    padding: 5,
    backgroundColor: GROCERY_COLOR_THEM.brand,
  },
  flexRowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  timeContainer: {
    width: 50,
    height: 50,
    backgroundColor: '#15803D',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
  },
  timeText: {
    fontSize: 10,
    fontFamily: FONTS.semiBold,
    color: '#fff',
  },
  minsText: {
    fontSize: 10,
    fontFamily: FONTS.semiBold,
    color: '#fff',
  },
  msgText: {
    fontSize: 12,
    fontFamily: FONTS.bold,
    color: GROCERY_COLOR_THEM.white,
  },
});
