import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { FC } from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { FONTS } from '../utils/constants';
import { GROCERY_COLOR_THEM } from '../utils/theme';

interface CustomInputProps {
  left: React.ReactNode;
  onClear?: () => void;
  right?: boolean;
}
const CustomInput: FC<
  CustomInputProps & React.ComponentProps<typeof TextInput>
> = ({ left, onClear, right, ...props }) => {
  return (
    <View style={styles.flexRow}>
      {left}
      <TextInput
        style={styles.inputContainer}
        {...props}
        placeholderTextColor="#ccc"
      />
      <View style={styles.icon}>
        {props.value?.length != 0 && right && (
          <TouchableOpacity onPress={onClear}>
            <Ionicons name="close-circle-sharp" size={16} color={'#ccc'} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  icon: {
    width: '5%',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  inputContainer: {
    width: '70%',
    fontFamily: FONTS.semiBold,
    fontSize: 12,
    paddingVertical: 14,
    paddingBottom: 15,
    height: '100%',
    color: GROCERY_COLOR_THEM.ink,
    bottom: -1,
  },
  text: {
    width: '10%',
    marginLeft: 10,
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 10,
    borderWidth: 0.5,
    width: '100%',
    marginVertical: 10,
    backgroundColor: '#fff',
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    shadowColor: GROCERY_COLOR_THEM.border,
    borderColor: GROCERY_COLOR_THEM.border,
    paddingHorizontal: 10,
  },
});
