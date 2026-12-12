import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState = {
  showPermissionModel: false,
};

const permissionSlice = createSlice({
  name: 'location',
  initialState,
  reducers: {
    setShowPermissionModel: (state, action: PayloadAction<boolean>) => {
      state.showPermissionModel = action.payload;
    },
  },
});

export const { setShowPermissionModel } = permissionSlice.actions;
export default permissionSlice.reducer;
