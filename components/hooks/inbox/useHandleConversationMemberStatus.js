import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useCallback } from "react";

import { normalizeData, omitObjectKey } from "../../../lib/object";
import { updateConversations } from "../../../reducers/inbox/conversationsReducer";
import { replaceContactEvents, updateContactEvents } from "../../../reducers/inbox/contactEventsReducer";
import destroyContactEventMemberStatuses from "../../../actions/contactEventMemberStatuses/destroyContactEventMemberStatuses";

const emptyObject = {};

const useHandleConversationMemberStatus = ({ conversationId }) => {
  const dispatch = useDispatch();

  const [data, setData] = useState();

  const contactEvents = useSelector((state) => state.contactEvents.contact_event);

  // NOTE: contactEventMemberStatuses can be undefined or an object {}
  const contactEventMemberStatuses =
    useSelector((state) => state.contactEvents.contact_event_member_status) || emptyObject;

  const removeMemberStatusInContactEvents = useCallback(
    (payload) => {
      const updatedcontactEvents = payload.contact_event_member_status_ids.reduce((acc, id) => {
        if (
          contactEventMemberStatuses[id] &&
          contactEvents[contactEventMemberStatuses[id].attributes.contact_event_id]
        ) {
          const ce = contactEvents[contactEventMemberStatuses[id].attributes.contact_event_id];
          acc[id] = { ...ce, attributes: { ...ce.attributes, contact_event_member_status_id: null } };
        }
        return acc;
      }, {});
      dispatch(updateContactEvents({ contact_event: updatedcontactEvents }));
    },
    [contactEventMemberStatuses, dispatch, contactEvents]
  );

  const removeContactEventMemberStatuses = useCallback(
    (payload) => {
      if (
        conversationId === payload.conversation_id.toString() &&
        payload.contact_event_member_status_ids.some((id) => contactEventMemberStatuses[id])
      ) {
        removeMemberStatusInContactEvents(payload);
        dispatch(
          replaceContactEvents({
            contact_event_member_status: omitObjectKey(
              contactEventMemberStatuses,
              payload.contact_event_member_status_ids
            )
          })
        );
      }
    },
    [conversationId, contactEventMemberStatuses, dispatch, removeMemberStatusInContactEvents]
  );

  const updateConversationEventMemberStatuses = useCallback(
    (payload) => {
      const res = normalizeData(payload.data);
      if (res.conversation_member_status)
        dispatch(updateConversations({ conversation_member_status: res.conversation_member_status }));
    },
    [dispatch]
  );

  useEffect(() => {
    if (data) {
      const { action, payload } = data;
      setData();
      if (action === "update") {
        removeContactEventMemberStatuses(payload);
        updateConversationEventMemberStatuses(payload);
      }
    }
  }, [data, updateConversationEventMemberStatuses, removeContactEventMemberStatuses]);

  const onDestroyContactEventMemberStatuses = useCallback(
    (keys) => {
      return dispatch(destroyContactEventMemberStatuses(keys))
        .then((res) => {
          setData({
            action: "update",
            payload: {
              data: res,
              conversation_id: conversationId,
              contact_event_member_status_ids: keys
            }
          });
        })
        .catch();
    },
    [conversationId, dispatch]
  );

  return {
    contactEventMemberStatuses,
    onDestroyContactEventMemberStatuses,
    onConversationMemberStatusData: setData
  };
};

useHandleConversationMemberStatus.defaultProps = {
  conversationId: undefined
};

useHandleConversationMemberStatus.propTypes = {
  conversationId: PropTypes.string
};

export default useHandleConversationMemberStatus;
