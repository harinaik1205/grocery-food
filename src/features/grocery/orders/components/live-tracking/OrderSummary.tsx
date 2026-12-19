import { Image, StyleSheet, Text, View } from 'react-native';
import React, { FC } from 'react';

import { GROCERY_COLOR_THEM } from '../../../../../shared/utils/theme';
import { FONTS, FONTS as Fonts } from '../../../../../shared/utils/constants';
import Icon from '@react-native-vector-icons/lucide';
import BillDetails from './BillDetails';

interface Props {
  order: any;
}

const OrderSummary: FC<Props> = ({ order }) => {
  const totalPrice =
    order?.items?.reduce(
      (total: number, cartItem: any) =>
        total + cartItem?.item?.price * cartItem?.count,
      0,
    ) || 0;

  return (
    <View style={styles.container}>
      <View style={styles.flexRow}>
        <View style={styles.iconContainer}>
          <Icon
            name="shopping-bag"
            color={GROCERY_COLOR_THEM.muted}
            size={20}
          />
        </View>
        <View>
          <Text style={{ fontFamily: Fonts.semiBold, fontSize: 12 }}>
            Order Summmary
          </Text>
          <Text style={{ fontFamily: FONTS.semiBold, fontSize: 9 }}>
            Order ID - #{order?.orderId}
          </Text>
        </View>
      </View>

      {order?.items?.map((item: any, index: number) => {
        return (
          <View key={index} style={styles.flexRow}>
            <View style={styles.imgContainer}>
              <Image
                source={{
                  uri: item?.item?.image,
                }}
                style={styles.img}
              />
            </View>

            <View style={{ width: '55%' }}>
              <Text style={{ fontSize: 13, fontFamily: Fonts.medium }}>
                {item?.item?.name}
              </Text>
              <Text style={{ fontSize: 10 }}>{item?.item?.quantity}</Text>
            </View>

            <View style={{ width: '20%', alignItems: 'flex-end' }}>
              <Text
                style={{
                  alignSelf: 'flex-end',
                  marginTop: 4,
                  fontFamily: Fonts.medium,
                }}
              >
                ₹{item?.count * item?.item?.price}
              </Text>
              <Text
                style={{
                  alignSelf: 'flex-end',
                  marginTop: 4,
                  fontFamily: Fonts.medium,
                  fontSize: 12,
                }}
              >
                {item?.count}x
              </Text>
            </View>
          </View>
        );
      })}

      <BillDetails totalPrice={totalPrice} />
    </View>
  );
};

export default OrderSummary;

const styles = StyleSheet.create({
  img: {
    width: 40,
    height: 40,
  },
  imgContainer: {
    backgroundColor: GROCERY_COLOR_THEM.backgroundSecondary,
    padding: 10,
    borderRadius: 15,
    width: '17%',
  },
  container: {
    width: '100%',
    borderRadius: 15,
    marginVertical: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  iconContainer: {
    backgroundColor: GROCERY_COLOR_THEM.backgroundSecondary,
    borderRadius: 100,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderBottomWidth: 0.7,
    borderColor: GROCERY_COLOR_THEM.border,
  },
});
