import { createSlice } from "@reduxjs/toolkit";

import { CLEAR_INBOX } from "../../constants/inbox";

export const defaultConversationsParams = { per_page: 10, order_by: "newest", filter_by: "active" };

export const initialState = {
  path: "",
  loading: true, // todo should this be true? i belive so.. since the page starts in loading state..
  filterTags: {},
  conversation: {},
  params: defaultConversationsParams,
  meta: { cursor: "", date_cursor: "" },
  selectedConversation: null // NOTE: use null as default prop value
};

export const conversationsReducer = createSlice({
  initialState,
  name: "conversations",
  reducers: {
    updateConversations: (state, action) => {
      const {
        sms,
        tag,
        meta,
        email,
        person, // todo remove?
        loading,
        conversation,
        contact_event: contactEvents,
        email_participant: emailParticipants,
        conversation_member_status: conversationMemberStatuses
      } = action.payload; // todo remove person?

      // todo this structure defeats the purpose of immer??
      if (emailParticipants)
        state.email_participant = {
          ...(state.email_participant || {}),
          ...emailParticipants
        };
      if (sms) state.sms = { ...(state.sms || {}), ...sms };
      if (tag) state.tag = { ...(state.tag || {}), ...tag };
      if (email) state.email = { ...(state.email || {}), ...email };
      if (meta) state.meta = meta;
      if (loading !== undefined) state.loading = loading;
      if (contactEvents)
        state.contact_event = {
          ...(state.contact_event || {}),
          ...contactEvents
        };

      if (conversationMemberStatuses)
        state.conversation_member_status = {
          ...(state.conversation_member_status || {}),
          ...conversationMemberStatuses
        };

      if (conversation)
        Object.values(conversation).forEach((value) => {
          state.conversation[value.id] = value;
        });

      // todo remove person?
      if (person) state.person = { ...(state.person || {}), ...person }; // todo should I rename this resource so it can support person/site visitor

      // Object.values(person).forEach(value => {
      //   state.person[value.id] = value;
      // });
    },
    // TODO merge code with update conversations ... or set conversation to null and then {}????
    // TODO I dont need all these destructure items in replace flow.. remove some
    replaceConversations: (state, action) => {
      const {
        sms,
        tag,
        path,
        meta,
        email,
        person,
        params,
        loading,
        filterTags,
        conversation,
        selectedConversation,
        contact_event: contactEvents,
        conversation_member_status: conversationMemberStatuses
      } = action.payload;

      if (sms) state.sms = sms;
      if (path) state.path = path;

      if (tag) state.tag = tag;

      if (meta) state.meta = meta;
      if (email) state.email = email;
      if (params) state.params = params;
      if (person) state.person = person;
      if (filterTags) state.filterTags = filterTags;
      if (loading !== undefined) state.loading = loading;
      if (conversation) state.conversation = conversation;
      if (contactEvents) state.contact_event = contactEvents;
      if (selectedConversation !== undefined) state.selectedConversation = selectedConversation;
      if (conversationMemberStatuses) state.conversation_member_status = conversationMemberStatuses;
    }
  },
  extraReducers: {
    [CLEAR_INBOX]: () => {
      return initialState;
    }
  }
});

export const { updateConversations, replaceConversations } = conversationsReducer.actions;

export default conversationsReducer.reducer;
