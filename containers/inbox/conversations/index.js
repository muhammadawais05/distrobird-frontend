import PropTypes from "prop-types";
import { useEffect, useCallback } from "react";
import { connect, useDispatch } from "react-redux";

import Order from "./order";
import TagsFilter from "./tagsFilter";
import getPath from "../../../config/url";
import Conversation from "./conversation";
import {
  replaceContactEvents,
  initialState as INITIAL_CONTACT_EVENTS_STATE
} from "../../../reducers/inbox/contactEventsReducer";
import { stringifyUrlAndParams } from "../../../lib/object";
import InboxVirtuoso from "../../../components/infiniteLoader/inbox";
import RowSkeleton from "../../../components/skeletons/inbox/conversation";
import getConversations from "../../../actions/conversations/getConversations";
import usePubnubCallback from "../../../components/hooks/pubnub/usePubnubCallback";
import { replaceConversations } from "../../../reducers/inbox/conversationsReducer";
import useHandleDataPublish from "../../../components/hooks/inbox/useHandleDataPublish";
import ConversationNavSkeleton from "../../../components/skeletons/inbox/conversationNav";
import { getContact, setContactEventLoadingFalse } from "../../../lib/resourceUtil/inbox";
import showConversationEvents from "../../../actions/conversations/showConversationEvents";
import useFillConversationData from "../../../components/hooks/inbox/conversations/useFillConversationData";
import useHandleConversationMemberStatus from "../../../components/hooks/inbox/useHandleConversationMemberStatus";
import useLiteHandleContactEventData from "../../../components/hooks/inbox/contactEvents/useLiteHandleContactEventData";
import useLiteHandleConversationData from "../../../components/hooks/inbox/conversations/useLiteHandleConversationData";

const Conversations = ({
  sms,
  tag,
  auth,
  meta,
  path,
  email,
  online,
  person,
  loading,
  selectAll,
  filterTags,
  siteVisitor,
  checkedItems,
  contactEvent,
  selectedInbox,
  conversations,
  conversationIds,
  emailParticipants,
  conversationsParams,
  handleCheckBoxChange,
  selectedConversation,
  conversationMemberStatuses
}) => {
  const dispatch = useDispatch();

  const isReachingEnd = meta.cursor === null;

  const selectedConversationId = selectedConversation?.id;

  const { onLiteConversationData } = useLiteHandleConversationData({ selectedInbox });

  const { onLiteContactEventData } = useLiteHandleContactEventData({ selectedConversationId });
  const { onConversationMemberStatusData } = useHandleConversationMemberStatus({ selectedConversationId });

  usePubnubCallback({
    callback: onConversationMemberStatusData,
    callbackKey: auth.member ? `${auth.member.attributes.channel_name}-conversation-member-statuses` : undefined
  });

  const onCheckBoxChange = useCallback(
    (e) => handleCheckBoxChange(e, conversationIds),
    [conversationIds, handleCheckBoxChange]
  );

  const afterConversationData = useCallback(
    (response, requestInbox) => {
      onLiteConversationData([{ ...response, loading: false }, requestInbox]);
    },
    [onLiteConversationData]
  );

  // NOTE: while we have the cursor info in meta, we use the last conversation's cursor as more data might have been published into the page
  // NOTE: We fallback to meta data only if there is no conversation on the page which can happen if you delete conversations
  const loadMore = useCallback(() => {
    const newParams = { ...conversationsParams };
    if (conversationIds.length) {
      const lastConversationId = conversationIds[conversationIds.length - 1];
      newParams.cursor = lastConversationId;
      newParams.date_cursor = conversations[lastConversationId].attributes.last_contact_event_at;
    } else {
      newParams.cursor = meta.cursor;
      newParams.date_cursor = meta.date_cursor;
    }

    dispatch(replaceConversations({ loading: true, params: newParams }));
    dispatch(getConversations(stringifyUrlAndParams(path, newParams))).then((res) =>
      afterConversationData(res, selectedInbox)
    );
  }, [conversationIds, conversationsParams, conversations, dispatch, path, afterConversationData, selectedInbox, meta]);

  useFillConversationData({ loading, loadMore, isReachingEnd, conversationIds });

  useHandleDataPublish({
    online,
    filterTags,
    conversations,
    selectedInbox,
    conversationsParams,
    member: auth.member,
    selectedConversationId,
    conversationMeta: meta
  });

  const renderConversationRow = useCallback(
    (index) => {
      const conversation = conversations[conversationIds[index]];

      return (
        <Conversation
          sms={sms}
          tag={tag}
          auth={auth}
          email={email}
          _index={index}
          online={online}
          key={conversation.id}
          selectAll={selectAll}
          conversation={conversation}
          checkedItems={checkedItems}
          onCheckBoxChange={onCheckBoxChange}
          emailParticipant={emailParticipants}
          selectedConversationId={selectedConversationId}
          contact={getContact(conversation, person, siteVisitor)}
          contactEvent={contactEvent[conversation.attributes.last_contact_event_id]}
          // NOTE: There could be no member when a conversation is created
          conversationMemberStatus={conversationMemberStatuses?.[conversation.attributes.conversation_member_status_id]}
        />
      );
    },
    [
      sms,
      tag,
      auth,
      email,
      online,
      person,
      selectAll,
      siteVisitor,
      checkedItems,
      contactEvent,
      conversations,
      conversationIds,
      onCheckBoxChange,
      emailParticipants,
      selectedConversationId,
      conversationMemberStatuses
    ]
  );

  const renderSkeleton = useCallback((rows = 5) => <RowSkeleton rows={rows} />, []);

  const renderNoConversations = useCallback(() => <i className="fas fa-inbox" />, []);

  useEffect(() => {
    if (!online || !auth.member?.id || !conversationIds.length || selectedConversationId) return;

    const conversation = conversations[conversationIds[0]];

    // TODO extract functions like this below

    dispatch(replaceConversations({ selectedConversation: conversation }));

    const newPath = getPath("conversationEventsPath", {
      id: conversation.id,
      organization_id: auth.organization.id
    }).as;

    dispatch(replaceContactEvents({ ...INITIAL_CONTACT_EVENTS_STATE, path: newPath }));

    const url = stringifyUrlAndParams(newPath, INITIAL_CONTACT_EVENTS_STATE.params);

    dispatch(showConversationEvents(url))
      .then((response) => {
        onLiteContactEventData([{ response, direction: "newest" }, conversation.id]);
      })
      .catch(() => {
        // todo likely dont need this anymore??
        setContactEventLoadingFalse();
      });
  }, [
    online,
    dispatch,
    conversations,
    conversationIds,
    auth.member?.id,
    auth.organization?.id,
    onLiteContactEventData,
    selectedConversationId
  ]);

  const getItemStyles = useCallback(
    (data) => ({
      paddingBottom: !loading && data["data-index"] === conversationIds.length - 1 ? "6.4rem" : undefined
    }),
    [loading, conversationIds.length]
  );

  return (
    <section className="conversation-list-wrapper">
      <div className="conversation-list-tag-wrapper input-group">
        {selectedInbox ? (
          <>
            <TagsFilter
              path={path}
              auth={auth}
              online={online}
              tags={filterTags}
              selectedInbox={selectedInbox}
              conversationsParams={conversationsParams}
              afterConversationData={afterConversationData}
            />
            <Order
              path={path}
              selectedInbox={selectedInbox}
              conversationsParams={conversationsParams}
              afterConversationData={afterConversationData}
            />
          </>
        ) : (
          <ConversationNavSkeleton />
        )}
      </div>

      <div className={`conversation-block-wrapper${!loading && conversationIds.length === 0 ? " is-empty" : ""}`}>
        <InboxVirtuoso
          loading={loading}
          loadMore={loadMore}
          skeleton={renderSkeleton}
          contentIds={conversationIds}
          getItemStyles={getItemStyles}
          isReachingEnd={isReachingEnd}
          renderContentRow={renderConversationRow}
          noContentRenderer={renderNoConversations}
        />
      </div>
    </section>
  );
};

