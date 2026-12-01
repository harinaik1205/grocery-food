import React, { Children, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CartPill, { CartPillProps } from './CartPill';
import { useAppSelector } from '../../../../store/hooks';
import { GROCERY_ROUTES } from '../../../../app/navigation/grocery/routes';

/**
 * Distance of the pill's bottom edge from the safe-area bottom.
 *
 * TODO: confirm against the pill's position in the Figma frame
 * "Grocery Home — Complete" (node 24:235). This is a placeholder.
 */
export const CART_PILL_BOTTOM_OFFSET = 24;

export type FloatingCartPillProps = {
  /** Hide on screens where the pill shouldn't appear (Login, OTP, Cart…). */
  hidden?: boolean;
  /** Override CART_PILL_BOTTOM_OFFSET, e.g. to sit above a bottom tab bar. */
  bottomOffset?: number;
  activeRoute: string;
};

const CART_PILL_HIDDEN_ROUTES: string[] = [
  GROCERY_ROUTES.CART_SCREEN,
  // GROCERY_ROUTES.PRODUCT_DETAILS_SCREEN,
];

export default function FloatingCartPill({
  hidden = false,
  bottomOffset = 0,
  activeRoute,
}: FloatingCartPillProps) {
  const insets = useSafeAreaInsets();
  const items = useAppSelector(state => state.groceryCart.items);

  const totalPrice = useMemo(() => {
    return items?.reduce((acc, cur) => acc + (cur.count ?? 0) * cur.price, 0);
  }, [items]);

  if (activeRoute === GROCERY_ROUTES.PRODUCT_DETAILS_SCREEN) {
    bottomOffset = 60;
  }
  if (
    hidden ||
    items.length === 0 ||
    CART_PILL_HIDDEN_ROUTES.includes(activeRoute)
  ) {
    return null;
  }

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.container,
        { bottom: CART_PILL_BOTTOM_OFFSET + bottomOffset },
      ]}
    >
      <CartPill
        items={items}
        totalPrice={totalPrice}
        itemCount={items.length}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
});
