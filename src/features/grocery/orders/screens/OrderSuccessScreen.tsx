import { ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import React from 'react';
import { useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import { navigate } from '../../../../shared/utils/navigation';
import { OrderSuccessRoute } from '../../../../shared/types';
import HeroSection from '../components/order-success/HeroSection';
import { GROCERY_ROUTES } from '../../../../app/navigation/grocery/routes';
import OrderDetails from '../components/order-success/OrderDetails';
import PrimaryButton from '../components/order-success/PrimaryButton';
import { orderDetails } from '../../../../shared/data/dummyData';

const OrderSuccessScreen = () => {
  const { params } = useRoute<OrderSuccessRoute>();
  const { bottom } = useSafeAreaInsets();
  const order = params?.order;

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />

      <HeroSection
        orderId={order?.orderId}
        paymentMethod={'UPI'}
        onClosePress={() =>
          navigate('vertical', {
            screen: GROCERY_ROUTES.GROCERY_TABS,
          })
        }
        onHelpPress={() => {}}
      />

      <ScrollView contentContainerStyle={styles.content}>
        {order && <OrderDetails order={order} />}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottom + 12 }]}>
        <PrimaryButton
          title="Track order"
          onPress={() =>
            navigate(GROCERY_ROUTES.LIVE_TRACKING, {
              order: orderDetails,
            })
          }
        />
      </View>
    </View>
  );
};

export default OrderSuccessScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: GROCERY_COLOR_THEM.white,
  },
  content: {
    padding: 16,
  },
  footer: {
    paddingTop: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: GROCERY_COLOR_THEM.divider,
  },
});
