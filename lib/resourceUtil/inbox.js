import dayjs from "dayjs";
import pluralize from "pluralize";

import { getImageOrIcon } from "./people";
import {
  updateContactEvents,
  replaceContactEvents,
  initialState as INITIAL_CONTACT_EVENTS_STATE
} from "../../reducers/inbox/contactEventsReducer";
import getModel, { getModelName } from "../../config/modelMap";
import { updateConversations } from "../../reducers/inbox/conversationsReducer";
import updateStoreAssignables from "../../actions/assignables/updateStoreAssignables";

// todo move this to a general config file or something
const DISTROBIRD_REDUX_STORE = "DISTROBIRD_REDUX_STORE";

export const COMMENTS_PER_PAGE = 2; // todo update

const dspth = (func) => window[DISTROBIRD_REDUX_STORE].dispatch(func);

const dispatchUpdateContactEvents = (data) => dspth(updateContactEvents(data));

const dispatchReplaceContactEvents = (data) => dspth(replaceContactEvents(data));

const dispatchUpdateConversations = (data) => dspth(updateConversations(data));

const dispatchUpdateStoreAssignables = (data) => dspth(updateStoreAssignables(data));

export const getContact = (conversation, person, siteVisitor) => {
  // todo
  // console.log(
  //   getModelName(conversation.attributes.contactable_type),
  //   "getModelName(conversation.attributes.contactable_type)"
  // );
  const contactableType = getModelName(conversation.attributes.contactable_type);

  if (contactableType === "person") return person[conversation.attributes.contactable_id];

  if (contactableType === "site_visitor") return siteVisitor[conversation.attributes.contactable_id];

  return undefined;
};

export const setContactEventLoadingFalse = () => dispatchUpdateContactEvents({ loading: false });

// NOTE:
// 1. contactEventIds is blank and reslength < perPage, then set both cursors to null
// The items below can include otherCursor...
// 2. contactEventIds is present and reslength < perPage, then set cursor direction to null
// 3. reslength == perPage, then find cursor for specific direction
const getCursors = (direction, contactEventIds, reslength, cursor, otherCursor) => {
  const perPage = INITIAL_CONTACT_EVENTS_STATE.params.per_page;

  if (!contactEventIds.length && reslength < perPage) return { cursorStart: null, cursorEnd: null };

  const obj = {};
  if (contactEventIds.length && cursor !== undefined) {
    obj[[direction === "oldest" ? "cursorStart" : "cursorEnd"]] = reslength < perPage ? null : cursor;
  }
  if (otherCursor) obj[[direction === "oldest" ? "cursorEnd" : "cursorStart"]] = otherCursor;
  return obj;
};

// -2. have to be on inbox page!! ------------------------------------------------------------- Not an issue since the callback hook wont register on any other page
// -1. has to match filters or tags...how do I know this?
// 1. I know response
// 2. direction.. not sure... depends on the date of contact event??
// 4. what is contactEventIDs
// 5. what is contactEvents

// -- update cursors on insert
// check if inserting object to top or bottom shifts page

export const insertContactEventData = (
  response,
  direction,
  conversationId,
  contactEventIds = [],
  contactEvents = undefined
) => {
  if (response.member) dispatchUpdateStoreAssignables({ members: response.member });

  const conversation = response.conversation && Object.values(response.conversation)[0];
  if (conversationId !== conversation?.id) return; // TODO this check should not be here anymore??

  let otherCursor;
  let slicedContactEvents;
  let contactEventData = {};
  const resLength = Object.keys(response.contact_event || {}).length;

  if (response.contact_event) {
    const contactEventsLength = contactEventIds.length;
    const keepLength = 40 - resLength; // NOTE: Ideally we want to chop off data that wouldn't be rendered by the virtualizer

    // todo is this causing the email expansion error??
    if (contactEventsLength < keepLength) {
      contactEventData = response;
    } else {
      console.log("chop off");

      let stopIndex;
      let startIndex;

      const { contact_event, ...rest } = response;
      contactEventData = { ...rest };
      slicedContactEvents = { contact_event: { ...contact_event } };

      if (direction === "oldest") {
        stopIndex = 0;
        startIndex = keepLength - 1;
        otherCursor = contactEventIds[startIndex];
      } else {
        startIndex = contactEventsLength - 1;
        stopIndex = contactEventsLength - keepLength;
        otherCursor = contactEventIds[stopIndex];
      }

      for (let i = startIndex; i >= stopIndex; i -= 1) {
        slicedContactEvents.contact_event[contactEventIds[i]] = contactEvents[contactEventIds[i]];
      }
    }
  }

  contactEventData = {
    ...contactEventData,
    ...getCursors(direction, contactEventIds, resLength, response.meta.cursor, otherCursor)
    // limitDate: response.meta.limit_date,
    // limitReached: !!response.meta.limit_reached
  };

  // TODO: add back console.log("contactEventData", contactEventData);
  if (slicedContactEvents) {
    dispatchUpdateContactEvents(contactEventData);
    dispatchReplaceContactEvents({ ...slicedContactEvents, loading: false });
  } else dispatchUpdateContactEvents({ ...contactEventData, loading: false });
};

