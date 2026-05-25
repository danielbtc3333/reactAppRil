import { configureStore } from "@reduxjs/toolkit";  // Fixed: toolkit + spelling
import { counterReducer } from "../features/counterSlice";  // Fixed path & naming
import { cartReducer } from "../features/cartSlice";       // Fixed path & naming

export const store = configureStore({
  reducer: {                          // Fixed: added 'reducer' key
    counter: counterReducer,
    cart: cartReducer
  }
});