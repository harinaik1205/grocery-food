import { StyleSheet, View } from 'react-native';
import React from 'react';
import Animated, { ZoomIn } from 'react-native-reanimated';
import Lucide from '@react-native-vector-icons/lucide';
import { GROCERY_COLOR_THEM } from '../../../../../shared/utils/theme';
import Confetti from './Confetti';

const popIn = (delayMs: number) =>
  ZoomIn.delay(delayMs).springify().mass(1).damping(12).stiffness(140);

/** The check mark, its halo and the confetti that bursts out from behind it. */
const SuccessBadge = () => (
  <View style={styles.container}>
    <Confetti />
    <Animated.View entering={popIn(0)} style={styles.ring}>
      <View style={styles.badge}>
        <Animated.View entering={popIn(250)}>
          <Lucide name="check" size={28} color={GROCERY_COLOR_THEM.leaf} />
        </Animated.View>
      </View>
    </Animated.View>
  </View>
);

export default SuccessBadge;

const styles = StyleSheet.create({
  container: {
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GROCERY_COLOR_THEM.whiteAlpha20,
  },
  badge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GROCERY_COLOR_THEM.white,
  },
});
