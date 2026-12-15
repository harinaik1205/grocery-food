import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Pressable,
  ScrollView,
  StatusBar,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Lucide from '@react-native-vector-icons/lucide';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import { FONTS } from '../../../../shared/utils/constants';

/* -------------------------------------------------------------------------- */
/*                                Static data                                 */
/* -------------------------------------------------------------------------- */

// Alpha tints derived from the theme tokens (8-digit hex: #RRGGBBAA).
const SOFT_WHITE = `${GROCERY_COLOR_THEM.white}33`; // 20%
const SOFT_LEAF = `${GROCERY_COLOR_THEM.leaf}1F`; // 12%

const ORDER = {
  id: 'GR48213',
  paymentMethod: 'UPI',
  address: {
    label: 'Home',
    line1: 'Flat 402, Sai Residency, Madhapur',
    line2: 'Hyderabad, Telangana 500081',
  },
  items: [
    {
      id: 'milk',
      emoji: '🥛',
      name: 'Amul Taaza Milk 500 ml',
      qty: 2,
      bg: GROCERY_COLOR_THEM.brandLight,
    },
    {
      id: 'eggs',
      emoji: '🥚',
      name: 'Farm Fresh Eggs 6 pcs',
      qty: 1,
      bg: GROCERY_COLOR_THEM.divider,
    },
    {
      id: 'tomato',
      emoji: '🍅',
      name: 'Tomato Hybrid 500 g',
      qty: 1,
      bg: SOFT_LEAF,
    },
    {
      id: 'bread',
      emoji: '🍞',
      name: 'Brown Bread 400 g',
      qty: 1,
      bg: GROCERY_COLOR_THEM.brandLight,
    },
    {
      id: 'banana',
      emoji: '🍌',
      name: 'Robusta Banana 6 pcs',
      qty: 1,
      bg: GROCERY_COLOR_THEM.divider,
    },
    {
      id: 'coriander',
      emoji: '🌿',
      name: 'Coriander Leaves 100 g',
      qty: 1,
      bg: SOFT_LEAF,
    },
  ],
  bill: {
    itemTotal: 486,
    deliveryFee: 25,
    deliveryWaived: true,
    handlingFee: 5,
    offerSavings: 37,
  },
};

const MAX_VISIBLE_TILES = 4;
const TOTAL_PAID =
  ORDER.bill.itemTotal +
  (ORDER.bill.deliveryWaived ? 0 : ORDER.bill.deliveryFee) +
  ORDER.bill.handlingFee;
const TOTAL_SAVED =
  ORDER.bill.offerSavings +
  (ORDER.bill.deliveryWaived ? ORDER.bill.deliveryFee : 0);

const formatPrice = (amount: number) => `₹${amount}`;

/* -------------------------------------------------------------------------- */
/*                               Animation setup                              */
/* -------------------------------------------------------------------------- */

const RING_SIZE = 72;
const BADGE_SIZE = 56;

// Entrance timeline (ms) so the whole sequence reads top-to-bottom.
const DELAY = {
  badge: 100,
  check: 380,
  title: 480,
  subtitle: 580,
  address: 700,
  summary: 840,
  tiles: 1000,
  total: 1050,
  savings: 1450,
  bar: 900,
};

// null = not known yet. Animations wait for it so reduce-motion users never see motion.
const ReduceMotionContext = createContext<boolean | null>(null);

const useReduceMotion = () => {
  const [reduceMotion, setReduceMotion] = useState<boolean | null>(null);
  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then(value => mounted && setReduceMotion(value))
      .catch(() => mounted && setReduceMotion(false));
    return () => {
      mounted = false;
    };
  }, []);
  return reduceMotion;
};

type EntranceOptions = {
  delay?: number;
  duration?: number;
  spring?: boolean;
};

// Drives a 0 -> 1 value once on mount. Spring overshoots slightly past 1.
const useEntrance = ({
  delay = 0,
  duration = 450,
  spring = false,
}: EntranceOptions = {}) => {
  const reduceMotion = useContext(ReduceMotionContext);
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduceMotion === null) return;
    if (reduceMotion) {
      progress.setValue(1);
      return;
    }
    const animation = spring
      ? Animated.spring(progress, {
          toValue: 1,
          delay,
          friction: 5,
          tension: 90,
          useNativeDriver: true,
        })
      : Animated.timing(progress, {
          toValue: 1,
          delay,
          duration,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        });
    animation.start();
    return () => animation.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion]);

  return progress;
};

