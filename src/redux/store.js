import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";
import orderReducer from "./slices/orderSlice";

// Create the Redux store and combine the reducers
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    order: orderReducer,
  },
});
