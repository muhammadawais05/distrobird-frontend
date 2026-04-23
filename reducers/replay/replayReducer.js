import { createSlice } from "@reduxjs/toolkit";

export const initialState = {
  get: {},
  other: {} // only one 'other' request can exist
};

export const replayReducer = createSlice({
  initialState,
  name: "replay",
  reducers: {
    updateGetReplay: (state, action) => {
      state.get = { ...state.get, ...action.payload };
    },

    updateOtherReplay: (state, action) => {
      // only one 'other' request can exist
      state.other = { ...action.payload };
    },

    clearReplay: (state) => {
      state = initialState;
    }
  }
});

export const { clearReplay, updateGetReplay, updateOtherReplay } = replayReducer.actions;

export default replayReducer.reducer;
