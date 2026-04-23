import { createSlice } from "@reduxjs/toolkit";

export const initialState = { open: false, notifications: {} };

export const toastrBoxReducer = createSlice({
  initialState,
  name: "toastr",
  reducers: {
    openToastr: (state, action) => {
      state.open = true;
      Object.keys(action.payload).forEach((item) => {
        state.notifications[item] = (state.notifications[item] || []).concat(action.payload[item]);
      });
    },

    closeToastr: (state) => {
      state.open = false;
      state.notifications = {};
    },

    removeToastr: (state, action) => {
      const resource = state.notifications[action.payload.resource];
      state.notifications[action.payload.resource] = resource.filter((item) => item.id !== action.payload.id);
    },

    removeResourceToastrs: (state, action) => {
      delete state.notifications[action.payload.resource];
    }
  }
});

export const { openToastr, closeToastr, removeToastr, removeResourceToastrs } = toastrBoxReducer.actions;

export default toastrBoxReducer.reducer;