type EntranceProps = {
  delay?: number;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
};

const FadeInUp = ({
  delay = 0,
  distance = 16,
  style,
  children,
}: EntranceProps & { distance?: number }) => {
  const progress = useEntrance({ delay });
  return (
    <Animated.View
      style={[
        style,
        {
          opacity: progress,
          transform: [
            {
              translateY: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [distance, 0],
              }),
            },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};

const PopIn = ({
  delay = 0,
  from = 0.4,
  style,
  children,
}: EntranceProps & { from?: number }) => {
  const progress = useEntrance({ delay, spring: true });
  return (
    <Animated.View
      style={[
        style,
        {
          opacity: progress.interpolate({
            inputRange: [0, 0.4],
            outputRange: [0, 1],
            extrapolate: 'clamp',
          }),
          transform: [
            {
              scale: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [from, 1],
              }),
            },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};

// Soft ripple that radiates from the success badge a few times.
const PulseRing = () => {
  const reduceMotion = useContext(ReduceMotionContext);
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduceMotion !== false) return;
    const loop = Animated.loop(
      Animated.timing(pulse, {
        toValue: 1,
        delay: 600,
        duration: 1600,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      { iterations: 3 },
    );
    loop.start();
    return () => loop.stop();
  }, [reduceMotion, pulse]);

  return (
    <Animated.View
      style={[
        styles.pulseRing,
        {
          opacity: pulse.interpolate({
            inputRange: [0, 0.1, 1],
            outputRange: [0, 0.55, 0],
          }),
          transform: [
            {
              scale: pulse.interpolate({
                inputRange: [0, 1],
                outputRange: [1, 1.9],
              }),
            },
          ],
        },
      ]}
    />
  );
};

type ConfettiSpec = {
  angle: number; // degrees, 0 = right, -90 = up
  distance: number;
  w: number;
  h: number;
  round?: boolean;
  color: string;
  rotate: number;
  delay: number;
};

const { white, brandLight, leaf } = GROCERY_COLOR_THEM;
const CONFETTI: ConfettiSpec[] = [
  {
    angle: -170,
    distance: 118,
    w: 8,
    h: 8,
    round: true,
    color: brandLight,
    rotate: 0,
    delay: 380,
  },
  {
    angle: -150,
    distance: 134,
    w: 4,
    h: 12,
    color: white,
    rotate: 220,
    delay: 410,
  },
  {
    angle: -130,
    distance: 112,
    w: 6,
    h: 6,
    round: true,
    color: leaf,
    rotate: 0,
    delay: 390,
  },
  {
    angle: -112,
    distance: 128,
    w: 10,
    h: 4,
    color: brandLight,
    rotate: -180,
    delay: 430,
  },
  {
    angle: -92,
    distance: 96,
    w: 5,
    h: 5,
    round: true,
    color: white,
    rotate: 0,
    delay: 400,
  },
  {
    angle: -70,
    distance: 130,
    w: 4,
    h: 12,
    color: brandLight,
    rotate: 240,
    delay: 420,
  },
  {
    angle: -52,
    distance: 110,
    w: 8,
    h: 8,
    round: true,
    color: white,
    rotate: 0,
    delay: 390,
  },
  {
    angle: -32,
    distance: 132,
    w: 10,
    h: 4,
    color: leaf,
    rotate: 200,
    delay: 440,
  },
  {
    angle: -12,
    distance: 120,
    w: 6,
    h: 6,
    round: true,
    color: brandLight,
    rotate: 0,
    delay: 410,
  },
  {
    angle: 12,
    distance: 126,
    w: 4,
    h: 10,
    color: white,
    rotate: -200,
    delay: 450,
  },
  {
    angle: 168,
    distance: 124,
    w: 4,
    h: 10,
    color: leaf,
    rotate: 210,
    delay: 450,
  },
  {
    angle: -100,
    distance: 150,
    w: 6,
    h: 6,
    round: true,
    color: leaf,
    rotate: 0,
    delay: 460,
  },
  {
    angle: -62,
    distance: 152,
    w: 10,
    h: 4,
    color: white,
    rotate: 160,
    delay: 470,
  },
  {
    angle: -142,
    distance: 154,
    w: 8,
    h: 8,
    round: true,
    color: white,
    rotate: 0,
    delay: 480,
  },
];

const ConfettiPiece = ({ spec }: { spec: ConfettiSpec }) => {
  const progress = useEntrance({ delay: spec.delay, duration: 1100 });
  const radians = (spec.angle * Math.PI) / 180;
  const dx = Math.cos(radians) * spec.distance;
  const dy = Math.sin(radians) * spec.distance;

  return (
    <Animated.View
      style={{
        position: 'absolute',
        left: (RING_SIZE - spec.w) / 2,
        top: (RING_SIZE - spec.h) / 2,
        width: spec.w,
        height: spec.h,
        borderRadius: spec.round ? spec.w / 2 : 1,
        backgroundColor: spec.color,
        opacity: progress.interpolate({
          inputRange: [0, 0.08, 0.7, 1],
          outputRange: [0, 1, 1, 0],
        }),
        transform: [
          {
            translateX: progress.interpolate({
              inputRange: [0, 1],
              outputRange: [0, dx],
            }),
          },
          // burst out, then drift down like it's falling
          {
            translateY: progress.interpolate({
              inputRange: [0, 0.7, 1],
              outputRange: [0, dy, dy + 36],
            }),
          },
          {
            rotate: progress.interpolate({
              inputRange: [0, 1],
              outputRange: ['0deg', `${spec.rotate}deg`],
            }),
          },
          {
            scale: progress.interpolate({
              inputRange: [0, 0.15],
              outputRange: [0, 1],
              extrapolate: 'clamp',
            }),
          },
        ],
      }}
    />
  );
};

type CountUpProps = {
  to: number;
  delay?: number;
  duration?: number;
  style?: StyleProp<TextStyle>;
};

// Counts the amount up from 0. Isolated in its own component so only this Text re-renders.
const CountUp = ({ to, delay = 0, duration = 900, style }: CountUpProps) => {
  const reduceMotion = useContext(ReduceMotionContext);
  const value = useRef(new Animated.Value(0)).current;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (reduceMotion === null) return;
    if (reduceMotion) {
      setDisplay(to);
      return;
    }
    const id = value.addListener(({ value: v }) => setDisplay(Math.round(v)));
    const animation = Animated.timing(value, {
      toValue: to,
      delay,
      duration,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false, // drives text, so it can't run natively
    });
    animation.start();
    return () => {
      animation.stop();
      value.removeListener(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion]);

  return (
    <Text style={style} accessibilityLabel={formatPrice(to)}>
      {formatPrice(display)}
    </Text>
  );
};

type PressableScaleProps = {
  onPress?: () => void;
  label: string;
  containerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
};

const PressableScale = ({
  onPress,
  label,
  containerStyle,
  style,
  children,
}: PressableScaleProps) => {
  const scale = useRef(new Animated.Value(1)).current;
  const springTo = (toValue: number) =>
    Animated.spring(scale, {
      toValue,
      speed: 40,
      bounciness: 6,
      useNativeDriver: true,
    }).start();

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => springTo(0.96)}
      onPressOut={() => springTo(1)}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={containerStyle}
    >
      <Animated.View style={[style, { transform: [{ scale }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
};

/* -------------------------------------------------------------------------- */
/*                                   Screen                                   */
/* -------------------------------------------------------------------------- */

type OrderSuccessScreenProps = {
  onClose?: () => void;
  onHelp?: () => void;
  onTrackOrder?: () => void;
  onBackToHome?: () => void;
};

const OrderSuccessScreen = ({
  onClose,
  onHelp,
  onTrackOrder,
  onBackToHome,
}: OrderSuccessScreenProps) => {
  const insets = useSafeAreaInsets();
  const reduceMotion = useReduceMotion();

  const visibleItems = ORDER.items.slice(0, MAX_VISIBLE_TILES);
  const hiddenCount = ORDER.items.length - visibleItems.length;

  return (
    <ReduceMotionContext.Provider value={reduceMotion}>
      <View style={styles.root}>
        <StatusBar barStyle="light-content" />

        <ScrollView
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* ------------------------------- Hero ------------------------------- */}
          <View style={[styles.hero, { paddingTop: insets.top + 8 }]}>
            <View style={[styles.decorCircle, styles.decorCircleA]} />
            <View style={[styles.decorCircle, styles.decorCircleB]} />

            <View style={styles.topRow}>
              <Pressable
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Close"
                hitSlop={8}
                style={styles.closeButton}
              >
                <Lucide name="x" size={18} color={GROCERY_COLOR_THEM.white} />
              </Pressable>
              <Pressable
                onPress={onHelp}
                accessibilityRole="button"
                accessibilityLabel="Help"
                hitSlop={8}
                style={styles.helpChip}
              >
                <Lucide
                  name="headphones"
                  size={14}
                  color={GROCERY_COLOR_THEM.white}
                />
                <Text style={styles.helpText}>Help</Text>
              </Pressable>
            </View>

            <View style={styles.badgeWrap}>
              <PulseRing />
              <PopIn delay={DELAY.badge} from={0.2} style={styles.badgeRing}>
                <View style={styles.badge}>
                  <PopIn delay={DELAY.check} from={0.2}>
                    <Lucide
                      name="check"
                      size={30}
                      color={GROCERY_COLOR_THEM.leaf}
                    />
                  </PopIn>
                </View>
              </PopIn>
              {CONFETTI.map((spec, index) => (
                <ConfettiPiece key={index} spec={spec} />
              ))}
            </View>

            <FadeInUp delay={DELAY.title}>
              <Text style={styles.title} accessibilityRole="header">
                Order placed!
              </Text>
            </FadeInUp>
            <FadeInUp delay={DELAY.subtitle}>
              <Text style={styles.subtitle}>
                Order #{ORDER.id} · Paid via {ORDER.paymentMethod}
              </Text>
            </FadeInUp>
          </View>

          {/* ------------------------------- Body ------------------------------- */}
          <View style={styles.body}>
            {/* Delivery address */}
            <FadeInUp delay={DELAY.address} distance={24}>
              <View style={[styles.card, styles.addressCard]}>
                <View style={styles.addressIcon}>
                  <Lucide
                    name="map-pin"
                    size={20}
                    color={GROCERY_COLOR_THEM.brand}
                  />
                </View>
                <View style={styles.addressText}>
                  <Text style={styles.addressTitle}>
                    Delivering to {ORDER.address.label}
                  </Text>
                  <Text style={styles.addressLine}>{ORDER.address.line1}</Text>
                  <Text style={styles.addressLine}>{ORDER.address.line2}</Text>
                </View>
              </View>
            </FadeInUp>

            {/* Order summary */}
            <FadeInUp delay={DELAY.summary} distance={24}>
              <View style={[styles.card, styles.summaryCard]}>
                <View style={styles.summarySection}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.sectionTitle}>Order summary</Text>
                    <Text style={styles.itemCount}>
                      {ORDER.items.length} items
                    </Text>
                  </View>

                  <View style={styles.tiles}>
                    {visibleItems.map((item, index) => (
                      <PopIn key={item.id} delay={DELAY.tiles + index * 90}>
                        <View
                          style={[styles.tile, { backgroundColor: item.bg }]}
                          accessible
                          accessibilityLabel={`${item.qty} × ${item.name}`}
                        >
                          <Text style={styles.tileEmoji}>{item.emoji}</Text>
                        </View>
                      </PopIn>
                    ))}
                    {hiddenCount > 0 && (
                      <PopIn delay={DELAY.tiles + visibleItems.length * 90}>
                        <View
                          style={[
                            styles.tile,
                            { backgroundColor: GROCERY_COLOR_THEM.brandLight },
                          ]}
                          accessible
                          accessibilityLabel={`${hiddenCount} more items`}
                        >
                          <Text style={styles.tileMore}>+{hiddenCount}</Text>
                        </View>
                      </PopIn>
                    )}
                  </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.billSection}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.billLabel}>Item total</Text>
                    <Text style={styles.billValue}>
                      {formatPrice(ORDER.bill.itemTotal)}
                    </Text>
                  </View>

                  <View style={styles.rowBetween}>
                    <Text style={styles.billLabel}>Delivery fee</Text>
                    {ORDER.bill.deliveryWaived ? (
                      <Text style={styles.billValue}>
                        <Text style={styles.struck}>
                          {formatPrice(ORDER.bill.deliveryFee)}
                        </Text>
                        <Text style={styles.free}>{'  FREE'}</Text>
                      </Text>
                    ) : (
                      <Text style={styles.billValue}>
                        {formatPrice(ORDER.bill.deliveryFee)}
                      </Text>
                    )}
                  </View>

                  <View style={styles.rowBetween}>
                    <Text style={styles.billLabel}>Handling fee</Text>
                    <Text style={styles.billValue}>
                      {formatPrice(ORDER.bill.handlingFee)}
                    </Text>
                  </View>

                  <View style={[styles.divider, styles.billDivider]} />

                  <View style={styles.rowBetween}>
                    <Text style={styles.totalLabel}>Total paid</Text>
                    <CountUp
                      to={TOTAL_PAID}
                      delay={DELAY.total}
                      style={styles.totalValue}
                    />
                  </View>
                </View>

                {TOTAL_SAVED > 0 && (
                  <FadeInUp delay={DELAY.savings} distance={8}>
                    <View style={styles.savings}>
                      <Lucide
                        name="tag"
                        size={14}
                        color={GROCERY_COLOR_THEM.leaf}
                      />
                      <Text style={styles.savingsText}>
                        You saved {formatPrice(TOTAL_SAVED)} on this order
                      </Text>
                    </View>
                  </FadeInUp>
                )}
              </View>
            </FadeInUp>
          </View>
        </ScrollView>

        {/* --------------------------- Sticky CTA bar --------------------------- */}
        <FadeInUp delay={DELAY.bar} distance={90} style={styles.barWrap}>
          <View
            style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 16) }]}
          >
            <PressableScale
              label="Back to home"
              onPress={onBackToHome}
              style={[styles.button, styles.buttonSecondary]}
            >
              <Text style={[styles.buttonText, styles.buttonTextSecondary]}>
                Back to home
              </Text>
            </PressableScale>
            <PressableScale
              label="Track order"
              onPress={onTrackOrder}
              containerStyle={styles.flex}
              style={[styles.button, styles.buttonPrimary]}
            >
              <Text style={[styles.buttonText, styles.buttonTextPrimary]}>
                Track order
              </Text>
            </PressableScale>
          </View>
        </FadeInUp>
      </View>
    </ReduceMotionContext.Provider>
  );
};

