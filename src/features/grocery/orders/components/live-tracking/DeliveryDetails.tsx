import { StyleSheet, Text, View } from 'react-native';
import React, { FC } from 'react';
import Lucide from '@react-native-vector-icons/lucide';
import { GROCERY_COLOR_THEM } from '../../../../../shared/utils/theme';
import { FONTS } from '../../../../../shared/utils/constants';

interface Props {
  details: any;
}

const DeliveryDetails: FC<Props> = ({ details }) => {
  return (
    <View style={styles.container}>
      <View style={styles.flexRow}>
        <View style={styles.iconContainer}>
          <Lucide name="bike" color={GROCERY_COLOR_THEM.muted} size={20} />
        </View>
        <View>
          <Text style={{ fontSize: 14, fontFamily: FONTS.semiBold }}>
            Your delivery details
          </Text>
          <Text style={{ fontSize: 12, fontFamily: FONTS.regular }}>
            Details of your current order
          </Text>
        </View>
      </View>

      <View style={styles.flexRow2}>
        <View style={styles.iconContainer}>
          <Lucide name="map" color={GROCERY_COLOR_THEM.muted} size={20} />
        </View>
        <View style={{ width: '80%' }}>
          <Text style={{ fontSize: 14, fontFamily: FONTS.medium }}>
            Delivery at Home
          </Text>
          <Text style={{ fontSize: 13, fontFamily: FONTS.regular }}>
            {details?.address}
          </Text>
        </View>
      </View>

      <View style={styles.flexRow2}>
        <View style={styles.iconContainer}>
          <Lucide name="phone" color={GROCERY_COLOR_THEM.muted} size={20} />
        </View>
        <View style={{ width: '80%' }}>
          <Text style={{ fontSize: 14, fontFamily: FONTS.medium }}>
            {details?.name} {details?.phone}
          </Text>

          <Text style={{ fontSize: 14, fontFamily: FONTS.regular }}>
            Receriver's contact no
          </Text>
        </View>
      </View>
    </View>
  );
};

export default DeliveryDetails;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 15,
    marginVertical: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderBottomWidth: 0.7,
    borderColor: GROCERY_COLOR_THEM.border,
  },
  flexRow2: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
  },
  iconContainer: {
    backgroundColor: '#f5f6fb',
    borderRadius: 10,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
