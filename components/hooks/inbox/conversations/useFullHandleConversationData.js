import dayjs from "dayjs";
import PropTypes from "prop-types";
import { useCallback, useEffect, useState } from "react";

import { insertConversationData } from "../../../../lib/resourceUtil/inbox";

const useFullHandleConversationData = ({
  memberId,
  filterTags,
  selectedInbox,
  conversations,
  conversationMeta,
  conversationsParams
}) => {
  const [data, setData] = useState();

  const hasRightTags = useCallback(
    (tagIds) => Object.keys(filterTags).length === 0 || tagIds.some((tagId) => !!filterTags[tagId]),
    [filterTags]
  );

  // NOTE: for_mentioned_conversations
  // NOTE: for_assigned_conversations -- assignable_type (Core::Member, Core::Team), assignable_id (1, 2)
  // NOTE: for_source_conversations -- assignable_type (Core::Member, Core::Team), assignable_id (1, 2), sourceable_type (Messaging:Number, Messaging::EmailInbox), sourceable_id (1, 2, 3)
  const isValidInbox = useCallback(
    (publishedConversation, action) =>
      (selectedInbox.type === "for_mentioned_conversations" && action.includes("mentioned")) ||
      (selectedInbox.type === "for_assigned_conversations" &&
        memberId &&
        memberId === publishedConversation.attributes.member_id?.toString()) ||
      (selectedInbox.type === "for_source_conversations" &&
        selectedInbox.assignable_id === publishedConversation.attributes.assignable_id.toString() &&
        selectedInbox.assignable_type === publishedConversation.attributes.assignable_type &&
        selectedInbox.sourceable_id === publishedConversation.attributes.sourceable_id.toString() &&
        selectedInbox.sourceable_type === publishedConversation.attributes.sourceable_type),

    [memberId, selectedInbox]
  );

  const isValidConversationFilter = useCallback(
    (publishedConversation) =>
      (conversationsParams.filter_by === "assigned" && publishedConversation.attributes.member_id) ||
      (conversationsParams.filter_by === "unassigned" && !publishedConversation.attributes.member_id) ||
      conversationsParams.filter_by === publishedConversation.attributes.status,
    [conversationsParams.filter_by]
  );

  const canInsertConversation = useCallback(
    (publishedConversation, action) =>
      isValidInbox(publishedConversation, action) && isValidConversationFilter(publishedConversation),
    [isValidConversationFilter, isValidInbox]
  );

  const afterShowConversation = useCallback(
    (res, action) => {
      console.log("afterShowConversation res", res);
      if (!res.conversation) return;

      const publishedConversation = Object.values(res.conversation)[0];

      if (!(canInsertConversation(publishedConversation, action) && hasRightTags(Object.keys(res.tag || {})))) return;

      const conversation = conversations[publishedConversation.id];

      if (conversation) {
        if (
          dayjs(conversation.attributes.last_contact_event_at).isBefore(
            publishedConversation.attributes.last_contact_event_at
          )
        )
          insertConversationData(res);
      } else {
        const isValidDate = () => {
          const lastFetchedConvEventDate = dayjs(conversationMeta.date_cursor);
          const publistConvLastEventDate = dayjs(publishedConversation.attributes.last_contact_event_at);

          if (conversationsParams.order_by === "newest") {
            if (
              publistConvLastEventDate.isAfter(lastFetchedConvEventDate) ||
              (publistConvLastEventDate.isSame(lastFetchedConvEventDate) &&
                parseInt(publishedConversation.id, 10) > parseInt(conversationMeta.cursor, 10))
            ) {
              return true;
            }
          }
          // oldest & waiting_longest (which also uses oldest sorting)
          else if (
            publistConvLastEventDate.isBefore(lastFetchedConvEventDate) ||
            (publistConvLastEventDate.isSame(lastFetchedConvEventDate) &&
              parseInt(publishedConversation.id, 10) > parseInt(conversationMeta.cursor, 10))
          ) {
            return true;
          }

          return false;
        };

        // NOTE: cursor 3 states. "" initial state when there is no data on page, null when there is no more data, a date string.
        if (!conversationMeta.cursor || isValidDate()) insertConversationData(res);
      }
    },
    [canInsertConversation, hasRightTags, conversations, conversationMeta, conversationsParams.order_by]
  );

  useEffect(() => {
    if (data) {
      const { action, payload } = data;

      setData();

      afterShowConversation(payload, action);
    }
  }, [afterShowConversation, data]);

  return { onFullConversationData: setData, canInsertConversation, hasRightTags };
};

useFullHandleConversationData.defaultProps = {
  selectedInbox: undefined
};

useFullHandleConversationData.propTypes = {
  selectedInbox: PropTypes.instanceOf(Object)
};

export default useFullHandleConversationData;
