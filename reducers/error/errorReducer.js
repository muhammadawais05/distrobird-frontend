import { createSlice } from "@reduxjs/toolkit";

export const initialState = { errorMessage: [] };

export const errorReducer = createSlice({
  initialState,
  name: "error",
  reducers: {
    updateError: (state, action) => {
      state.errorMessage.push(action.payload.errorMessage);
    },

    removeError: (state, action) => {
      state.errorMessage = state.errorMessage.filter((item) => item.id !== action.payload.errorMessage);
    }
  }
});

export const { updateError, removeError } = errorReducer.actions;

export default errorReducer.reducer;
