import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { FONTS } from '../../../../../shared/utils/constants';
import { GROCERY_COLOR_THEM } from '../../../../../shared/utils/theme';
import { OrderItem } from '../../../../../shared/types';
import { formatPrice } from '../../../../../shared/utils/helpers';

const OrderItemRow = ({ orderItem }: { orderItem: OrderItem }) => {
  const { item, count } = orderItem;
  const originalPrice = item.discountPrice ?? 0;

  return (
    <View style={styles.row}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.meta}>
          {item.quantity} × {count}
        </Text>
      </View>

      <View style={styles.prices}>
        <Text style={styles.price}>{formatPrice(item.price * count)}</Text>
        {originalPrice > item.price && (
          <Text style={styles.originalPrice}>
            {formatPrice(originalPrice * count)}
          </Text>
        )}
      </View>
    </View>
  );
};

export default OrderItemRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  image: {
    width: 48,
    height: 48,
    borderRadius: 8,
  },
  info: {
    flex: 1,
  },
  name: {
    fontFamily: FONTS.semiBold,
    fontSize: 13,
    lineHeight: 18,
    color: GROCERY_COLOR_THEM.ink,
  },
  meta: {
    fontFamily: FONTS.medium,
    fontSize: 12,
    lineHeight: 16,
    color: GROCERY_COLOR_THEM.muted,
  },
  prices: {
    alignItems: 'flex-end',
  },
  price: {
    fontFamily: FONTS.bold,
    fontSize: 13,
    lineHeight: 18,
    color: GROCERY_COLOR_THEM.ink,
  },
  originalPrice: {
    fontFamily: FONTS.medium,
    fontSize: 12,
    lineHeight: 16,
    color: GROCERY_COLOR_THEM.muted,
    textDecorationLine: 'line-through',
  },
});
