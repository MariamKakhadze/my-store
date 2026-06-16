import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../features/cartSlice';
import authReducer from '../features/authSlice';
import counterReducer from '../components/counterSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    counter: counterReducer,
  },
});