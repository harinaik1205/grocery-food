import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { FC } from 'react';
import Icon from '@react-native-vector-icons/lucide';
import { FONTS } from '../../../../shared/utils/constants';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';

interface ArrowButtonProps {
  loading: boolean;
  price: number;
  title: string;
  onPress: () => void;
}

const ArrowButton: FC<ArrowButtonProps> = ({
  loading,
  onPress,
  price,
  title,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={loading}
      onPress={onPress}
      style={[
        styles.btn,
        { justifyContent: price !== 0 ? 'space-between' : 'center' },
      ]}
    >
      {price != 0 && price && (
        <View>
          <Text style={{ color: 'white', fontFamily: FONTS.medium }}>
            ₹{price + 34}.0
          </Text>

          <Text style={{ color: 'white', fontFamily: FONTS.medium }}>
            TOTAL
          </Text>
        </View>
      )}

      <View style={styles.flexRow}>
        <Text style={{ color: '#fff', fontFamily: FONTS.medium, fontSize: 16 }}>
          {title}
        </Text>

        {loading ? (
          <ActivityIndicator
            color={'white'}
            style={{ marginHorizontal: 5 }}
            size={'small'}
          />
        ) : (
          <Icon name="chevron-right" color={'#FFF'} size={25} />
        )}
      </View>
    </TouchableOpacity>
  );
};

export default ArrowButton;

const styles = StyleSheet.create({
  btn: {
    backgroundColor: GROCERY_COLOR_THEM.leaf,
    padding: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    borderRadius: 12,
    marginVertical: 10,
    marginHorizontal: 15,
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    // alignItems: 'center',
  },
});
