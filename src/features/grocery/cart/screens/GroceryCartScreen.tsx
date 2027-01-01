import {
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  // Share,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useMemo, useState } from 'react';

import Feather from '@react-native-vector-icons/feather';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../../../../store/hooks';
import { FONTS } from '../../../../shared/utils/constants';
import CartItemList from '../components/CartItemList';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import BillDetails from '../components/BillDetails';
import ArrowButton from '../components/ArrowButton';
import { hocStyles } from '../../../../shared/utils/styles';
import { goBack, navigate } from '../../../../shared/utils/navigation';
import { imageUrlToBase64 } from '../../../../shared/utils/helpers';
import Share from 'react-native-share';
import { createOrder } from '../services/orderServices';
import { BRANCH_ID } from '../../../../services/config';
import { GROCERY_ROUTES } from '../../../../app/navigation/grocery/routes';
import { clearCart } from '../../../../store/slices/groceryCartSlice';
import { setCurrentOrder } from '../../orders/store/orderSlice';

const ProductOrder = () => {
  const cart = useAppSelector(state => state.groceryCart.items);
  const dispatch = useAppDispatch();
  const defaultAddress = useAppSelector(state => state.address.defaultAddress);

  const insets = useSafeAreaInsets();

  const [loading, setLoading] = useState<boolean>(false);

  const totalPrice = useMemo(() => {
    return cart?.reduce((acc, cur) => acc + (cur.count ?? 0) * cur.price, 0);
  }, [cart]);

  const handlePlaceOrder = async () => {
    try {
      const formattedData = cart.map(item => ({
        id: item._id,
        item: item._id,
        count: item.count,
      }));
      if (formattedData.length === 0) {
        Alert.alert('Add any items to place order');
      }

      const data = await createOrder({
        items: formattedData,
        totalPrice,
        branch: BRANCH_ID,
      });

      if (!data) {
        Alert.alert('Failed to place order');
      }

      console.log('create order response', data);

      dispatch(clearCart());
      dispatch(setCurrentOrder(data));
      navigate(GROCERY_ROUTES.ORDER_SUCCESS, {
        order: data,
      });
    } catch (error: any) {
      Alert.alert(error);
    }
  };

  const onShare = async () => {
    try {
      const base64Image = await imageUrlToBase64(cart[0]?.image!);
      await Share.open({
        title: 'Cart',
        message: `Hi, check out my cart with ${cart.length} items and total price of ₹${totalPrice}. Please review and make the payment to place the order.\nhttps://grocery-delivery-app-deeplinking.vercel.app/share=cart/${cart[0]?._id}\n`,
        url: base64Image,
        useInternalStorage: true,
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {/* <CustomHeader title="Checkout" /> */}
      {/* header */}
      <View
        style={[
          styles.flexRowBetween,
          styles.headerContainer,
          { paddingTop: insets.top, borderRadius: 0 },
        ]}
      >
        <View style={styles.flexRow}>
          <Pressable onPress={goBack} style={styles.iconContainer}>
            <Feather name="chevron-left" size={20} />
          </Pressable>
          <Text style={{ fontFamily: FONTS.semiBold }}>Checkout</Text>
        </View>
        <View style={styles.flexRow}>
          <View style={styles.iconContainer}>
            <Feather name="search" size={20} />
          </View>
          <TouchableOpacity onPress={onShare} style={styles.iconContainer}>
            <Feather name="share" size={20} />
          </TouchableOpacity>
        </View>
      </View>
      {/* <Text>{JSON.stringify(cart[0].item?.image)}</Text> */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <CartItemList />

        <View style={styles.flexRowBetween}>
          <View style={styles.flexRow}>
            <Image
              source={require('../../../../assets/icons/coupon.png')}
              style={{ width: 25, height: 25 }}
            />
            <Text style={{ fontFamily: FONTS.semiBold }}>Use Coupons</Text>
          </View>
          <Feather
            name="chevron-right"
            size={16}
            color={GROCERY_COLOR_THEM.ink}
          />
        </View>

        <BillDetails totalPrice={totalPrice} />
        <View style={styles.flexRowBetween}>
          <View>
            <Text style={{ fontFamily: FONTS.semiBold }}>
              Cancellation Policy
            </Text>
            <Text style={styles.cancelText}>
              Orders cannot be cancelled once packed for delivery, in case of
              unexpected delays, refund will be provided, if applicable
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={hocStyles.cartContainer}>
        <View style={styles.absoulteContainer}>
          <View style={styles.addressContainer}>
            <View style={styles.flexRow}>
              <Image
                source={require('../../../../assets/icons/home.png')}
                style={{
                  width: 20,
                  height: 30,
                }}
              />
              <View style={{ width: '75%' }}>
                <Text style={{ fontFamily: FONTS.semiBold }}>
                  Delivering to Home
                </Text>
                <Text numberOfLines={2} style={{ opacity: 0.6 }}>
                  {defaultAddress?.address}
                </Text>
              </View>
            </View>
            <TouchableOpacity>
              <Text
                style={{
                  color: GROCERY_COLOR_THEM.leaf,
                  fontFamily: FONTS.semiBold,
                }}
              >
                Change
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.paymentGateway}>
            <View style={{ width: '30%' }}>
              <Text style={{ fontFamily: FONTS.regular }}>💸 PAY USING</Text>
              <Text style={{ marginTop: 2, fontFamily: FONTS.regular }}>
                Cash on Delivery
              </Text>
            </View>

            <View style={{ width: '70%' }}>
              <ArrowButton
                loading={loading}
                price={totalPrice}
                title="Place Order"
                onPress={handlePlaceOrder}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ProductOrder;

const styles = StyleSheet.create({
  iconContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    borderColor: GROCERY_COLOR_THEM.border,
    backgroundColor: '#fff',
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    shadowColor: GROCERY_COLOR_THEM.ink,
    elevation: 2,
  },
  headerContainer: {
    padding: 10,
    backgroundColor: '#fff',
    shadowColor: GROCERY_COLOR_THEM.ink,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    elevation: 2,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    backgroundColor: '#f5f6fb',
    padding: 10,
    paddingBottom: 250,
  },
  flexRowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 15,
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cancelText: {
    marginTop: 4,
    opacity: 0.6,
  },
  paymentGateway: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 14,
    paddingTop: 10,
  },
  addressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingBottom: 10,
    borderBottomWidth: 0.7,
    borderColor: GROCERY_COLOR_THEM.border,
  },
  absoulteContainer: {
    marginVertical: 15,
    marginBottom: Platform.OS === 'ios' ? 30 : 10,
  },
});
