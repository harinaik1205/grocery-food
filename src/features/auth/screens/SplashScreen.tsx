import { Image, StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { COLORS } from '../../../shared/utils/constants';
import { navigate, resetAndNavigate } from '../../../shared/utils/navigation';
import { useAppSelector } from '../../../store/hooks';

const SplashScreen = () => {
  const isLoggedIn = useAppSelector(state => state.auth.isLoggedIn);

  useEffect(() => {
    const timerId = setTimeout(() => {
      handleNavigation();
    }, 3000);

    return () => clearTimeout(timerId);
  }, []);

  const handleNavigation = () => {
    if (isLoggedIn) {
      resetAndNavigate('vertical');
    } else {
      navigate('login');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          testID="logo"
          source={require('../../../assets/images/Logo.png')}
        />
      </View>
      <Text testID="brand-name" style={styles.brandName}>
        Zesta
      </Text>
      <Text testID="tagline" style={styles.tagline}>
        Food & groceries, one app
      </Text>
      <View style={styles.topShadow} />
      <View style={styles.bottomShadow} />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.brandDark,
  },
  logoContainer: {
    width: 70,
    height: 70,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  brandName: {
    fontSize: 42,
    fontFamily: 'PlusJakartaSans-ExtraBold',
    color: COLORS.white,
  },
  tagline: {
    fontSize: 16,
    fontFamily: 'PlusJakartaSans-SemiBold',
    color: COLORS.white,
    textAlign: 'center',
  },
  topShadow: {
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: COLORS.brand,
    position: 'absolute',
    top: -40,
    right: -100,
    // zIndex: -1,
    opacity: 0.8,
  },
  bottomShadow: {
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: COLORS.brand,
    position: 'absolute',
    bottom: -40,
    left: -100,
    // zIndex: -1,
    opacity: 0.8,
  },
});