export default OrderSuccessScreen;

/* -------------------------------------------------------------------------- */
/*                                   Styles                                   */
/* -------------------------------------------------------------------------- */

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: GROCERY_COLOR_THEM.white,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },

  // Hero
  hero: {
    backgroundColor: GROCERY_COLOR_THEM.brand,
    paddingHorizontal: 16,
    paddingBottom: 52,
    alignItems: 'center',
    overflow: 'hidden',
  },
  decorCircle: {
    position: 'absolute',
    backgroundColor: GROCERY_COLOR_THEM.overlay,
  },
  decorCircleA: {
    width: 220,
    height: 220,
    borderRadius: 110,
    top: -90,
    left: -70,
  },
  decorCircleB: {
    width: 190,
    height: 190,
    borderRadius: 95,
    bottom: -40,
    right: -80,
  },
  topRow: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: SOFT_WHITE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  helpChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingLeft: 12,
    paddingRight: 14,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: SOFT_WHITE,
  },
  helpText: {
    fontFamily: FONTS.semiBold,
    fontSize: 12,
    lineHeight: 16,
    color: GROCERY_COLOR_THEM.white,
  },
  badgeWrap: {
    width: RING_SIZE,
    height: RING_SIZE,
    marginTop: 20,
    marginBottom: 14,
  },
  pulseRing: {
    ...StyleSheet.absoluteFill,
    borderRadius: RING_SIZE / 2,
    backgroundColor: SOFT_WHITE,
  },
  badgeRing: {
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
    backgroundColor: SOFT_WHITE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: BADGE_SIZE / 2,
    backgroundColor: GROCERY_COLOR_THEM.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: FONTS.extraBold,
    fontSize: 24,
    lineHeight: 30,
    color: GROCERY_COLOR_THEM.white,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 4,
    fontFamily: FONTS.medium,
    fontSize: 12,
    lineHeight: 16,
    color: GROCERY_COLOR_THEM.white,
    textAlign: 'center',
  },

  // Body (first card overlaps the hero)
  body: {
    flexGrow: 1,
    marginTop: -28,
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 12,
    backgroundColor: GROCERY_COLOR_THEM.brandTint,
  },
  card: {
    backgroundColor: GROCERY_COLOR_THEM.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: GROCERY_COLOR_THEM.divider,
  },

  // Address card
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: GROCERY_COLOR_THEM.ink,
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  addressIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: GROCERY_COLOR_THEM.brandLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addressText: {
    flex: 1,
    gap: 2,
  },
  addressTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: 14,
    lineHeight: 20,
    color: GROCERY_COLOR_THEM.ink,
  },
  addressLine: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    lineHeight: 16,
    color: GROCERY_COLOR_THEM.muted,
  },

  // Summary card
  summaryCard: {
    overflow: 'hidden',
  },
  summarySection: {
    padding: 16,
    gap: 12,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    lineHeight: 22,
    color: GROCERY_COLOR_THEM.ink,
  },
  itemCount: {
    fontFamily: FONTS.medium,
    fontSize: 12,
    lineHeight: 16,
    color: GROCERY_COLOR_THEM.muted,
  },
  tiles: {
    flexDirection: 'row',
    gap: 8,
  },
  tile: {
    width: 48,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: GROCERY_COLOR_THEM.divider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileEmoji: {
    fontSize: 24,
    lineHeight: 30,
  },
  tileMore: {
    fontFamily: FONTS.bold,
    fontSize: 15,
    lineHeight: 20,
    color: GROCERY_COLOR_THEM.brand,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: GROCERY_COLOR_THEM.divider,
  },
  billSection: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 8,
  },
  billDivider: {
    marginVertical: 4,
  },
  billLabel: {
    fontFamily: FONTS.regular,
    fontSize: 13,
    lineHeight: 18,
    color: GROCERY_COLOR_THEM.muted,
  },
  billValue: {
    fontFamily: FONTS.medium,
    fontSize: 13,
    lineHeight: 18,
    color: GROCERY_COLOR_THEM.ink,
  },
  struck: {
    fontFamily: FONTS.regular,
    color: GROCERY_COLOR_THEM.muted,
    textDecorationLine: 'line-through',
  },
  free: {
    fontFamily: FONTS.bold,
    color: GROCERY_COLOR_THEM.leaf,
  },
  totalLabel: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    lineHeight: 22,
    color: GROCERY_COLOR_THEM.ink,
  },
  totalValue: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    lineHeight: 22,
    color: GROCERY_COLOR_THEM.ink,
  },
  savings: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: SOFT_LEAF,
  },
  savingsText: {
    fontFamily: FONTS.semiBold,
    fontSize: 12,
    lineHeight: 16,
    color: GROCERY_COLOR_THEM.leaf,
  },

  // Bottom bar
  barWrap: {
    backgroundColor: GROCERY_COLOR_THEM.white,
    shadowColor: GROCERY_COLOR_THEM.ink,
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: -4 },
    elevation: 16,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: GROCERY_COLOR_THEM.white,
  },
  button: {
    height: 48,
    paddingHorizontal: 20,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPrimary: {
    backgroundColor: GROCERY_COLOR_THEM.brand,
  },
  buttonSecondary: {
    backgroundColor: GROCERY_COLOR_THEM.white,
    borderWidth: 1.5,
    borderColor: GROCERY_COLOR_THEM.brand,
  },
  buttonText: {
    fontFamily: FONTS.bold,
    fontSize: 15,
    lineHeight: 20,
  },
  buttonTextPrimary: {
    color: GROCERY_COLOR_THEM.white,
  },
  buttonTextSecondary: {
    color: GROCERY_COLOR_THEM.brand,
  },
});
