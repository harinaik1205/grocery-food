import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import Feather from '@react-native-vector-icons/feather';
import { ProductType } from '../../../../shared/types';
import { navigate } from '../../../../shared/utils/navigation';
import { GROCERY_ROUTES } from '../../../../app/navigation/grocery/routes';

export type CartPillItem = {
  id: string;
  /** Product image: require('./x.png') or { uri: 'https://…' } */
  image?: ImageSourcePropType;
  /** Optional override for this thumbnail's background colour. */
  thumbBackgroundColor?: string;
};

export type CartPillProps = {
  /** Cart items in the order they were added (oldest → newest). */
  items: ProductType[];
  /**
   * Number shown in "N items". Defaults to items.length.
   * Pass the total quantity if the label should count units instead of lines.
   */
  itemCount?: number;
  /** Cart total in rupees. */
  totalPrice: number;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

// ---- Design tokens (Figma "Cart pill", node 24:113) ------------------------
const MAX_THUMBNAILS = 3;
const THUMB_SIZE = 40;
const THUMB_STEP = 18; // left offset between thumbs → 22px overlap
const THUMB_IMAGE_SIZE = 20;

const COLORS = {
  pill: '#15803D',
  white: '#FFFFFF',
  shadow: '#330D05',
  // Figma only defines these two thumbnail backgrounds; they alternate.
  thumbBackgrounds: ['#FFF1CC', '#FFE4DC'],
};

// Plus Jakarta Sans – match the PostScript names of the fonts linked in your app.
const FONTS = {
  extraBold: 'PlusJakartaSans-ExtraBold',
  semiBold: 'PlusJakartaSans-SemiBold',
};

const formatRupees = (value: number) =>
  `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

function CartPill({
  items,
  itemCount,
  totalPrice,
  onPress,
  style,
}: CartPillProps) {
  // Only the 3 most recently added items get a thumbnail.
  const visibleItems = items.slice(-MAX_THUMBNAILS);
  console.log(visibleItems, items);
  const firstVisibleIndex = items.length - visibleItems.length;

  const count = itemCount ?? items.length;
  const subtitle = `${count} ${count === 1 ? 'item' : 'items'} · ${formatRupees(
    totalPrice,
  )}`;
  const thumbnailsWidth =
    THUMB_SIZE + THUMB_STEP * Math.max(visibleItems.length - 1, 0);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`View cart, ${subtitle}`}
      onPress={() => {
        navigate(GROCERY_ROUTES.CART_SCREEN);
      }}
      style={({ pressed }) => [
        styles.pill,
        pressed && styles.pillPressed,
        style,
      ]}
    >
      <View style={[styles.thumbnails, { width: thumbnailsWidth }]}>
        {visibleItems.map((item, i) => {
          // Colour is keyed to the item's position in the whole cart so it
          // doesn't flicker when the 3-item window slides.
          const fallbackBg =
            COLORS.thumbBackgrounds[
              (firstVisibleIndex + i) % COLORS.thumbBackgrounds.length
            ];

          return (
            <View
              key={item?._id}
              style={[
                styles.thumb,
                {
                  left: i * THUMB_STEP,
                  backgroundColor: fallbackBg,
                },
              ]}
            >
              {item.image ? (
                <Image
                  source={{
                    uri: item?.image,
                  }}
                  style={styles.thumbImage}
                  resizeMode="contain"
                />
              ) : (
                <Feather
                  name="shopping-bag"
                  size={THUMB_IMAGE_SIZE}
                  color={COLORS.pill}
                />
              )}
            </View>
          );
        })}
      </View>

      <View style={styles.textBlock}>
        <Text style={styles.title}>View cart</Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>

      <View style={styles.spacer} />

      <View style={styles.go}>
        <Feather name="chevron-right" size={20} color={COLORS.pill} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    width: 300,
    height: 60,
    borderRadius: 30,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.pill,
    // drop-shadow 0 8 10 rgba(51,13,5,0.25)
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 8,
  },
  pillPressed: {
    transform: [{ scale: 0.98 }],
  },
  thumbnails: {
    height: THUMB_SIZE,
  },
  thumb: {
    position: 'absolute',
    top: 0,
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    borderWidth: 2,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  thumbImage: {
    width: THUMB_IMAGE_SIZE,
    height: THUMB_IMAGE_SIZE,
  },
  textBlock: {
    flexShrink: 1,
  },
  title: {
    fontFamily: FONTS.extraBold,
    fontSize: 15,
    color: COLORS.white,
  },
  subtitle: {
    fontFamily: FONTS.semiBold,
    fontSize: 12,
    color: COLORS.white,
  },
  spacer: {
    flex: 1,
  },
  go: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});

export default React.memo(CartPill);
