import { createSlice } from '@reduxjs/toolkit';
import { OrderDetailsResponse } from '../../../../shared/types';

interface InitialStateType {
  currentOrder: OrderDetailsResponse | null;
}

const initialState: InitialStateType = {
  currentOrder: null,
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    setCurrentOrder: (state, action) => {
      state.currentOrder = action.payload;
    },
  },
});

export const { setCurrentOrder } = orderSlice.actions;
export default orderSlice.reducer;
