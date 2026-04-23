import dayjs from "dayjs";
import PropTypes from "prop-types";
import { useIsVisible } from "react-is-visible";
import { useRef, useEffect } from "react";
import advancedFormat from "dayjs/plugin/advancedFormat";

import Sms from "./eventTypes/sms";
import Call from "./eventTypes/call";
import WebChat from "./eventTypes/webChat";
import Email from "./eventTypes/email/index";
import { getModelName } from "../../../../config/modelMap";
// import DatePicker from "./eventTypes/sections/datePicker";
// import Dropdown from "../../../../components/dropdowns/dropdown";
import useHandleConversationMemberStatus from "../../../../components/hooks/inbox/useHandleConversationMemberStatus";

dayjs.extend(advancedFormat);

const getEventComponent = (type) => {
  switch (type) {
    case "sms":
      return Sms;
    case "email":
      return Email;
    case "calls":
      return Call;
    case "web_chat":
      return WebChat;
    default:
      return "";
  }
};

const Component = ({
  auth,
  path,
  params,
  online,
  isCollapsed,
  contactEvent,
  tagSuggestions,
  nextContactEvent,
  setCollapsedState,
  lastContactEventId, // todo check this. it might not always be present cos we only store message based last event
  previousContactEvent,
  selectedConversationId
}) => {
  let isLast;
  let isTop = false;
  let isSame = false;

  const nodeRef = useRef();
  const isVisible = useIsVisible(nodeRef);

  const { contactEventMemberStatuses, onDestroyContactEventMemberStatuses } = useHandleConversationMemberStatus({
    selectedConversationId
  });

  useEffect(() => {
    if (isVisible && contactEventMemberStatuses[contactEvent.attributes.contact_event_member_status_id]) {
      onDestroyContactEventMemberStatuses([contactEvent.attributes.contact_event_member_status_id.toString()]);
    }
  }, [
    isVisible,
    contactEventMemberStatuses,
    onDestroyContactEventMemberStatuses,
    contactEvent.attributes.contact_event_member_status_id
  ]);

  const eventType = getModelName(contactEvent.attributes.eventable_type);
  const EventComponent = getEventComponent(eventType);

  if (!EventComponent) return "";

  const eventDate = dayjs(contactEvent.attributes.created_at);
  const shouldDisplayTime =
    !previousContactEvent || !dayjs(previousContactEvent.attributes.created_at).isSame(eventDate, "minute");

  const getDateSeperator = () => {
    let date;

    if (previousContactEvent) {
      if (!dayjs(previousContactEvent.attributes.created_at).isSame(eventDate, "day")) {
        date = eventDate;
      }
    } else {
      date = eventDate;
    }

    return date ? (
      <>
        <div className="date-separator">
          <div className="dropdown">
            <div aria-haspopup="true" className="date-label" aria-controls="dropdown-menu3">
              <span>
                <b>{date.format("ddd, Do MMM")}</b>
              </span>
            </div>
            {/* <Dropdown
              Child={({ closeDropdown }) => (
                <DatePicker
                  auth={auth}
                  path={path}
                  params={params}
                  online={online}
                  closeDropdown={closeDropdown}
                  selectedConversationId={selectedConversationId}
                />
              )}
              Trigger={({ onClick }) => (
                <div
                  onClick={onClick}
                  aria-haspopup="true"
                  aria-controls="dropdown-menu3"
                  className="date-label dropdown-trigger"
                >
                  <span>
                    <b>{date.format("ddd, Do MMM")}</b>
                  </span>{" "}
                  <span className="icon is-small">
                    {" "}
                    <i className="fas fa-angle-down" aria-hidden="true" />{" "}
                  </span>
                </div>
              )}
              contentWrapperClassName="dropdown-menu timeline-date is-opened"
            /> */}
          </div>
        </div>
        <div className="separator-border" />
      </>
    ) : null;
  };

  const getRelationClassName = () => {
    const sameAsPrev =
      previousContactEvent?.attributes?.member_id === contactEvent.attributes.member_id &&
      dayjs(previousContactEvent.attributes.created_at).isSame(eventDate, "minute");

    const sameAsNext =
      nextContactEvent?.attributes?.member_id === contactEvent.attributes.member_id &&
      dayjs(nextContactEvent.attributes.created_at).isSame(eventDate, "minute");

    let str = "";

    if (contactEventMemberStatuses[contactEvent.attributes.contact_event_member_status_id]) str += "is-new";

    isSame = sameAsPrev || sameAsNext;
    isLast = sameAsPrev && !sameAsNext;
    isTop = !sameAsPrev && sameAsNext;
    if (isSame) str += " same-time"; // todo can i make evaluating this conditional since we dont need it for email
    if (isTop) str += " top";
    if (sameAsPrev) str += " bottom";
    if (isLast) str += " last";
    if (!nextContactEvent) str += " no-stem";
    return str;
  };

  return (
    <>
      {getDateSeperator()}
      <div ref={nodeRef} className={`timeline-block ${getRelationClassName()}`}>
        <div className="timeline-branch">
          {shouldDisplayTime && <div className="timeline-time" />}
          <div className="timeline-stem" />
        </div>
        <EventComponent
          auth={auth}
          isTop={isTop}
          isSame={isSame}
          online={online}
          isCollapsed={isCollapsed}
          contactEvent={contactEvent}
          tagSuggestions={tagSuggestions}
          shouldDisplayTime={shouldDisplayTime}
          setCollapsedState={setCollapsedState}
          lastContactEventId={lastContactEventId}
        />
      </div>
    </>
  );
};

Component.defaultProps = {
  isCollapsed: true,
  nextContactEvent: undefined,
  previousContactEvent: undefined
};

Component.propTypes = {
  isCollapsed: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  path: PropTypes.string.isRequired,
  setCollapsedState: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  nextContactEvent: PropTypes.instanceOf(Object),
  lastContactEventId: PropTypes.number.isRequired,
  params: PropTypes.instanceOf(Object).isRequired,
  previousContactEvent: PropTypes.instanceOf(Object),
  selectedConversationId: PropTypes.string.isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired,
  tagSuggestions: PropTypes.instanceOf(Array).isRequired
};

export default Component;
