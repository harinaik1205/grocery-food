import { combineReducers } from '@reduxjs/toolkit';
import appReducer from './slices/appSlice';
import groceryCartReducer from './slices/groceryCartSlice';
import authReducer from '../features/auth/store/authSlice';
import addressReducer from './slices/addressSlice';
import permissionReducer from './slices/permissionSlice';
import { orderReducer } from '../features/grocery';

export const rootReducer = combineReducers({
  app: appReducer,
  groceryCart: groceryCartReducer,
  auth: authReducer,
  address: addressReducer,
  permission: permissionReducer,
  order: orderReducer,
});
