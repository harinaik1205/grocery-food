import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Coordinates } from '../../shared/types';

export interface AddressType {
  id: string;
  addressType: 'Home' | 'Work' | 'Other';
  address: string;
  houseNo: string;
  building: string;
  landmark?: string;
  receiverName: string;
  receiverPhone: string;
  isDefault?: boolean;
  coordinates?: Coordinates;
}

interface InitailStateType {
  location: string;
  defaultAddress: AddressType | null;
  addresses: AddressType[];
}

const initialState: InitailStateType = {
  defaultAddress: null,
  addresses: [],
  location: '',
};

const addressSlice = createSlice({
  name: 'address',
  initialState,
  reducers: {
    setLocation: (state, action: PayloadAction<string>) => {
      state.location = action.payload;
    },
    setDefaultAddress: (state, action: PayloadAction<string>) => {
      const existedAddress = state.addresses.find(
        address => address?.id === action.payload,
      );

      state.addresses = state.addresses.map(address => {
        if (address.id === action.payload)
          return { ...address, isDefault: true };
        if (address.isDefault) return { ...address, isDefault: false };
        return address;
      });
      state.defaultAddress = existedAddress ?? null;
    },
    setAddresses: (state, action: PayloadAction<AddressType>) => {
      const newAddress = { ...action.payload };
      if (state.addresses.length === 0) {
        state.defaultAddress = { ...newAddress, isDefault: true };
        state.addresses.push({ ...newAddress, isDefault: true });
      } else {
        state.addresses.push(newAddress);
      }
    },
    deleteAddress: (state, action: PayloadAction<string>) => {
      state.addresses = state.addresses.filter(
        address => address.id !== action.payload,
      );
    },
    editAddress: (state, action: PayloadAction<AddressType>) => {
      const isExisted = state.addresses.findIndex(
        address => address.id === action.payload.id,
      );
      if (isExisted !== -1) {
        state.addresses[isExisted] = {
          ...state.addresses[isExisted],
          ...action.payload,
        };
      }
    },
  },
});

export const {
  setLocation,
  setAddresses,
  setDefaultAddress,
  deleteAddress,
  editAddress,
} = addressSlice.actions;
export default addressSlice.reducer;
