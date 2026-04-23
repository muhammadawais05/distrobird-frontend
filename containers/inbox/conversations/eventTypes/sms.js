import PropTypes from "prop-types";

import Tags from "./sections/tags";
import Date from "./sections/date";
import Unread from "./sections/unread";
import Comments from "./sections/comments";
import Checkbox from "./sections/checkbox";

const Sms = ({
  tag,
  event,
  _index,
  contact,
  selectAll,
  conversation,
  checkedItems,
  contactEvent,
  onCheckBoxChange,
  conversationMemberStatus
}) => {
  const getContactName = () => {
    if (contact.attributes.name?.length > 0) return contact.attributes.name;

    return "Contact";
  };

  return (
    <>
      <article className="media conversation-top-line">
        <div className="media-content">
          <div className="conversation-sender-time">
            <Checkbox
              _index={_index}
              selectAll={selectAll}
              conversation={conversation}
              checkedItems={checkedItems}
              onCheckBoxChange={onCheckBoxChange}
            />

            <label htmlFor="cbx-4" className="sender-number">
              {contactEvent.attributes.status === "inbound"
                ? event.attributes.channel_name
                : event.attributes.source_name}
            </label>
            <Date conversation={conversation} />
            <Unread conversationMemberStatus={conversationMemberStatus} />
          </div>
          <p className="conversation-subject">{getContactName()}</p>
        </div>
      </article>
      {event.attributes.snippet?.length > 0 && <p className="conversation-preview">{event.attributes.snippet}</p>}
      <Tags tag={tag} contactEvent={contactEvent} />
      <Comments contactEvent={contactEvent} />
    </>
  );
};

Sms.defaultProps = {
  tag: undefined,
  conversationMemberStatus: undefined
};

Sms.propTypes = {
  tag: PropTypes.instanceOf(Object),
  _index: PropTypes.number.isRequired,
  selectAll: PropTypes.bool.isRequired,
  onCheckBoxChange: PropTypes.func.isRequired,
  event: PropTypes.instanceOf(Object).isRequired,
  contact: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired,
  conversation: PropTypes.instanceOf(Object).isRequired,
  conversationMemberStatus: PropTypes.instanceOf(Object)
};

export default Sms;
