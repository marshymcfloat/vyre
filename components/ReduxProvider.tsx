import { Provider } from "react-redux";
import { cartSlice } from "@/slice/cartSlice";
import { configureStore } from "@reduxjs/toolkit";
import React from "react";

const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default function ReduxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Provider store={store}>{children}</Provider>;
}
