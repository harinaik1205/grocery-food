import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import ProfileHeader from '../components/ProfileHeader';
import ProfileDetails from '../components/ProfileDetails';
import QuickActions from '../components/QuickActions';
import { COLORS, FONTS } from '../../../shared/utils/constants';
import Card from '../components/Card';
import Ionicons from '@react-native-vector-icons/ionicons';
import Divider from '../components/Divider';
import Lucide from '@react-native-vector-icons/lucide';
import { navigate, resetAndNavigate } from '../../../shared/utils/navigation';
import { PROFILE_ROUTES } from '../../../app/navigation/ProfileNavigation';
import { getAuth, signOut } from '@react-native-firebase/auth';
import { useAppDispatch } from '../../../store/hooks';
import { logout } from '../../auth/store/authSlice';
import { mmkvStorage } from '../../../shared/utils/storage';
import { GROCERY_ROUTES } from '../../../app/navigation/grocery/routes';

const ProfileScreen = () => {
  const dispatch = useAppDispatch();
  const handleLogout = () => {
    // signOut(getAuth());

    mmkvStorage.removeItem('accessToken');
    mmkvStorage.removeItem('refreshToken');
    dispatch(logout());
    resetAndNavigate('login');
  };
  return (
    <View style={{ flex: 1 }}>
      <ProfileHeader
        title="Profile"
        onPress={() =>
          navigate('vertical', {
            screen: GROCERY_ROUTES.GROCERY_TABS,
          })
        }
      />
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 50,
        }}
        showsVerticalScrollIndicator={false}
      >
        <ProfileDetails />
        <QuickActions />

        {/* ACCOUNT */}
        <View style={styles.section}>
          <Text style={styles.title}>ACCOUNT</Text>
          <View style={styles.cardContainer}>
            <Card
              title="Saved addresses"
              subTitle="Home, Work"
              icon={
                <Ionicons
                  name="location-outline"
                  size={18}
                  color={COLORS.brandDark}
                />
              }
              onPress={() => {
                navigate(PROFILE_ROUTES.SAVED_ADDRESS);
              }}
            />
            <Divider />
            <Card
              title="Payment methods"
              subTitle="UPI, Cards"
              icon={
                <Ionicons name="wallet" size={18} color={COLORS.brandDark} />
              }
            />
            <Divider />
            <Card
              title="Favourites"
              subTitle="Restaurants & products"
              icon={<Lucide name="heart" size={18} color={COLORS.brandDark} />}
            />
            <Divider />
            <Card
              title="Refunds"
              subTitle="Track refund status"
              icon={
                <Lucide
                  name="iteration-cw"
                  size={18}
                  color={COLORS.brandDark}
                />
              }
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.title}>PREFERENCES</Text>
          <View style={styles.cardContainer}>
            <Card
              icon={<Lucide name="bell" size={18} color={'#15803D'} />}
              title="Notifications"
              subTitle="Orders, offers & updates"
              iconBGColor="#E3F4EA"
            />
            <Divider />
            <Card
              icon={<Lucide name="languages" size={18} color={'#15803D'} />}
              title="Language"
              iconBGColor="#E3F4EA"
            />
          </View>
        </View>

        {/* Help & ABOUT */}

        <View style={styles.section}>
          <Text style={styles.title}>HELP & ABOUT</Text>
          <View style={styles.cardContainer}>
            <Card
              icon={<Lucide name="help-circle" size={18} color={'#8A5A00'} />}
              title="Help & support"
              iconBGColor="#FFF1CC"
            />
            <Divider />
            <Card
              icon={<Lucide name="shield" size={18} color={'#8A5A00'} />}
              title="Privacy Policy"
              iconBGColor="#FFF1CC"
            />
            <Divider />
            <Card
              icon={<Lucide name="file" size={18} color={'#8A5A00'} />}
              title="Terms of service"
              iconBGColor="#FFF1CC"
            />
            <Divider />
            <Card
              icon={<Lucide name="star" size={18} color={'#8A5A00'} />}
              title="Rate Zesta"
              iconBGColor="#FFF1CC"
            />
          </View>
        </View>

        <View style={styles.section}>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Lucide name="log-out" size={15} color={'#C42E12'} />
            <Text style={styles.logoutText}>Log out</Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <Text style={styles.brandName}>Zesta</Text>
          <Text style={styles.version}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  cardContainer: {
    borderWidth: 1.5,
    borderColor: '#E7DED6',
    borderRadius: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 11,
    fontFamily: FONTS.extraBold,
    color: COLORS.ink,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 20,
    gap: 10,
  },
  logoutBtn: {
    height: 52,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#D93417',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  logoutText: {
    fontSize: 15,
    fontFamily: FONTS.bold,
    color: '#C42E12',
  },
  brandName: {
    fontSize: 28,
    fontFamily: FONTS.extraBold,
    color: '#E9DFD6',
  },
  version: {
    fontSize: 11,
    fontFamily: FONTS.semiBold,
    color: COLORS.muted,
  },
});
