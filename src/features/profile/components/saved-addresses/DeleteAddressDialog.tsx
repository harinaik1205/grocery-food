import React from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import Lucide from '@react-native-vector-icons/lucide';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import type { AddressType } from '../../../../store/slices/addressSlice';
import AnimatedOverlay from './AnimatedOverlay';
import { FONTS } from '../../../../shared/utils/constants';

interface DeleteAddressDialogProps {
  visible: boolean;
  address: AddressType | null;
  onCancel: () => void;
  onConfirm: () => void;
}

const DeleteAddressDialog = ({
  visible,
  address,
  onCancel,
  onConfirm,
}: DeleteAddressDialogProps) => {
  const description = address
    ? `${address.addressType} — ${[
        address.houseNo,
        address.building,
        address.address,
      ]
        .filter(Boolean)
        .join(', ')} will be removed from your saved addresses.`
    : '';

  return (
    <AnimatedOverlay
      visible={visible}
      onRequestClose={onCancel}
      position="center"
    >
      {progress => (
        <Animated.View
          style={[
            styles.dialog,
            {
              opacity: progress,
              transform: [
                {
                  scale: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.94, 1],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.iconWrap}>
            <Lucide
              name="trash-2"
              size={26}
              color={GROCERY_COLOR_THEM.brandDark}
            />
          </View>
          <Text style={styles.title}>Delete this address?</Text>
          <Text style={styles.description}>{description}</Text>

          <View style={styles.buttons}>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.cancelButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={onCancel}
              accessibilityRole="button"
            >
              <Text style={[styles.buttonText, styles.cancelText]}>Cancel</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.deleteButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={onConfirm}
              accessibilityRole="button"
            >
              <Text style={[styles.buttonText, styles.deleteText]}>Delete</Text>
            </Pressable>
          </View>
        </Animated.View>
      )}
    </AnimatedOverlay>
  );
};

export default DeleteAddressDialog;

const styles = StyleSheet.create({
  dialog: {
    alignItems: 'center',
    gap: 10,
    padding: 24,
    borderRadius: 24,
    backgroundColor: GROCERY_COLOR_THEM.white,
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GROCERY_COLOR_THEM.brandLight,
  },
  title: {
    fontFamily: FONTS.extraBold,
    fontSize: 18,
    letterSpacing: -0.3,
    color: GROCERY_COLOR_THEM.ink,
  },
  description: {
    alignSelf: 'stretch',
    fontFamily: FONTS.regular,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    color: GROCERY_COLOR_THEM.muted,
  },
  // Figma: 6px spacer between the 10px gaps => 26 between description and buttons
  buttons: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  button: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  cancelButton: {
    borderWidth: 1.5,
    borderColor: GROCERY_COLOR_THEM.divider,
    backgroundColor: GROCERY_COLOR_THEM.white,
  },
  deleteButton: {
    backgroundColor: GROCERY_COLOR_THEM.brand,
  },
  buttonText: {
    fontFamily: FONTS.bold,
    fontSize: 15,
  },
  cancelText: {
    color: GROCERY_COLOR_THEM.ink,
  },
  deleteText: {
    color: GROCERY_COLOR_THEM.white,
  },
});
