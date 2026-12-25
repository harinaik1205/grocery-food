import { Button, StatusBar, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';

import { getAuth, signOut } from '@react-native-firebase/auth';

import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import AnimatedHeader from '../../../../shared/components/AnimatedHeader';
import { categories, COLORS, FONTS } from '../../../../shared/utils/constants';

import CustomCarousel from '../../../../shared/components/carousel/CustomCarousel';
import CategoriesList from '../components/categories/CategoriesList';

import { useAppSelector } from '../../../../store/hooks';
import { navigate } from '../../../../shared/utils/navigation';
import { GROCERY_ROUTES } from '../../../../app/navigation/grocery/routes';
import { withLiveStatus } from '../../orders/components';

const GroceryHomeScreen = () => {
  const scrollY = useSharedValue(0);
  const [headerHeight, setHeaderHeight] = useState(0);

  const onScroll = useAnimatedScrollHandler(e => {
    scrollY.value = e.contentOffset.y;
  });

  const user = useAppSelector(state => state.auth.user);
  const auth = getAuth();
  return (
    <View testID="GroceryHomeScreen" style={{ flex: 1 }}>
      {/* <Header /> */}
      <StatusBar barStyle="light-content" />
      <AnimatedHeader scrollY={scrollY} onHeightChange={setHeaderHeight} />
      <Animated.ScrollView
        contentContainerStyle={{
          paddingBottom: 100,
          paddingTop: headerHeight,
          backgroundColor: '#EDE3DB',
        }}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        <CustomCarousel />
        <View style={{ paddingHorizontal: 16 }}>
          {/* <View>
            <Text style={styles.popularNearYouText}>Popular near you</Text>
            <ProductsList products={productsList} />
          </View> */}
          <CategoriesList categories={categories} label="Grocery & Kitchen" />
          {/* <CategoriesList categories={categories} label="Snacks & Drinks" />
          <CategoriesList
            categories={categories}
            label="Beauty & Personal Care"
          /> */}
        </View>

        <Button
          title="Live Tracking"
          onPress={() => navigate(GROCERY_ROUTES.LIVE_TRACKING)}
        />

        {user && <Text>{JSON.stringify(user)}</Text>}
        <View
          style={{
            backgroundColor: '#EDE3DB',
            paddingVertical: 20,
          }}
        >
          <Text style={styles.appName}>Zesta</Text>
          <Text style={styles.tagLine}>Food & groceries, one app</Text>
        </View>
      </Animated.ScrollView>
    </View>
  );
};

export default withLiveStatus(GroceryHomeScreen);

const styles = StyleSheet.create({
  appName: {
    fontSize: 56,
    fontFamily: FONTS.extraBold,
    color: '#9C928B',
    textAlign: 'center',
  },
  tagLine: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: '#9C928B',
    textAlign: 'center',
  },
  popularNearYouText: {
    color: COLORS.ink,
    fontSize: 18,
    fontFamily: FONTS.extraBold,
    paddingBottom: 10,
  },
});
