import { StyleSheet, Text, View } from 'react-native';
import React, { FC } from 'react';
import { GROCERY_COLOR_THEM as Colors } from '../../../../../shared/utils/theme';
import { FONTS as Fonts } from '../../../../../shared/utils/constants';
import Icon from '@react-native-vector-icons/lucide';

interface Props {
  totalPrice: number;
}

const BillDetails: FC<Props> = ({ totalPrice }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Bill Details</Text>

      <View style={styles.billContainer}>
        <ReportItem
          iconName="book-text"
          title="Items total"
          price={totalPrice}
        />
        <ReportItem iconName="bike" title="Delivery charges" price={29} />
        <ReportItem
          iconName="shopping-bag"
          title="Handling charges"
          price={2}
        />
        <ReportItem
          iconName="cloud-lightning"
          title="Surge charges"
          price={3}
        />
      </View>

      <View style={[styles.flexRowBetween, { marginBottom: 15 }]}>
        <Text style={styles.text}>Grand Total</Text>
        <Text style={styles.text}>₹{totalPrice + 34}</Text>
      </View>
    </View>
  );
};

const ReportItem: FC<{
  iconName: React.ComponentProps<typeof Icon>['name'];
  underline?: boolean;
  title: string;
  price: number;
}> = ({ iconName, underline, title, price }) => {
  return (
    <View style={[styles.flexRowBetween, { marginBottom: 10 }]}>
      <View style={styles.flexRow}>
        <Icon
          name={iconName}
          style={{ opacity: 0.7 }}
          size={12}
          color={Colors.ink}
        />
        <Text
          style={{
            textDecorationLine: underline ? 'underline' : 'none',
            textDecorationStyle: 'dashed',
          }}
        >
          {title}
        </Text>
      </View>
      <Text>₹{price}</Text>
    </View>
  );
};

export default BillDetails;

const styles = StyleSheet.create({
  container: {
    borderRadius: 15,
    marginVertical: 15,
    backgroundColor: '#fff',
  },
  text: {
    marginHorizontal: 10,
    marginTop: 15,
    fontFamily: Fonts.semiBold,
  },
  billContainer: {
    padding: 10,
    paddingBottom: 10,
    borderBottomColor: Colors.border,
    borderBottomWidth: 0.7,
  },
  flexRowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
});
