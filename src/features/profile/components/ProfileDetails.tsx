import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useAppSelector } from '../../../store/hooks';
import { FONTS } from '../../../shared/utils/constants';
import Lucide from '@react-native-vector-icons/lucide';
import { GROCERY_COLOR_THEM } from '../../../shared/utils/theme';

const ProfileDetails = () => {
  const user = useAppSelector(state => state.auth.user);
  console.log('user', user);
  return (
    <View style={[styles.titleRow]}>
      <View style={styles.profileIcon}>
        <Lucide name="user" size={36} color={'#fff'} />
      </View>
      <View>
        <Text style={styles.profileName}>Your Account</Text>
        <Text style={styles.phoneNumber}>
          {user?.phone || user?.phoneNumber}
        </Text>
        <Text style={styles.emailText}>{user?.email}</Text>
      </View>
    </View>
  );
};

export default ProfileDetails;

const styles = StyleSheet.create({
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingBottom: 20,
    backgroundColor: GROCERY_COLOR_THEM.brand,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    paddingHorizontal: 16,
  },
  arrowLeftIcon: {
    height: 40,
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
  profileText: {
    fontSize: 22,
    fontFamily: FONTS.extraBold,
    color: '#fff',
  },
  profileIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: '#fff',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    // marginTop: 20,
  },
  profileName: {
    fontSize: 20,
    fontFamily: FONTS.extraBold,
    color: '#fff',
  },
  phoneNumber: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: '#fff',
  },
  emailText: {
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: '#FFF',
  },
});
