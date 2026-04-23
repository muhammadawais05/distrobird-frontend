import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useCallback } from "react";

import getModel from "../../../../config/modelMap";
import { combineResourceObjects } from "../../../../lib/object";
import { updateContactEvents } from "../../../../reducers/inbox/contactEventsReducer";

const useFullHandleContactEventData = ({ selectedConversationId }) => {
  const dispatch = useDispatch();

  const [data, setData] = useState();

  const contactEventParams = useSelector((state) => state.contactEvents.params);

  // TODO do I need to update inbox? might need to put inbox in redux

  const isValidConversation = useCallback(
    (contactEvent) => selectedConversationId === contactEvent.attributes.conversation_id.toString(),
    [selectedConversationId]
  );

  // NOTE: eventable_type -- blank, all or array (['email', 'sms'])
  const isValidEventType = useCallback(
    (publishedContactEvent) =>
      !contactEventParams.eventable_type ||
      contactEventParams.eventable_type === "all" ||
      contactEventParams.eventable_type.some(
        (eventType) => getModel(eventType) === publishedContactEvent.attributes.eventable_type
      ),
    [contactEventParams.eventable_type]
  );

  // NOTE: status -- blank, all or array (['draft'])
  const isValidEventStatus = useCallback(
    (publishedContactEvent) =>
      !contactEventParams.eventable_type ||
      contactEventParams.eventable_type === "all" ||
      contactEventParams.eventable_type.some(
        (eventType) => getModel(eventType) === publishedContactEvent.attributes.eventable_type
      ),
    [contactEventParams.eventable_type]
  );

  const canInsertContactEvent = useCallback(
    (publishedContactEvent) =>
      isValidConversation(publishedContactEvent) &&
      isValidEventType(publishedContactEvent) &&
      isValidEventStatus(publishedContactEvent),
    [isValidConversation, isValidEventStatus, isValidEventType]
  );

  const afterShowContactEvent = useCallback(
    (res) => {
      console.log("afterShowContactEvent res", res);
      if (!res.contact_event) return;

      const publishedContactEvent = Object.values(res.contact_event)[0];

      // NOTE: To optimize, we could add trimming to top items when inserting at the bottom. It has too many edge cases so virtualizing is probably better.
      // NOTE: Since we don't update cursor, user will refetch displayed email on scroll. We could track the IDs and exclude in subsequents queries.
      if (canInsertContactEvent(publishedContactEvent)) {
        dispatch((anotherDispatch, getState) => {
          // NOTE: Email data is fetched in two phases. First when contact events are fetched and when you click into an email.
          // NOTE: It's possible that the email might already be clicked and this event will wipe off any existing data.
          const combinedRes = { ...res };
          if (combinedRes.email) {
            const existingEmails = getState().contactEvents.email;
            if (existingEmails) combinedRes.email = combineResourceObjects(existingEmails, combinedRes.email);
          }

          anotherDispatch(updateContactEvents(combinedRes));
        });
      }
    },
    [dispatch, canInsertContactEvent]
  );

  useEffect(() => {
    if (data) {
      setData();

      afterShowContactEvent(data);
    }
  }, [data, afterShowContactEvent]);

  return { onFullContactEventData: setData, canInsertContactEvent };
};

useFullHandleContactEventData.defaultProps = {
  selectedConversationId: undefined
};

useFullHandleContactEventData.propTypes = {
  selectedConversationId: PropTypes.string
};

export default useFullHandleContactEventData;
