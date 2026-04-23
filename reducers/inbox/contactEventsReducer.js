import { createSlice } from "@reduxjs/toolkit";

import { CLEAR_INBOX } from "../../constants/inbox";
import { sortByEmailPreviousEmailsCountAsc } from "../../lib/sorts";

// NOTE: all these specific initial state values matter
export const initialState = {
  path: "",
  loading: true, // todo should this be true
  // NOTE: this shouldn't be undefined or null as null is used to determine start reached and undefined is used to determine if state can update
  cursorStart: "",
  // NOTE: This can be initialized to null so we don't attempt to fetch more "new" data on initial load
  cursorEnd: null,
  tabName: "About",
  showStats: false,
  contact_event: {},
  openSlideout: false,
  // limitDate: null,
  // limitReached: false,
  // NOTE: initial direction should be oldest since you will be fetching newest first
  params: { per_page: 10, direction: "oldest" }
};

// NOTE: typecast the cursor to string to keep consistent proptype
const getCursor = (cursor) => (cursor === null ? cursor : cursor.toString());

// NOTE: Sort the emails from oldest to newest.
// NOTE: Since emails have been sorted by previous_emails_count, grouping by thread_id should make the emails sorted within each thread
const getEmailThreadObject = (emails) => {
  return Object.values(emails)
    .sort(sortByEmailPreviousEmailsCountAsc)
    .reduce((obj, email) => {
      if (!email.attributes.thread_id) return obj;

      if (!obj[email.attributes.thread_id]) obj[email.attributes.thread_id] = [];

      obj[email.attributes.thread_id].push(email.id);
      return obj;
    }, {});
};

export const contactEventsReducer = createSlice({
  initialState,
  name: "contactEvents",
  reducers: {
    updateContactEvents: (state, action) => {
      const {
        sms,
        tag,
        email,
        person,
        loading,
        cursorEnd,
        cursorStart,
        // limitDate,
        // limitReached,
        clearbit_data: clearbitData,
        contact_event: contactEvents,
        contact_event_tag: contactEventTags,
        email_participant: emailParticipants,
        contact_event_member_status: contactEventMemberStatuses
      } = action.payload;

      console.log("action.payload", action.payload);
      if (emailParticipants)
        state.email_participant = {
          ...(state.email_participant || {}),
          ...emailParticipants
        };
      if (sms) state.sms = { ...(state.sms || {}), ...sms };
      if (tag) state.tag = { ...(state.tag || {}), ...tag };
      if (email) {
        const combinedEmails = { ...(state.email || {}), ...email };
        state.email = combinedEmails;
        state.threads = getEmailThreadObject(combinedEmails);
      }

      if (loading !== undefined) state.loading = loading;
      if (cursorEnd !== undefined) state.cursorEnd = getCursor(cursorEnd);
      if (cursorStart !== undefined) state.cursorStart = getCursor(cursorStart);

      // todo remove person, clearbit_data?? .. should I rename person as resource so it can support person/site visitor
      // todo is person supposed to come from conversations reducer instead??? even if I fetch in contact events, send to conversations reducer??
      if (person) state.person = person;
      if (clearbitData) state.clearbit_data = clearbitData;

      if (contactEvents)
        Object.values(contactEvents).forEach((value) => {
          state.contact_event[value.id] = value;
        });

      if (contactEventTags)
        state.contact_event_tag = {
          ...(state.contact_event_tag || {}),
          ...contactEventTags
        };

      if (contactEventMemberStatuses)
        state.contact_event_member_status = {
          ...(state.contact_event_member_status || {}),
          ...contactEventMemberStatuses
        };

      // if (limitDate !== undefined) state.limitDate = limitDate;
      // if (limitReached !== undefined) state.limitReached = limitReached;
    },
    replaceContactEvents: (state, action) => {
      const {
        path,
        params,
        tabName,
        loading,
        showStats,
        cursorEnd,
        cursorStart,
        openSlideout,
        // limitDate,
        // limitReached,
        contact_event: contactEvents,
        contact_event_member_status: contactEventMemberStatuses
      } = action.payload;

      if (path) state.path = path;
      if (params) state.params = params;

      if (tabName) state.tabName = tabName;
      if (showStats !== undefined) state.showStats = showStats;
      if (openSlideout !== undefined) state.openSlideout = openSlideout;

      if (loading !== undefined) state.loading = loading;
      if (cursorEnd !== undefined) state.cursorEnd = getCursor(cursorEnd);
      if (cursorStart !== undefined) state.cursorStart = getCursor(cursorStart);
      if (contactEventMemberStatuses !== undefined) state.contact_event_member_status = contactEventMemberStatuses;

      // if (limitDate !== undefined) state.limitDate = limitDate;
      // if (limitReached !== undefined) state.limitReached = limitReached;

      // NOTE: whenever we replace the contact_event, we need to dump any existing associated objects if contact event is empty
      if (contactEvents) {
        state.contact_event = contactEvents;
        if (!Object.keys(contactEvents).length) {
          state.sms = undefined;
          state.tag = undefined;
          state.email = undefined;
          state.person = undefined; // TODO: this might go away from above and here
          state.threads = undefined;
          state.clearbit_data = undefined; // TODO: this might go away from above and here
          state.email_participant = undefined;
          state.contact_event_tag = undefined;
          state.contact_event_member_status = undefined;
        }
      }
    }
  },
  extraReducers: {
    [CLEAR_INBOX]: () => {
      return initialState;
    }
  }
});

export const { replaceContactEvents, updateContactEvents } = contactEventsReducer.actions;

export default contactEventsReducer.reducer;
