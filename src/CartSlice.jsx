import { createSlice } from '@reduxjs/toolkit';

const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // aqui van las plantas del carrito
  },
  reducers: {
    // agregar una planta
    addItem: (state, action) => {
      const planta = action.payload;
      const yaEsta = state.items.find((item) => item.name === planta.name);

      if (yaEsta) {
        yaEsta.quantity++;
      } else {
        state.items.push({ ...planta, quantity: 1 });
      }
    },

    // quitar una planta por completo
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.name !== action.payload);
    },

    // cambiar la cantidad (para los botones + y -)
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;
      const item = state.items.find((item) => item.name === name);
      if (item) {
        item.quantity = quantity;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;
export default CartSlice.reducer;