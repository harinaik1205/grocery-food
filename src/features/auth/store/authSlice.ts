import { createSlice } from '@reduxjs/toolkit';

interface AuthStateType {
  user: any;
  isLoggedIn: boolean;
}

const initialState: AuthStateType = {
  user: null,
  isLoggedIn: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      console.log('setUser called', action.payload);
      state.user = action.payload;
      state.isLoggedIn = true;
    },
    logout: state => {
      state.user = null;
      state.isLoggedIn = false;
    },
  },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
