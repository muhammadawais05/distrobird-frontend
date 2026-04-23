import { createSlice } from "@reduxjs/toolkit";

import { CLEAR_INBOX } from "../../constants/inbox";

export const initialState = {
  teams: {},
  inboxes: {},
  selectedInbox: undefined
};

/*
  {
    teams: {
      "2" : {
        id: 2,
        type: "sss",
        attributes: { }
      }
    },
    inboxes: {
      "team-2" : { // category-category_id
        number: {}, // source
        email_inbox: {}
      },
      "member-1" : {
        number: {},
        email_inbox: {}
      }
    }
  }
*/

export const inboxesReducer = createSlice({
  initialState,
  name: "inboxes",
  reducers: {
    updateInboxes: (state, action) => {
      const { category, category_id: categoryId, data, source } = action.payload;

      state.inboxes[`${category}-${categoryId}`] = state.inboxes[`${category}-${categoryId}`] || {};
      state.inboxes[`${category}-${categoryId}`][source] = state.inboxes[`${category}-${categoryId}`][source] || {};

      Object.values(data).forEach((value) => {
        state.inboxes[`${category}-${categoryId}`][source][value.id] = value;
      });
    },
    updateTeams: (state, action) => {
      Object.values(action.payload).forEach((value) => {
        state.teams[value.id] = value;
      });
    },
    updateSelectedInbox: (state, action) => {
      state.selectedInbox = action.payload;
    },
    removeInbox: (state, action) => {
      const { category, category_pk: categoryId, source_pk: sourcePk, source } = action.payload;

      const sourceables = state.inboxes[`${category}-${categoryId}`]?.[source];

      if (sourceables?.[sourcePk]) {
        delete state.inboxes[`${category}-${categoryId}`][source][sourcePk];
      }
    }
  },
  extraReducers: {
    [CLEAR_INBOX]: () => {
      return initialState;
    }
  }
});

export const { updateInboxes, updateTeams, updateSelectedInbox, removeInbox } = inboxesReducer.actions;

export default inboxesReducer.reducer;
