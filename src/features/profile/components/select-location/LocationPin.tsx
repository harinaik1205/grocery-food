import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import Lucide from '@react-native-vector-icons/lucide';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';

const PIN_SIZE = 44;
const PIN_LIFT = 4;

type LocationPinProps = {
  isLifted: boolean;
};

/**
 * Fixed at the exact centre of the map. The tip of the pin sits on the map
 * centre, which is the coordinate we reverse-geocode. It lifts while the map
 * is moving and drops when it settles.
 */
export const LocationPin = ({ isLifted }: LocationPinProps) => {
  const lift = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(lift, {
      toValue: isLifted ? -PIN_LIFT : 0,
      friction: 6,
      tension: 120,
      useNativeDriver: true,
    }).start();
  }, [isLifted, lift]);

  return (
    <View
      style={styles.pinOverlay}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View style={styles.pinShadow} />
      <Animated.View
        style={[styles.pin, { transform: [{ translateY: lift }] }]}
      >
        <Lucide
          name="map-pin"
          size={PIN_SIZE}
          color={GROCERY_COLOR_THEM.brand}
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  pinOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
  },
  pin: {
    position: 'absolute',
    top: '50%',
    marginTop: -PIN_SIZE,
    width: PIN_SIZE,
    height: PIN_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinShadow: {
    position: 'absolute',
    top: '50%',
    marginTop: -2,
    width: 14,
    height: 5,
    borderRadius: 3,
    backgroundColor: GROCERY_COLOR_THEM.ink,
    opacity: 0.25,
  },
});
