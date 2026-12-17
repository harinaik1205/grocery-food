import { StyleSheet, View } from 'react-native';
import React from 'react';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FONTS } from '../../../../../shared/utils/constants';
import { GROCERY_COLOR_THEM } from '../../../../../shared/utils/theme';
import HeroButton from './HeroButton';
import SuccessBadge from './SuccessBadge';

type HeroSectionProps = {
  orderId?: string;
  paymentMethod: string;
  onClosePress: () => void;
  onHelpPress: () => void;
};

const HeroSection = ({
  orderId,
  paymentMethod,
  onClosePress,
  onHelpPress,
}: HeroSectionProps) => {
  const { top } = useSafeAreaInsets();
  const subtitle = [orderId && `Order #${orderId}`, `Paid via ${paymentMethod}`]
    .filter(Boolean)
    .join(' · ');

  return (
    <View style={[styles.hero, { paddingTop: top }]}>
      <View style={[styles.decorCircle, styles.decorCircleTopLeft]} />
      <View style={[styles.decorCircle, styles.decorCircleRight]} />

      <View style={styles.actions}>
        <HeroButton
          icon="x"
          accessibilityLabel="Close"
          onPress={onClosePress}
        />
        <HeroButton icon="circle-help" label="Help" onPress={onHelpPress} />
      </View>

      <View style={styles.confirmation}>
        <SuccessBadge />
        <Animated.Text entering={FadeInDown.delay(300)} style={styles.title}>
          Order placed!
        </Animated.Text>
        <Animated.Text entering={FadeInDown.delay(420)} style={styles.subtitle}>
          {subtitle}
        </Animated.Text>
      </View>
    </View>
  );
};

export default HeroSection;

const styles = StyleSheet.create({
  hero: {
    overflow: 'hidden',
    paddingBottom: 34,
    backgroundColor: GROCERY_COLOR_THEM.brand,
  },
  decorCircle: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: GROCERY_COLOR_THEM.overlay,
  },
  decorCircleTopLeft: {
    top: -90,
    left: -70,
    width: 220,
    height: 220,
  },
  decorCircleRight: {
    top: 70,
    right: -90,
    width: 190,
    height: 190,
  },
  actions: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  confirmation: {
    alignItems: 'center',
    gap: 6,
    paddingTop: 4,
  },
  title: {
    fontFamily: FONTS.extraBold,
    fontSize: 24,
    lineHeight: 30,
    color: GROCERY_COLOR_THEM.white,
  },
  subtitle: {
    fontFamily: FONTS.medium,
    fontSize: 12,
    lineHeight: 16,
    color: GROCERY_COLOR_THEM.white,
  },
});
