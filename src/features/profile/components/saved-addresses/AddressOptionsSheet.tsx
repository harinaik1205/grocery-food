import React from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Lucide from '@react-native-vector-icons/lucide';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import type { AddressType } from '../../../../store/slices/addressSlice';
import AnimatedOverlay from './AnimatedOverlay';
import OptionRow from './OptionRow';
import { FONTS } from '../../../../shared/utils/constants';

const ADDRESS_TYPE_ICON = {
  Home: 'house',
  Work: 'briefcase',
  Other: 'map-pin',
} as const;

interface AddressOptionsSheetProps {
  visible: boolean;
  address: AddressType | null;
  onClose: () => void;
  onEdit: () => void;
  onSetDefault: () => void;
  onDelete: () => void;
}

const AddressOptionsSheet = ({
  visible,
  address,
  onClose,
  onEdit,
  onSetDefault,
  onDelete,
}: AddressOptionsSheetProps) => {
  const { height: windowHeight } = useWindowDimensions();
  const addressLine = address
    ? [address.houseNo, address.building, address.address]
        .filter(Boolean)
        .join(', ')
    : '';

  return (
    <AnimatedOverlay
      visible={visible}
      onRequestClose={onClose}
      position="bottom"
    >
      {progress => (
        <Animated.View
          style={[
            styles.sheet,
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
          <View style={styles.handle} />
          {address ? (
            <>
              <View style={styles.header}>
                <View style={styles.iconWrap}>
                  <Lucide
                    name={ADDRESS_TYPE_ICON[address.addressType]}
                    size={20}
                    color={GROCERY_COLOR_THEM.brandDark}
                  />
                </View>
                <View style={styles.headerText}>
                  <Text style={styles.title}>{address.addressType}</Text>
                  <Text style={styles.subtitle} numberOfLines={1}>
                    {addressLine}
                  </Text>
                </View>
              </View>

              <View style={styles.divider} />
              <OptionRow icon="pencil" label="Edit address" onPress={onEdit} />
              <View style={styles.divider} />
              {!address.isDefault && (
                <>
                  <OptionRow
                    icon="star"
                    label="Set as default"
                    onPress={onSetDefault}
                  />
                  <View style={styles.divider} />
                </>
              )}
              <OptionRow
                icon="trash-2"
                label="Delete address"
                onPress={onDelete}
                destructive
              />
            </>
          ) : null}
        </Animated.View>
      )}
    </AnimatedOverlay>
  );
};

export default AddressOptionsSheet;

const styles = StyleSheet.create({
  sheet: {
    paddingTop: 10,
    paddingHorizontal: 20,
    paddingBottom: 28,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: GROCERY_COLOR_THEM.white,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: GROCERY_COLOR_THEM.divider,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 12,
    marginBottom: 10,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GROCERY_COLOR_THEM.brandLight,
  },
  headerText: {
    flex: 1,
    gap: 1,
  },
  title: {
    fontFamily: FONTS.extraBold,
    fontSize: 17,
    color: GROCERY_COLOR_THEM.ink,
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    color: GROCERY_COLOR_THEM.muted,
  },
  divider: {
    height: 1,
    backgroundColor: GROCERY_COLOR_THEM.divider,
  },
});
