import React, { memo } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Lucide from '@react-native-vector-icons/lucide';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import {
  AddressType,
  setDefaultAddress,
} from '../../../../store/slices/addressSlice';
import { FONTS } from '../../../../shared/utils/constants';
import { useAppDispatch } from '../../../../store/hooks';
import { navigate } from '../../../../shared/utils/navigation';
import { GROCERY_ROUTES } from '../../../../app/navigation/grocery/routes';

type IconName = React.ComponentProps<typeof Lucide>['name'];

const ADDRESS_TYPE_ICON: Record<AddressType['addressType'], IconName> = {
  Home: 'house',
  Work: 'briefcase',
  Other: 'map-pin',
};

const formatAddress = ({ houseNo, building, address }: AddressType) =>
  [houseNo, building, address].filter(Boolean).join(', ');

// "9876543210" -> "+91 98765 43210"; anything else is shown as stored
const formatPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, '').slice(-10);
  return digits.length === 10
    ? `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`
    : phone;
};

interface AddressCardProps {
  address: AddressType;
  onMenuPress: (address: AddressType) => void;
}

const AddressCard = ({ address, onMenuPress }: AddressCardProps) => {
  const { addressType, isDefault, receiverName, receiverPhone } = address;
  const dispatch = useAppDispatch();

  const handlePress = () => {
    navigate('vertical', {
      screen: GROCERY_ROUTES.GROCERY_TABS,
    });
    dispatch(setDefaultAddress(address.id));
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[styles.card, isDefault && styles.cardDefault]}
    >
      <View style={styles.iconWrap}>
        <Lucide
          name={ADDRESS_TYPE_ICON[addressType]}
          size={20}
          color={GROCERY_COLOR_THEM.brand}
        />
      </View>

      <View style={styles.details}>
        <View style={styles.labelRow}>
          <Text style={styles.label}>{addressType}</Text>
          {isDefault ? (
            <View style={styles.defaultTag}>
              <Text style={styles.defaultTagText}>DEFAULT</Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.address} numberOfLines={2}>
          {formatAddress(address)}
        </Text>
        <Text style={styles.receiver} numberOfLines={1}>
          {receiverName} · {formatPhone(receiverPhone)}
        </Text>
      </View>

      <Pressable
        style={styles.menu}
        onPress={() => onMenuPress(address)}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={`More options for ${addressType} address`}
      >
        <Lucide
          name="ellipsis-vertical"
          size={18}
          color={GROCERY_COLOR_THEM.muted}
        />
      </Pressable>
    </TouchableOpacity>
  );
};

export default memo(AddressCard);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 14,
    paddingLeft: 14,
    paddingRight: 12,
    borderWidth: 1.5,
    borderRadius: 16,
    borderColor: GROCERY_COLOR_THEM.border,
    backgroundColor: GROCERY_COLOR_THEM.white,
  },
  cardDefault: {
    borderColor: GROCERY_COLOR_THEM.brand,
    backgroundColor: GROCERY_COLOR_THEM.brandTint,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GROCERY_COLOR_THEM.brandLight,
  },
  details: {
    flex: 1,
    gap: 4,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontFamily: FONTS.bold,
    fontSize: 15,
    lineHeight: 19,
    color: GROCERY_COLOR_THEM.ink,
  },
  defaultTag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: GROCERY_COLOR_THEM.brandLight,
  },
  defaultTagText: {
    fontFamily: FONTS.bold,
    fontSize: 10,
    lineHeight: 13,
    letterSpacing: 0.5,
    color: GROCERY_COLOR_THEM.brand,
  },
  address: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    lineHeight: 16,
    color: GROCERY_COLOR_THEM.muted,
  },
  receiver: {
    fontFamily: FONTS.medium,
    fontSize: 12,
    lineHeight: 15,
    color: GROCERY_COLOR_THEM.ink,
  },
  menu: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
