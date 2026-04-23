import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useCallback } from "react";

import Sms from "./eventTypes/sms";
import Email from "./eventTypes/email";
import getPath from "../../../config/url";
import TypingIndicator from "./typingIndicator";
import Conference from "./eventTypes/conference";
import {
  replaceContactEvents,
  initialState as INITIAL_CONTACT_EVENTS_STATE
} from "../../../reducers/inbox/contactEventsReducer";
import { getModelName } from "../../../config/modelMap";
import { stringifyUrlAndParams, isEnterKeyEvent } from "../../../lib/object";
import { setContactEventLoadingFalse } from "../../../lib/resourceUtil/inbox";
import { replaceConversations } from "../../../reducers/inbox/conversationsReducer";
import showConversationEvents from "../../../actions/conversations/showConversationEvents";
import useLiteHandleContactEventData from "../../../components/hooks/inbox/contactEvents/useLiteHandleContactEventData";

const getEventComponent = (type) => {
  switch (type) {
    case "sms":
      return Sms;
    case "email":
      return Email;
    case "calls":
      return Conference;
    // case "web_chat":
    //   return WebChat;
    default:
      return "";
  }
};

const Conversation = ({
  sms,
  tag,
  auth,
  email,
  _index,
  online,
  contact,
  selectAll,
  conference,
  conversation,
  checkedItems,
  contactEvent,
  emailParticipant,
  onCheckBoxChange,
  selectedConversationId,
  conversationMemberStatus
}) => {
  const dispatch = useDispatch();

  const getEvent = (type) => {
    switch (type) {
      case "sms":
        return sms;
      case "email":
        return email;
      case "calls":
        return conference;
      case "web_chat":
        return {};
      default:
        return {};
    }
  };

  const eventType = getModelName(contactEvent.attributes.eventable_type);

  const EventComponent = getEventComponent(eventType);

  const event = getEvent(eventType)[contactEvent.attributes.eventable_id];

  const { onLiteContactEventData } = useLiteHandleContactEventData({ selectedConversationId });

  // fetch contact events and dispatch to different store
  const onShowConversationEvents = useCallback(() => {
    if (
      !online ||
      !auth.organization?.id ||
      selectedConversationId === conversation.id // NOTE: if this is removed, it will require refactoring how we track expanded email state
    )
      return;

    const path = getPath("conversationEventsPath", {
      id: conversation.id,
      organization_id: auth.organization.id
    }).as;

    dispatch(replaceContactEvents({ ...INITIAL_CONTACT_EVENTS_STATE, path }));

    dispatch(replaceConversations({ selectedConversation: conversation }));

    // todo might need this at some point
    // const params = {
    //   per_page: 4,
    //   order_by: "newest",
    //   filter_by: "active",
    //   // assignable_id: auth.member.id, // todo i think i can remove this.. dont need it on backend
    //   type: "for_assigned_conversations"
    //   // assignable_type: getModel("member") // todo i think i can remove this.. dont need it on backend
    // };

    const url = stringifyUrlAndParams(path, INITIAL_CONTACT_EVENTS_STATE.params);

    dispatch(showConversationEvents(url))
      .then((response) => {
        // console.log("loadmore contact events <<<<<<<<", res);
        onLiteContactEventData([{ response, direction: "newest" }, conversation.id]);
      })
      .catch(() => setContactEventLoadingFalse());
  }, [online, dispatch, conversation, onLiteContactEventData, auth.organization?.id, selectedConversationId]);

  const isSelected = () => selectedConversationId === conversation.id;

  if (!EventComponent || !event) return "";

  return (
    <div
      tabIndex={0}
      role="button"
      onClick={onShowConversationEvents}
      onKeyUp={(e) => isEnterKeyEvent(e) && onShowConversationEvents()}
      className={`conversation-block ${isSelected() ? "is-active" : ""} ${eventType === "calls" ? " for-calls " : ""} ${
        conversationMemberStatus && conversationMemberStatus.attributes.unread_count > 0 ? "unread" : ""
      }`}
    >
      <EventComponent
        tag={tag}
        event={event}
        _index={_index}
        contact={contact}
        selectAll={selectAll}
        contactEvent={contactEvent}
        conversation={conversation}
        checkedItems={checkedItems}
        emailParticipant={emailParticipant}
        onCheckBoxChange={onCheckBoxChange}
        conversationMemberStatus={conversationMemberStatus}
      />
      <TypingIndicator memberId={auth.member.id} conversationId={conversation.id} />
    </div>
  );
};

Conversation.defaultProps = {
  sms: undefined,
  tag: undefined,
  email: undefined,
  conference: undefined,
  emailParticipant: undefined,
  selectedConversationId: undefined,
  conversationMemberStatus: undefined
};

Conversation.propTypes = {
  online: PropTypes.bool.isRequired,
  sms: PropTypes.instanceOf(Object),
  tag: PropTypes.instanceOf(Object),
  _index: PropTypes.number.isRequired,
  email: PropTypes.instanceOf(Object),
  selectAll: PropTypes.bool.isRequired,
  conference: PropTypes.instanceOf(Object),
  selectedConversationId: PropTypes.string,
  onCheckBoxChange: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  emailParticipant: PropTypes.instanceOf(Object),
  contact: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired,
  conversation: PropTypes.instanceOf(Object).isRequired,
  conversationMemberStatus: PropTypes.instanceOf(Object)
};

export default Conversation;
