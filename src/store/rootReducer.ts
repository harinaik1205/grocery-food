import { combineReducers } from '@reduxjs/toolkit';
import appReducer from './slices/appSlice';
import groceryCartReducer from './slices/groceryCartSlice';
import authReducer from '../features/auth/store/authSlice';

export const rootReducer = combineReducers({
  app: appReducer,
  groceryCart: groceryCartReducer,
  auth: authReducer,
});
