import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { COLORS } from '../../../shared/utils/constants';
import { navigate, resetAndNavigate } from '../../../shared/utils/navigation';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { mmkvStorage } from '../../../shared/utils/storage';
import { jwtDecode } from 'jwt-decode';
import { refetchUser, refreshToken } from '../services/authServices';
import { setUser } from '../store/authSlice';

const SplashScreen = () => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    const timerId = setTimeout(() => {
      handleNavigation();
    }, 3000);

    return () => clearTimeout(timerId);
  }, []);

  const handleNavigation = async () => {
    try {
      const accessToken = await mmkvStorage.getItem('accessToken');
      const refresh_token = await mmkvStorage.getItem('refreshToken');
      console.log({ accessToken, refresh_token });
      if (accessToken) {
        const decodeAccessToken = jwtDecode(accessToken);
        const decodeRefreshToken = jwtDecode(refresh_token);
        console.log({ decodeAccessToken, decodeRefreshToken });
        const currentTime = Date.now() / 1000;
        if (decodeRefreshToken?.exp! < currentTime) {
          console.log('refresh token exp');
          resetAndNavigate('login');
          Alert.alert('Session expired', 'Please login again');
          return false;
        }

        if (decodeAccessToken.exp! < currentTime) {
          console.log('access token exp');
          try {
            await refreshToken();
            const data = await refetchUser();
            dispatch(setUser(data));
            resetAndNavigate('vertical');
          } catch (error) {
            console.log(error);
            Alert.alert(String(error));
            return false;
          }
        }

        resetAndNavigate('vertical');
        return;
      } else {
        resetAndNavigate('login');
        return;
      }
    } catch (error) {
      console.log(error);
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
