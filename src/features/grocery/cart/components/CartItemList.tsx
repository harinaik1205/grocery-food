import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useAppSelector } from '../../../../store/hooks';
import { FONTS } from '../../../../shared/utils/constants';
import CartItem from './CartItem';

const CartItemList = () => {
  const cartItems = useAppSelector(state => state.groceryCart.items);
  const totalItems = cartItems?.reduce((acc, item) => acc + item.count, 0);

  return (
    <View style={styles.container}>
      <View style={styles.flexRow}>
        <View style={styles.imgContainer}>
          <Image
            source={require('../../../../assets/icons/clock.png')}
            style={styles.img}
          />
        </View>
        <View>
          <Text>Delivery in 12 minutes</Text>
          <Text style={{ opacity: 0.5, fontFamily: FONTS.semiBold }}>
            Shipment of {totalItems || 0} item{totalItems > 1 ? 's' : ''}
          </Text>
        </View>
      </View>

      {cartItems?.map(item => {
        return <CartItem key={item._id} item={item} />;
      })}
    </View>
  );
};

export default CartItemList;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 15,
  },
  flexRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  imgContainer: {
    backgroundColor: '#f5f6fb',
    padding: 10,
    borderRadius: 15,
  },
  img: {
    width: 30,
    height: 30,
  },
});
