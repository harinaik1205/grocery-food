import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProductType } from '../../shared/types';

export interface CartStateType extends ProductType {
  count: number;
}

interface CartState {
  items: CartStateType[];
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
          count: updatedCart[existedItemIndex]?.count + 1,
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

      if (existedItemIndex >= 0) {
        const updatedCart = [...state.items];
        const existingItem = updatedCart[existedItemIndex];
        if (existingItem?.count > 1) {
          updatedCart[existedItemIndex] = {
            ...updatedCart[existedItemIndex],
            count: updatedCart[existedItemIndex].count - 1,
          };
        } else {
          updatedCart.splice(existedItemIndex, 1);
        }
        state.items = updatedCart;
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
