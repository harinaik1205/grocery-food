import {
  ActivityIndicator,
  Alert,
  Animated,
  Button,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { Suspense, useEffect, useRef, useState } from 'react';

import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { getProductDetails } from '../services/productServices';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import Feather from '@react-native-vector-icons/feather';
import UniversalAdd from '../components/UniversalAdd';
import { screenWidth } from '../../../../shared/utils/scaling';
import { screenHeight } from '../components/ProductItem';
import { FONTS } from '../../../../shared/utils/constants';
import { goBack } from '../../../../shared/utils/navigation';
import { imageUrlToBase64 } from '../../../../shared/utils/helpers';
import Share from 'react-native-share';

const CategoryProducts = React.lazy(
  () => import('../components/CategoryProducts'),
);

const HEADER_ANIMATION_DISTANCE = 100;
export interface ProductType {
  _id: string;
  name: string;
  image: string;
  price: number;
  discountPrice: number;
  quantity: string;
  category: {
    _id: string;
    name: string;
    image: string;
  };
}

const ProductDetails = ({ route }: any) => {
  const productId = route?.params?.productId;
  console.log({ productId });
  const insets = useSafeAreaInsets();
  const [product, setProduct] = useState<ProductType>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scrollY = useRef(new Animated.Value(0)).current;

  const handleBackgroundColor = scrollY.interpolate({
    inputRange: [0, HEADER_ANIMATION_DISTANCE],
    outputRange: ['rgba(255,255,255,0)', 'rgba(255,255,255,1)'],
    extrapolate: 'clamp',
  });

  const headerBorderColor = scrollY.interpolate({
    inputRange: [0, HEADER_ANIMATION_DISTANCE],
    outputRange: ['#f5f6fb10', '#f5f6fb'], // #D9CEC5
    extrapolate: 'clamp',
  });

  const headerTitleOpacity = scrollY.interpolate({
    inputRange: [HEADER_ANIMATION_DISTANCE / 2, HEADER_ANIMATION_DISTANCE],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const onScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: true },
  );

  useEffect(() => {
    fetchProductById();
  }, [productId]);

  const fetchProductById = async () => {
    setLoading(true);
    try {
      const response = await getProductDetails(productId);
      console.log(response);
      if (response?.success == false) {
        setError(response?.message);
      }
      setProduct(response?.product);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const onShare = async () => {
    try {
      const base64Image = await imageUrlToBase64(product?.image!);
      const shareReponse = await Share.open({
        title: product?.name,
        message: `Check out this product on Zesta - ${product?.name}\nhttps://grocery-delivery-app-deeplinking.vercel.app/products/${product?._id}\n`,
        url: base64Image,
        useInternalStorage: true,
      });
      console.log(shareReponse);
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size={'large'} color={GROCERY_COLOR_THEM.brand} />
      </View>
    );
  }
  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#f5f6fb' }}>
      <StatusBar barStyle="dark-content" />

      {/* header */}
      <Animated.View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 10,
            backgroundColor: handleBackgroundColor,
            borderBottomWidth: 1,
            borderBottomColor: headerBorderColor,
          },
        ]}
      >
        <View style={styles.flexRowGap}>
          <Pressable onPress={goBack} style={styles.iconContainer}>
            <Feather name="chevron-left" size={20} />
          </Pressable>

          <Animated.Text
            numberOfLines={1}
            style={{
              fontWeight: '600',
              fontSize: 16,
              opacity: headerTitleOpacity,
            }}
          >
            {product?.name}
          </Animated.Text>
        </View>

        <View style={styles.headerRight}>
          <View style={styles.iconContainer}>
            <Feather name="heart" size={20} />
          </View>
          <TouchableOpacity style={styles.iconContainer} onPress={onShare}>
            <Feather name="share" size={20} />
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* content */}
      <Animated.ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingBottom: 70,
        }}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        <View style={styles.imgContainer}>
          <Image source={{ uri: product?.image }} style={styles.img} />
        </View>

        <View style={{ padding: 10 }}>
          <View style={styles.content}>
            <Text style={styles.productName}>{product?.name}</Text>
            <Text style={styles.quantity}>{product?.quantity}</Text>
            <View style={styles.flexRowGap}>
              <Text style={styles.price}>₹{product?.price}</Text>
              <Text style={styles.discountPrice}>
                MRP{' '}
                <Text style={{ textDecorationLine: 'line-through' }}>
                  ₹{product?.discountPrice}
                </Text>
              </Text>
            </View>
            <View style={styles.category}>
              <View style={styles.flexRowGap}>
                <View style={styles.categoryImgContainer}>
                  <Image
                    source={{ uri: product?.category?.image }}
                    style={styles.categoryImg}
                  />
                </View>
                <View>
                  <Text style={styles.categoryName}>
                    {product?.category?.name}
                  </Text>
                  <Text style={styles.explore}>Explore all products</Text>
                </View>
              </View>
              <Feather name="chevron-right" size={20} />
            </View>
          </View>
        </View>

        {/* Top products in this category */}
        <Suspense
          fallback={
            <ActivityIndicator
              size={'large'}
              color={GROCERY_COLOR_THEM.brand}
            />
          }
        >
          {/* seperate component for top products in this category can be added here, which will be lazy loaded. This will improve the performance of the ProductDetails screen by loading this section only when needed. */}
          <CategoryProducts categoryId={product?.category?._id} />
        </Suspense>
      </Animated.ScrollView>

      {/* action button */}
      <View
        style={[
          styles.actionBtnContainer,
          {
            paddingBottom: insets.bottom + 10,
            paddingHorizontal: insets.left + insets.right + 10,
          },
        ]}
      >
        <View>
          <Text style={[styles.quantity, { paddingBottom: 0 }]}>
            {product?.quantity}
          </Text>
          <View style={styles.flexRowGap}>
            <Text style={styles.price}>₹{product?.price}</Text>
            <Text style={styles.discountPrice}>
              MRP{' '}
              <Text style={{ textDecorationLine: 'line-through' }}>
                ₹{product?.discountPrice}
              </Text>
            </Text>
          </View>
          <Text style={styles.quantity}>Inclusive of all taxes</Text>
        </View>
        <UniversalAdd item={product} title="ADD TO CART" variant="primary" />
      </View>
    </View>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({
  addToCartBtn: {
    width: 150,
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: GROCERY_COLOR_THEM.leaf,
  },
  actionBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  actionBtnContainer: {
    // height: 70,
    width: screenWidth,
    // borderTopWidth: 1,
    // borderTopColor: Colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    shadowOffset: { width: 0, height: 10 },
    shadowColor: GROCERY_COLOR_THEM.ink,
    elevation: 10,
  },
  explore: {
    color: GROCERY_COLOR_THEM.ink,
    opacity: 0.8,
  },
  categoryImgContainer: {
    width: 40,
    height: 40,
    borderRadius: 5,
    padding: 2,
    borderWidth: 1,
    borderColor: GROCERY_COLOR_THEM.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  category: {
    borderTopWidth: 1,
    borderTopColor: GROCERY_COLOR_THEM.border,
    marginTop: 10,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryName: {
    color: GROCERY_COLOR_THEM.ink,
    fontWeight: '700',
  },
  about: {
    color: GROCERY_COLOR_THEM.ink,
    fontWeight: 'bold',
  },
  description: {
    color: '#9197a6',
    fontWeight: 'semibold',
  },
  content: {
    backgroundColor: '#fff',
    // borderWidth: 1,
    borderRadius: 10,
    borderColor: GROCERY_COLOR_THEM.border,
    padding: 10,
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    shadowColor: GROCERY_COLOR_THEM.border,
    elevation: 10,
  },
  productName: {
    fontWeight: 'bold',
    paddingBottom: 5,
  },
  quantity: {
    fontWeight: 'semibold',
    paddingBottom: 10,
    opacity: 0.8,
  },
  price: {
    color: GROCERY_COLOR_THEM.ink,
    fontWeight: 'bold',
  },
  discountPrice: {
    color: '#9197a6',
    // textDecorationLine: 'line-through',
  },

  flexRowGap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  header: {
    // height: 70,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 99,
    paddingBottom: 10,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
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
  imgContainer: {
    width: screenWidth,
    height: screenHeight * 0.6,
    // alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  img: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
});
