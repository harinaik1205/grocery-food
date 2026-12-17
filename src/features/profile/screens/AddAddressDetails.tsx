import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { GROCERY_COLOR_THEM } from '../../../shared/utils/theme';
import { FONTS } from '../../../shared/utils/constants';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import ProfileHeader from '../components/ProfileHeader';
import ScreenHeader from '../components/saved-addresses/Header';
import { goBack, navigate } from '../../../shared/utils/navigation';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  AddressType,
  editAddress,
  setAddresses,
} from '../../../store/slices/addressSlice';
import { PROFILE_ROUTES } from '../../../app/navigation/ProfileNavigation';
import { Coordinates } from '../../../shared/types';

type Address = string | { title?: string; fullAddress?: string };

type AddAddressDetailsRoute = RouteProp<
  {
    AddAddressDetails:
      | {
          address?: Address;
          selectedAddress?: AddressType;
          coordinates?: Coordinates;
        }
      | undefined;
  },
  'AddAddressDetails'
>;

const ADDRESS_TYPES = ['Home', 'Work', 'Other'] as const;

const createAddressId = () =>
  `addr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

type FieldProps = TextInputProps & { label: string };

const Field = ({ label, ...inputProps }: FieldProps) => (
  <View style={styles.field}>
    <Text style={styles.fieldLabel}>{label}</Text>
    <TextInput
      style={styles.input}
      placeholderTextColor={GROCERY_COLOR_THEM.placeholder}
      accessibilityLabel={label}
      {...inputProps}
    />
  </View>
);

const AddAddressDetails = () => {
  const route = useRoute<AddAddressDetailsRoute>();
  const address = route.params?.address;
  const coordinates = route.params?.coordinates;
  const selectedAddress = route?.params?.selectedAddress;

  const isEdit = !!selectedAddress?.id;

  const user = useAppSelector(state => state.auth.user);
  const dispatch = useAppDispatch();

  const [addressType, setAddressType] = useState<
    (typeof ADDRESS_TYPES)[number]
  >(() => (isEdit ? selectedAddress.addressType : 'Home'));
  const [houseNo, setHouseNo] = useState(() =>
    isEdit ? selectedAddress.houseNo : '',
  );
  const [building, setBuilding] = useState(() =>
    isEdit ? selectedAddress.building : '',
  );
  const [landmark, setLandmark] = useState(() =>
    isEdit ? selectedAddress?.landmark ?? '' : '',
  );
  const [receiverName, setReceiverName] = useState(() =>
    isEdit ? selectedAddress.receiverName : '',
  );
  const [receiverPhone, setReceiverPhone] = useState(() =>
    isEdit
      ? selectedAddress.receiverPhone
      : user?.phone ?? user?.phoneNumber?.slice(3),
  );

  const locationTitle =
    typeof address === 'string' ? undefined : address?.title;
  const locationText =
    typeof address === 'string' ? address : address?.fullAddress;

  const canSave =
    houseNo.trim().length > 0 &&
    building.trim().length > 0 &&
    receiverName.trim().length > 0 &&
    receiverPhone?.length === 10;

  const handleSave = () => {
    const payload = {
      id: isEdit ? selectedAddress?.id : createAddressId(),
      addressType,
      address: locationText ?? '',
      houseNo: houseNo.trim(),
      building: building.trim(),
      landmark: landmark.trim(),
      receiverName: receiverName.trim(),
      receiverPhone,
      coordinates: isEdit ? selectedAddress?.coordinates : coordinates,
    };
    if (isEdit) {
      dispatch(editAddress(payload));
    } else {
      dispatch(setAddresses(payload));
    }
    navigate(PROFILE_ROUTES.SAVED_ADDRESS);
  };

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader onBackPress={goBack} title="Add Address details" />

      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>SAVE ADDRESS AS</Text>
            <View style={styles.chipRow}>
              {ADDRESS_TYPES.map(type => {
                const selected = type === addressType;
                return (
                  <Pressable
                    key={type}
                    style={[styles.chip, selected && styles.chipSelected]}
                    onPress={() => setAddressType(type)}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selected && styles.chipTextSelected,
                      ]}
                    >
                      {type}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.locationCard}>
            <View style={styles.locationInfo}>
              <Text style={styles.locationTitle}>
                {locationTitle ?? 'Selected location'}
              </Text>
              <Text style={styles.locationText}>
                {locationText ?? 'No location selected'}
              </Text>
            </View>
            <Pressable onPress={goBack} hitSlop={12} accessibilityRole="button">
              <Text style={styles.changeText}>Change</Text>
            </Pressable>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>ADDRESS DETAILS</Text>
            <Field
              label="House / Flat / Floor No."
              placeholder="e.g. Flat 302, 3rd Floor"
              value={houseNo}
              onChangeText={setHouseNo}
            />
            <Field
              label="Apartment / Building / Street"
              placeholder="e.g. Green Residency, Main Road"
              value={building}
              onChangeText={setBuilding}
            />
            <Field
              label="Landmark (optional)"
              placeholder="e.g. Near City Park"
              value={landmark}
              onChangeText={setLandmark}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>RECEIVER’S DETAILS</Text>
            <Field
              label="Receiver’s name"
              placeholder="Enter name"
              value={receiverName}
              onChangeText={setReceiverName}
              autoCapitalize="words"
              textContentType="name"
            />
            <Field
              label="Phone number"
              placeholder="10-digit mobile number"
              value={receiverPhone}
              onChangeText={text => setReceiverPhone(text.replace(/\D/g, ''))}
              keyboardType="number-pad"
              maxLength={10}
            />
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Pressable
            style={[styles.saveButton, !canSave && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={!canSave}
            accessibilityRole="button"
            accessibilityState={{ disabled: !canSave }}
          >
            <Text style={styles.saveButtonText}>Save Address</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default AddAddressDetails;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: GROCERY_COLOR_THEM.white,
  },
  content: {
    padding: 16,
    gap: 24,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontFamily: FONTS.bold,
    fontSize: 12,
    letterSpacing: 0.8,
    color: GROCERY_COLOR_THEM.muted,
  },
  chipRow: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: GROCERY_COLOR_THEM.border,
  },
  chipSelected: {
    borderColor: GROCERY_COLOR_THEM.brand,
    backgroundColor: GROCERY_COLOR_THEM.brandLight,
  },
  chipText: {
    fontFamily: FONTS.semiBold,
    fontSize: 14,
    color: GROCERY_COLOR_THEM.ink,
  },
  chipTextSelected: {
    color: GROCERY_COLOR_THEM.brandDark,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: GROCERY_COLOR_THEM.divider,
    backgroundColor: GROCERY_COLOR_THEM.brandTint,
  },
  locationInfo: {
    flex: 1,
    gap: 4,
  },
  locationTitle: {
    fontFamily: FONTS.bold,
    fontSize: 15,
    color: GROCERY_COLOR_THEM.ink,
  },
  locationText: {
    fontFamily: FONTS.regular,
    fontSize: 13,
    lineHeight: 18,
    color: GROCERY_COLOR_THEM.muted,
  },
  changeText: {
    fontFamily: FONTS.bold,
    fontSize: 13,
    color: GROCERY_COLOR_THEM.brand,
  },
  field: {
    gap: 6,
  },
  fieldLabel: {
    fontFamily: FONTS.medium,
    fontSize: 13,
    color: GROCERY_COLOR_THEM.muted,
  },
  input: {
    height: 50,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: GROCERY_COLOR_THEM.border,
    fontFamily: FONTS.medium,
    fontSize: 15,
    color: GROCERY_COLOR_THEM.ink,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: GROCERY_COLOR_THEM.divider,
  },
  saveButton: {
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: GROCERY_COLOR_THEM.brand,
  },
  saveButtonDisabled: {
    opacity: 0.5,
  },
  saveButtonText: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    color: GROCERY_COLOR_THEM.white,
  },
});
