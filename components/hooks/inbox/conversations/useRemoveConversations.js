import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useEffect, useState, useCallback } from "react";

import {
  replaceContactEvents,
  initialState as INITIAL_CONTACT_EVENTS_STATE
} from "../../../../reducers/inbox/contactEventsReducer";
import usePubnubCallback from "../../pubnub/usePubnubCallback";
import { replaceConversations } from "../../../../reducers/inbox/conversationsReducer";

// NOTE: if filter_by is a conversation status and different from the conversation status, proceed.
const isDifferentConversationStatus = (filterBy, conversation) => filterBy !== conversation.attributes.status;

const isAssignedFilter = (filterBy, conversation) => filterBy === "assigned" && !conversation.attributes.member_id;

const isUnassignedFilter = (filterBy, conversation) => filterBy === "unassigned" && !!conversation.attributes.member_id;

const useHandleConversationStatusChanged = ({ auth, removeCheckedIds }) => {
  const dispatch = useDispatch();

  const [data, setData] = useState();

  // NOTE: Though it isn't necessary, you could also check the selected inbox against each conversation to optimize this a little
  const removeStatusChangedConversations = useCallback(
    (archivedConversations, removeSelected = false) => {
      dispatch((newDispatch, getState) => {
        const { selectedConversation, conversation: conversations, params } = getState().conversations;

        if (Object.keys(conversations).length === 0) return;

        const idsToUncheck = [];
        let shouldRemoveSelected = false;
        const state = { conversation: { ...conversations } };

        archivedConversations.forEach((conversation) => {
          if (
            state.conversation[conversation.id] &&
            (removeSelected || selectedConversation?.id !== conversation.id) &&
            (isAssignedFilter(params.filter_by, conversation) ||
              isUnassignedFilter(params.filter_by, conversation) ||
              isDifferentConversationStatus(params.filter_by, conversation))
          ) {
            idsToUncheck.push(conversation.id);
            delete state.conversation[conversation.id];
            shouldRemoveSelected =
              shouldRemoveSelected || (removeSelected && selectedConversation?.id === conversation.id);
          }
        });

        if (shouldRemoveSelected) {
          state.selectedConversation = null;
          newDispatch(replaceContactEvents({ ...INITIAL_CONTACT_EVENTS_STATE, loading: false }));
        }

        newDispatch(replaceConversations(state));

        if (idsToUncheck.length) removeCheckedIds(idsToUncheck);
      });
    },
    [dispatch, removeCheckedIds]
  );

  useEffect(() => {
    if (data) {
      setData();
      // NOTE: dont remove selectedConversation if payload is from publishes. While the conversation status is different,
      // NOTE: there is no real issue with leaving the conversation on the page.
      removeStatusChangedConversations(data.payload.data, data.removeSelected);
    }
  }, [data, removeStatusChangedConversations]);

  usePubnubCallback({
    callback: setData,
    callbackKey: `${auth.member?.attributes?.channel_name}-conversations-remove-conversations`
  });

  return { removeStatusChangedConversations: setData };
};

useHandleConversationStatusChanged.propTypes = {
  removeCheckedIds: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default useHandleConversationStatusChanged;
