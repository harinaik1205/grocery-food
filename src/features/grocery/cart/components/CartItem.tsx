import { Image, StyleSheet, Text, View } from 'react-native';
import React, { FC } from 'react';
import UniversalAdd from '../../explore/components/UniversalAdd';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';

interface Props {
  item: any;
}

const CartItem: FC<Props> = ({ item }) => {
  return (
    <View style={styles.flexRow}>
      <View style={styles.imgContainer}>
        <Image
          source={{
            uri: item?.image,
          }}
          style={styles.img}
        />
      </View>

      <View style={{ width: '55%' }}>
        <Text numberOfLines={2}>{item?.name}</Text>
        <Text>{item?.quantity}</Text>
      </View>

      <View style={{ width: '20%', alignItems: 'flex-end' }}>
        <UniversalAdd item={item} />
        <Text>₹{item?.count * item?.price}</Text>
      </View>
    </View>
  );
};

export default CartItem;

const styles = StyleSheet.create({
  img: {
    width: 40,
    height: 40,
  },
  imgContainer: {
    backgroundColor: '#f5f6fb',
    padding: 10,
    borderRadius: 15,
    width: '17%',
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderTopWidth: 0.6,
    borderTopColor: GROCERY_COLOR_THEM.border,
  },
});
