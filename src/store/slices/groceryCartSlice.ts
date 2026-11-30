import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProductType } from '../../shared/types';

interface CartState {
  items: ProductType[];
}

const initialState: CartState = {
  items: [],
};

const groceryCartSlice = createSlice({
  name: 'groceryCart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<ProductType>) => {
      const existedItemIndex = state.items.findIndex(
        item => item._id === action.payload?._id,
      );
      if (existedItemIndex >= 0) {
        const updatedCart = [...state.items];
        updatedCart[existedItemIndex] = {
          ...updatedCart[existedItemIndex],
          count: (updatedCart[existedItemIndex]?.count ?? 0) + 1,
        };
        state.items = updatedCart;
      } else {
        state.items.push({ ...action.payload, count: 1 });
      }
    },
    removeFromCart: (state, action: PayloadAction<String>) => {
      const existedItemIndex = state.items.findIndex(
        item => item._id === action.payload,
      );
      const updatedCart = [...state.items];
      if ((updatedCart[existedItemIndex]?.count ?? 0) >= 1) {
        updatedCart[existedItemIndex] = {
          ...updatedCart[existedItemIndex],
          count: (updatedCart[existedItemIndex].count ?? 0) - 1,
        };
        state.items = updatedCart;
      } else {
        state.items = state.items.filter(item => item._id === action.payload);
      }
    },
    clearCart: state => {
      state.items = [];
    },
  },
});

export const getQuantity = (state: CartState, id: string) =>
  state.items.find(item => item?._id === id && item?.quantity);

export const { addToCart, removeFromCart, clearCart } =
  groceryCartSlice.actions;
export default groceryCartSlice.reducer;
