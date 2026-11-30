import { configureStore } from '@reduxjs/toolkit';

import appReducer from './slices/appSlice';
import authReducer from '../features/auth/store/authSlice';
import groceryReducer from './slices/groceryCartSlice';

export const store = configureStore({
  reducer: {
    app: appReducer,
    auth: authReducer,
    groceryCart: groceryReducer,
  },
});

// Get the type of our store variable
export type AppStore = typeof store;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = AppStore['dispatch'];
