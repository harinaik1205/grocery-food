import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { GROCERY_COLOR_THEM } from '../../../shared/utils/theme';
import { FONTS } from '../../../shared/utils/constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Lucide from '@react-native-vector-icons/lucide';
import { goBack } from '../../../shared/utils/navigation';
import { useAppSelector } from '../../../store/hooks';

const ProfileHeader = () => {
  const insets = useSafeAreaInsets();
  const user = useAppSelector(state => state.auth.user);
  return (
    <View style={[styles.header, { paddingTop: insets.top }]}>
      <View style={styles.titleRow}>
        <Pressable style={styles.arrowLeftIcon} onPress={goBack}>
          <Lucide name="chevron-left" size={20} color={'#fff'} />
        </Pressable>
        <Text style={styles.profileText}>Profile</Text>
      </View>
    </View>
  );
};

export default ProfileHeader;

const styles = StyleSheet.create({
  header: {
    // height: 220,
    backgroundColor: GROCERY_COLOR_THEM.brand,
    // borderBottomLeftRadius: 28,
    // borderBottomRightRadius: 28,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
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
