import { Action, createSlice } from "@reduxjs/toolkit";

type ProductType = {
  id: string;
  name: string;
  quantity: number;
  price: number;
};

interface CartState {
  items: ProductType[];
  total: number;
}
const initialState: CartState = {
  items: [],
  total: 0,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action) {
      state.items.push(action.payload);
    },
    changeQuantity(state, action) {
      const identifier = action.payload.identifier;
      const { name } = action.payload;

      const item = state.items.find((item) => item.name === name);

      if (item) {
        if (identifier === "inc") {
          item.quantity++;
        }

        if (identifier === "dec" && item.quantity > 1) {
          item.quantity--;
        } else if (identifier === "dec" && item.quantity === 1) {
          state.items = state.items.filter((i) => i.name !== name);
        }
      }
    },
  },
});

export const cartSliceACtion = cartSlice.actions;
