import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import SHOP_DATA from "../shop.data"

export const CATEGORIES_INITIAL_STATE = {
  categories: [],
  isLoading: true,
  error: null
};

export const categoriesSlice = createSlice({
  name: 'categories',
  initialState: CATEGORIES_INITIAL_STATE,
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state, action) => {
        state.isLoading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.isLoading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
  }
});

export const fetchCategories = createAsyncThunk('categories/fetchCategories', async () => {
  const response = SHOP_DATA

  console.log('response', response)
  return response;
});

export const categoriesReducer = categoriesSlice.reducer;