// TODO add conversation check here though don't think it's important??/ .. since data is from backend.. though timing issue?
// TODO: NOTE: we should probably do this when updating an existing object ........... update this note... should I put it here? this is a generic.. for bulk and single
// so maybe dont put here
// TODO: should be doing an inbox check here first... dont think so since hook does
export const insertConversationData = (response) => {
  if (response.member || response.team) {
    const assignablesObj = {};
    if (response.team) assignablesObj.teams = response.team;
    if (response.member) assignablesObj.members = response.member;
    dispatchUpdateStoreAssignables(assignablesObj);
  }
  dispatchUpdateConversations(response);
};

export const getNumberForTag = (number, data) => {
  if (!number) return undefined;

  let obj;
  if (number.attributes.assignable_type === getModel("team")) {
    obj = data.team?.[number.attributes.assignable_id];
  } else {
    obj = data.member?.[number.attributes.assignable_id];
  }
  if (!obj) return undefined;

  return {
    id: number.id,
    name: `${obj.attributes.name} - ${number.attributes.source}`
  };
};

export const getEmailForTag = (emailInboxAssignable, data) => {
  if (!emailInboxAssignable) return undefined;

  let obj;
  if (emailInboxAssignable.attributes.assignable_type === getModel("team")) {
    obj = data.team?.[emailInboxAssignable.attributes.assignable_id];
  } else {
    obj = data.member?.[emailInboxAssignable.attributes.assignable_id];
  }
  if (!obj) return undefined;

  return {
    id: emailInboxAssignable.id,
    name: `${obj.attributes.name} - ${emailInboxAssignable.attributes.source}`
  };
};

export const getCommentImageOrIcon = (userAttributes) => {
  return getImageOrIcon(
    {
      initial: userAttributes.name[0],
      colorCode: userAttributes.color_code,
      imageUrl: userAttributes.profile_picture_thumbnail
    },
    "comment-sender-avatar",
    "comment-sender-avatar avatar-placeholder"
  );
};

export const formatEmailBlockDate = (date) => {
  if (!date) return null;

  const date2 = dayjs(date);
  const diff = dayjs().diff(date2, "year");
  return diff ? `${diff}${pluralize("yr", diff)} ago` : date2.format("MMM D");
};

export const buildParticipantObj = (emailParticipantIds, emailParticipant) => {
  const obj = { to: [], cc: [], bcc: [], replyTo: [], sentFrom: [] };
  emailParticipantIds.forEach((pid) => {
    const participant = emailParticipant[pid];
    switch (participant.attributes.participant_type) {
      case "to":
        obj.to.push(participant);
        break;
      case "cc":
        obj.cc.push(participant);
        break;
      case "bcc":
        obj.bcc.push(participant);
        break;
      case "reply_to":
        obj.replyTo.push(participant);
        break;
      case "sent_from":
        obj.sentFrom.push(participant);
        break;
      default:
        break;
    }
  });
  return obj;
};

// NOTE: no longer use this since the publish event handles inserting data into page
// TODO add conversation check here though don't think it's important??/ . since data is from backend.. though timing issue?
// TODO: NOTE: we should probably do this when updating an existing object ........... update this note. only singles should be checking for time
// so maybe dont put here
// const dispatchComposeConversation = (response, conversation, contactEvent, event, eventableKey) => {
//   const contactableKey = getModelName(conversation.attributes.contactable_type);
//   dispatchUpdateConversations({
//     [eventableKey]: { [event.id]: event },
//     conversation: { [conversation.id]: conversation },
//     contact_event: { [contactEvent.id]: contactEvent },
//     [contactableKey]: {
//       [conversation.attributes.contactable_id]: response[contactableKey][conversation.attributes.contactable_id]
//     }
//   });
// };

// NOTE: no longer use this since the publish event handles inserting data into page
// export const insertComposeResponse = (
//   response, // sms/email/web_chat, person/site_visitor, conversation, member, contact_event;
//   auth,
//   selectedInbox,
//   conversationFilterBy,
//   selectedConversationId
// ) => {
//   if (response.member) dispatchUpdateStoreAssignables({ members: response.member });
//   if (!selectedInbox) return;

//    NOTE: multi-conversation doesn't apply to email. Email should always have 1 conversation.
//   let event;
//   let contactEvent;
//   let eventableKey;

//   Object.values(response.conversation).forEach((conv) => {
//     contactEvent = response.contact_event[conv.attributes.last_contact_event_id];
//     eventableKey = getModelName(contactEvent.attributes.eventable_type);
//     event = response[eventableKey][contactEvent.attributes.eventable_id];

//     // This can be true only once.
//     if (conv.id === selectedConversationId) {
//       dispatchComposeConversation(response, conv, contactEvent, event, eventableKey);
//       dispatchUpdateContactEvents({
//         [eventableKey]: { [event.id]: event },
//         contact_event: { [contactEvent.id]: contactEvent }
//       });
//     } else if (
//       // NOTE: we need to determine if the filter on the page matches the conversation and
//       // NOTE: if the member is viewing an inbox that matches the conversation's
//       conv.attributes.status === conversationFilterBy &&
//       ((selectedInbox.type === "for_mentioned_conversations" &&
//         response.meta?.mentioned_conversations?.[parseInt(conv.id, 10)]) ||
//         (selectedInbox.type === "for_assigned_conversations" && conv.attributes.member_id === auth.member.id) ||
//         (selectedInbox.type === "for_source_conversations" &&
//           parseInt(selectedInbox.source_id, 10) === conv.attributes.sourceable_id &&
//           getModelName(conv.attributes.sourceable_type) === selectedInbox.source))
//     ) {
//       dispatchComposeConversation(response, conv, contactEvent, event, eventableKey);
//     }
//   });
// };
