import { StyleSheet, View } from 'react-native';
import React from 'react';
import { GROCERY_COLOR_THEM } from '../../../../../shared/utils/theme';
import BillRow from './BillRow';
import DetailRow from './DetailRow';
import OrderItemRow from './OrderItemRow';

import SectionCard from './SectionCard';
import { Order } from '../../../../../shared/types';
import { STATIC_ORDER_VALUES } from '../../../../../shared/utils/constants';

const OrderDetails = ({ order }: { order: Order }) => {
  const { items, branch, customer, totalPrice } = order;
  const { deliveryFee } = STATIC_ORDER_VALUES;

  return (
    <View style={styles.container}>
      <SectionCard title="Order summary">
        {items.map(orderItem => (
          <OrderItemRow key={orderItem._id} orderItem={orderItem} />
        ))}
      </SectionCard>

      <SectionCard title="Delivery details">
        <DetailRow icon="store" title={branch.name} subtitle={branch.address} />
        <DetailRow
          icon="map-pin"
          title="Delivering to"
          subtitle={customer.address}
        />
      </SectionCard>

      <SectionCard title="Bill details">
        <BillRow label="Item total" amount={totalPrice} />
        <BillRow label="Delivery fee" amount={deliveryFee} />
        <View style={styles.divider} />
        <BillRow label="Total paid" amount={totalPrice + deliveryFee} isTotal />
      </SectionCard>
    </View>
  );
};

export default OrderDetails;

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  divider: {
    height: 1,
    backgroundColor: GROCERY_COLOR_THEM.divider,
  },
});