Conversations.defaultProps = {
  sms: undefined,
  tag: undefined,
  email: undefined,
  person: undefined,
  siteVisitor: undefined,
  contactEvent: undefined,
  selectedInbox: undefined,
  selectedConversation: null,
  emailParticipants: undefined,
  conversationMemberStatuses: undefined
};

Conversations.propTypes = {
  path: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  sms: PropTypes.instanceOf(Object),
  tag: PropTypes.instanceOf(Object),
  loading: PropTypes.bool.isRequired,
  email: PropTypes.instanceOf(Object),
  selectAll: PropTypes.bool.isRequired,
  person: PropTypes.instanceOf(Object),
  siteVisitor: PropTypes.instanceOf(Object),
  contactEvent: PropTypes.instanceOf(Object),
  selectedInbox: PropTypes.instanceOf(Object),
  meta: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  emailParticipants: PropTypes.instanceOf(Object),
  handleCheckBoxChange: PropTypes.func.isRequired,
  selectedConversation: PropTypes.instanceOf(Object),
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  filterTags: PropTypes.instanceOf(Object).isRequired,
  conversations: PropTypes.instanceOf(Object).isRequired,
  conversationIds: PropTypes.instanceOf(Array).isRequired,
  conversationMemberStatuses: PropTypes.instanceOf(Object),
  conversationsParams: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({
  inboxes: { selectedInbox },
  conversations: {
    sms,
    tag,
    path,
    meta,
    email,
    person,
    loading,
    filterTags,
    site_visitor: siteVisitor,
    contact_event: contactEvent,
    email_participant: emailParticipants,
    conversation_member_status: conversationMemberStatuses
  }
}) => {
  return {
    sms,
    tag,
    path,
    meta,
    email,
    person,
    loading,
    filterTags,
    siteVisitor,
    contactEvent,
    selectedInbox,
    emailParticipants,
    conversationMemberStatuses
  };
};

export default connect(mapStateToProps)(Conversations);
