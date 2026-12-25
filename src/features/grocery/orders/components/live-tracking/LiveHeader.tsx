import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import React, { FC } from 'react';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { GROCERY_COLOR_THEM } from '../../../../../shared/utils/theme';
import { navigate } from '../../../../../shared/utils/navigation';
import { GROCERY_ROUTES } from '../../../../../app/navigation/grocery/routes';
import Lucide from '@react-native-vector-icons/lucide';
import { FONTS } from '../../../../../shared/utils/constants';

interface LiveHeaderProps {
  title: string;
  secondTitle?: string;
}

const LiveHeader: FC<LiveHeaderProps> = ({ title, secondTitle }) => {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[styles.headerContainer, { paddingTop: insets.top + insets.top }]}
    >
      <Pressable
        onPress={() => navigate(GROCERY_ROUTES.GROCERY_TABS)}
        style={[styles.backButton]}
      >
        <Lucide name="chevron-left" size={16} color={'#fff'} />
      </Pressable>
      <View style={{ flex: 1, alignItems: 'center' }}>
        <Text style={styles.title}>{title}</Text>
        {secondTitle && <Text style={styles.subTitle}>{secondTitle}</Text>}
      </View>
      <View style={{ width: 45 }} />
    </View>
  );
};

export default LiveHeader;

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: GROCERY_COLOR_THEM.brand,
  },
  backButton: {
    // position: 'absolute',
    left: 20,

    height: 40,
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
  title: {
    fontSize: 10,
    fontFamily: FONTS.medium,
    color: GROCERY_COLOR_THEM.white,
  },
  subTitle: {
    fontSize: 16,
    fontFamily: FONTS.semiBold,
    color: GROCERY_COLOR_THEM.white,
  },
});
