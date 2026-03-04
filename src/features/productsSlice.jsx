import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  allProducts: JSON.parse(localStorage.getItem("products")) || [],
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProducts: (state, action) => {
      state.allProducts.push(action.payload);
      localStorage.setItem("products", JSON.stringify(state.allProducts));
    },
    deleteProducts: (state, action) => {
        state.allProducts = state.allProducts.filter((product) => product.id !== action.payload);
        localStorage.setItem("products", JSON.stringify(state.allProducts));
    },
    clearProducts: (state) => {
      state.allProducts = [];
      localStorage.setItem("products", JSON.stringify([]));
    },
     toggleCompleted: (state, action) => {
  const product = state.allProducts.find(p => p.id === action.payload);
  if (product) product.completed = !product.completed;
  localStorage.setItem("products", JSON.stringify(state.allProducts));
}
  },
 
});
export const { addProducts , deleteProducts, clearProducts, toggleCompleted} = productsSlice.actions;
export default productsSlice.reducer;
