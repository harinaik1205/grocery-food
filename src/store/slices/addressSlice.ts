import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState = {
  currentAddress: null,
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
  },
});

export const { setLocation } = addressSlice.actions;
export default addressSlice.reducer;
