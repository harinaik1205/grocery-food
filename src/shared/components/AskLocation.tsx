import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import React from 'react';
import AnimatedOverlay from '../../features/profile/components/saved-addresses/AnimatedOverlay';
import { FONTS } from '../utils/constants';
import { GROCERY_COLOR_THEM } from '../utils/theme';
import Lucide from '@react-native-vector-icons/lucide';
import { openSettings } from 'react-native-permissions';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setShowPermissionModel } from '../../store/slices/permissionSlice';

const AskLocation = () => {
  const { height: windowHeight } = useWindowDimensions();
  const showPermissionModel = useAppSelector(
    state => state.permission.showPermissionModel,
  );
  const dispatch = useAppDispatch();

  const handleOpenSettings = () => {
    handleRequestClose();
    openSettings('application').catch(() =>
      console.warn('Cannot open app settings'),
    );
  };

  const handleRequestClose = () => {
    dispatch(setShowPermissionModel(false));
  };

  return (
    <AnimatedOverlay
      position="bottom"
      visible={showPermissionModel}
      onRequestClose={handleRequestClose}
    >
      {progress => (
        <Animated.View
          style={[
            styles.container,
            {
              transform: [
                {
                  translateY: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [windowHeight, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Text style={styles.title}>
            Grant location access for hassle-free delivery
          </Text>
          <View style={[styles.flexRowGap, { paddingVertical: 20 }]}>
            <Lucide name="map-pin" size={20} color={GROCERY_COLOR_THEM.ink} />
            <View>
              <Text style={styles.label}>Location permission is off</Text>
              <Text style={styles.description}>
                Granting permission ensures faster address detection
              </Text>
            </View>
          </View>
          <View style={styles.divider} />

          <View style={[styles.flexRowGap, { paddingVertical: 20 }]}>
            <Lucide
              name="toggle-right"
              size={20}
              color={GROCERY_COLOR_THEM.ink}
            />
            <View>
              <Text style={styles.label}>
                Precise location permission is off
              </Text>
              <Text style={styles.description}>
                Granting permission ensures a smooth delivery experience
              </Text>
            </View>
          </View>

          <TouchableOpacity onPress={handleOpenSettings} style={styles.btn}>
            <Text style={styles.btnText}>Go to settings</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </AnimatedOverlay>
  );
};

export default AskLocation;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingTop: 10,
    paddingHorizontal: 20,
    paddingBottom: 28,
  },
  title: {
    fontSize: 18,
    fontFamily: FONTS.semiBold,
    color: GROCERY_COLOR_THEM.ink,
    marginBottom: 20,
  },
  flexRowGap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  label: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: GROCERY_COLOR_THEM.ink,
  },
  description: {
    fontSize: 13,
    color: GROCERY_COLOR_THEM.muted,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: GROCERY_COLOR_THEM.divider,
  },
  btn: {
    paddingVertical: 10,
    width: '100%',
    backgroundColor: GROCERY_COLOR_THEM.leaf,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  btnText: {
    fontSize: 12,
    fontFamily: FONTS.semiBold,
    color: '#fff',
  },
});
