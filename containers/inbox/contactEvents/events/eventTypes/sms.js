import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback } from "react";

import Tags from "./sections/tags";
import Actions from "./sections/actions";
import Comments from "./sections/comments";
import EventTime from "./sections/eventTime";
import TemplateCreateModal from "../templates/createModal";

const Component = ({
  tag,
  sms,
  auth,
  isTop,
  isSame,
  online,
  person,
  members,
  contactEvent,
  tagSuggestions,
  contactEventTag,
  shouldDisplayTime,
  lastContactEventId,
  conversationsContactEvent
}) => {
  const [openTag, setOpenTag] = useState(false);
  const [actionsOpen, setActionsOpen] = useState(false);
  const [openComment, setOpenComment] = useState(false);

  const [showCreateTemplateModal, setShowCreateTemplateModal] = useState(false);

  const event = sms[contactEvent.attributes.eventable_id];

  const toggleCreateTemplateModal = useCallback(
    () => setShowCreateTemplateModal(!showCreateTemplateModal),
    [showCreateTemplateModal]
  );

  if (!event) return null;

  const getContactName = () => {
    const contact = person[contactEvent.attributes.contactable_id];
    // todo we need to display the number and then name if available
    return contact?.attributes?.name || event.attributes.channel_name;
  };

  const getMemberName = () => members[contactEvent.attributes.member_id]?.attributes?.name || "";

  return (
    <>
      <TemplateCreateModal
        auth={auth}
        online={online}
        body={event.attributes.body}
        showCreateTemplateModal={showCreateTemplateModal}
        toggleCreateTemplateModal={toggleCreateTemplateModal}
      />
      <div className="sms-block-wrapper">
        {shouldDisplayTime && (
          <EventTime
            contactEvent={contactEvent}
            render={(formattedTime) => <div className="conversation-timestamp bold no-header">{formattedTime}</div>}
          />
        )}
        <div className={`sms-block${actionsOpen ? " is-active" : ""}`}>
          <div className="sms-bubble inbound">
            {/* // todo this should apply only to outbound??? */}
            {(!isSame || (isSame && isTop)) && (
              <h6 className="sms-author-name">
                <b>
                  {contactEvent.attributes.status === "inbound" ? getContactName() : getMemberName()}
                  {" • "}SMS
                </b>
              </h6>
            )}
            {event.attributes.body?.length > 0 && <p className="sms-text">{event.attributes.body}</p>}
          </div>
          <Actions
            openTag={openTag}
            setOpenTag={setOpenTag}
            openComment={openComment}
            contactEvent={contactEvent}
            setActionsOpen={setActionsOpen}
            setOpenComment={setOpenComment}
            toggleCreateTemplateModal={toggleCreateTemplateModal}
          />
          <Tags
            tag={tag}
            auth={auth}
            online={online}
            openTag={openTag}
            contactEvent={contactEvent}
            tagSuggestions={tagSuggestions}
            contactEventTag={contactEventTag}
            lastContactEvent={conversationsContactEvent[lastContactEventId]}
          />
          <Comments
            auth={auth}
            online={online}
            openComment={openComment}
            contactEvent={contactEvent}
            setOpenComment={setOpenComment}
          />
        </div>
      </div>
    </>
  );
};

Component.defaultProps = {
  tag: undefined,
  contactEventTag: undefined
};

Component.propTypes = {
  isTop: PropTypes.bool.isRequired,
  tag: PropTypes.instanceOf(Object),
  online: PropTypes.bool.isRequired,
  isSame: PropTypes.bool.isRequired,
  sms: PropTypes.instanceOf(Object).isRequired,
  shouldDisplayTime: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  contactEventTag: PropTypes.instanceOf(Object),
  person: PropTypes.instanceOf(Object).isRequired,
  lastContactEventId: PropTypes.number.isRequired,
  members: PropTypes.instanceOf(Object).isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired,
  tagSuggestions: PropTypes.instanceOf(Array).isRequired,
  conversationsContactEvent: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({
  assignables: { members },
  contactEvents: { tag, sms, contact_event_tag: contactEventTag },
  conversations: { contact_event: conversationsContactEvent, person }
}) => {
  return {
    tag,
    sms,
    person,
    members,
    contactEventTag,
    conversationsContactEvent
  };
};

export default connect(mapStateToProps)(Component);
