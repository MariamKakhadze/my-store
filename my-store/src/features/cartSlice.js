import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cartItems: [],
  wishlist: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const itemIndex = state.cartItems.findIndex(item => item.id === action.payload.id);
      if (itemIndex >= 0) {
        state.cartItems[itemIndex].quantity += 1; // Item already in cart, bump quantity
      } else {
        state.cartItems.push({ ...action.payload, quantity: 1 }); // New item
      }
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(item => item.id !== action.payload);
    },
    decrementQuantity: (state, action) => {
      const itemIndex = state.cartItems.findIndex(item => item.id === action.payload);
      if (itemIndex < 0) return;

      if (state.cartItems[itemIndex].quantity <= 1) {
        state.cartItems.splice(itemIndex, 1);
      } else {
        state.cartItems[itemIndex].quantity -= 1;
      }
    },
    toggleWishlist: (state, action) => {
      const itemIndex = state.wishlist.findIndex(item => item.id === action.payload.id);
      if (itemIndex >= 0) {
        state.wishlist.splice(itemIndex, 1); // Remove from wishlist
      } else {
        state.wishlist.push(action.payload); // Add to wishlist
      }
    }
  }
});

export const { addToCart, removeFromCart, decrementQuantity, toggleWishlist } = cartSlice.actions;
export default cartSlice.reducer;