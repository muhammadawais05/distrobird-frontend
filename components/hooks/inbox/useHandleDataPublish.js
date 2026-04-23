import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useState, useEffect } from "react";

import { normalizeData } from "../../../lib/object";
import usePubnubCallback from "../pubnub/usePubnubCallback";
import showContactEvent from "../../../actions/contactEvents/showContactEvent";
import showConversation from "../../../actions/conversations/showConversation";
import useFullHandleConversationData from "./conversations/useFullHandleConversationData";
import useFullHandleContactEventData from "./contactEvents/useFullHandleContactEventData";

// NOTE: This hook should be called once in the app.
// NOTE: Rather than checking on the frontend if conversation or contact events are valid
// NOTE: One could just make a request with the params on the page and the published ids
const useHandleDataPublish = ({
  member,
  online,
  filterTags,
  selectedInbox,
  conversations,
  conversationMeta,
  conversationsParams,
  selectedConversationId
}) => {
  const dispatch = useDispatch();

  const [publishedData, setPublishedData] = useState();

  const { onFullConversationData, canInsertConversation, hasRightTags } = useFullHandleConversationData({
    filterTags,
    conversations,
    selectedInbox,
    conversationMeta,
    conversationsParams,
    memberId: member?.id
  });

  const { onFullContactEventData, canInsertContactEvent } = useFullHandleContactEventData({ selectedConversationId });

  // NOTE: handle published data
  useEffect(() => {
    console.log("published data", publishedData);
    if (publishedData && online) {
      const { action, payload: data } = publishedData;
      const payload = normalizeData({ data });

      setPublishedData();

      const promiseAry = [Promise.resolve({}), Promise.resolve({})];

      if (payload.conversation) {
        const publishedConversation = Object.values(payload.conversation)[0];
        const tagIds = Object.values(payload.contact_event_tag || {}).map((item) => item.attributes.tag_id.toString());

        if (canInsertConversation(publishedConversation, action) && hasRightTags(tagIds))
          promiseAry[0] = dispatch(showConversation({ id: publishedConversation.id }));
      }

      if (payload.contact_event) {
        const publishedContactEvent = Object.values(payload.contact_event)[0];
        if (canInsertContactEvent(publishedContactEvent))
          promiseAry[1] = dispatch(showContactEvent({ id: publishedContactEvent.id }));
      }

      // NOTE: both calls in promiseAry must succeed for this to continue
      Promise.all(promiseAry).then(([conversationRes, contactEventRes]) => {
        onFullConversationData({ action, payload: conversationRes });
        onFullContactEventData(contactEventRes);
      });
    }
  }, [
    online,
    dispatch,
    hasRightTags,
    publishedData,
    canInsertContactEvent,
    canInsertConversation,
    onFullConversationData,
    onFullContactEventData
  ]);

  usePubnubCallback({
    callback: setPublishedData,
    callbackKey: member ? `${member.attributes.channel_name}-new-events` : undefined
  });

  return null;
};

useHandleDataPublish.defaultProps = {
  member: undefined,
  selectedInbox: undefined,
  selectedConversationId: undefined
};

useHandleDataPublish.propTypes = {
  online: PropTypes.bool.isRequired,
  member: PropTypes.instanceOf(Object),
  selectedConversationId: PropTypes.string,
  selectedInbox: PropTypes.instanceOf(Object),
  filterTags: PropTypes.instanceOf(Object).isRequired,
  conversations: PropTypes.instanceOf(Object).isRequired,
  conversationMeta: PropTypes.instanceOf(Object).isRequired,
  contactEventParams: PropTypes.instanceOf(Object).isRequired, // NOTE: this isn't passed from outside. Using useSelector directly in the component
  conversationsParams: PropTypes.instanceOf(Object).isRequired
};

export default useHandleDataPublish;
