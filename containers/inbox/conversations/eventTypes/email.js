import PropTypes from "prop-types";

import Tags from "./sections/tags";
import Date from "./sections/date";
import Unread from "./sections/unread";
import Comments from "./sections/comments";
import Checkbox from "./sections/checkbox";
import Image from "../../../../components/image";
import attachmentImage from "../../../../public/images/attachment.svg";

const Component = ({
  tag,
  event,
  _index,
  contact,
  selectAll,
  conversation,
  checkedItems,
  contactEvent,
  onCheckBoxChange,
  emailParticipant,
  conversationMemberStatus
}) => {
  const getContactName = () => {
    if (contact.attributes.name?.length > 0) return contact.attributes.name;

    return "Contact";
    // todo
    const participantType = contactEvent.attributes.status === "inbound" ? "sent_from" : "to";

    let participant;
    for (let i = 0, l = event.attributes.from_and_to_ids.length; i < l; i++) {
      participant = emailParticipant[event.attributes.from_and_to_ids[i]];
      if (participant.attributes.participant_type === participantType) {
        break;
      }
    }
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
            <label htmlFor="cbx-1" className="sender-number">
              {getContactName()}
            </label>
            <Date conversation={conversation} />
            <Unread conversationMemberStatus={conversationMemberStatus} />
          </div>

          <p className="conversation-subject">
            {contactEvent.attributes.attachments_count > 0 && (
              <>
                <Image alt="" className="attachment-icon" src={attachmentImage} />{" "}
              </>
            )}
            {event.attributes.subject}
          </p>
        </div>
      </article>
      {event.attributes.snippet?.length > 0 && <p className="conversation-preview">{event.attributes.snippet}</p>}
      <Tags tag={tag} contactEvent={contactEvent} />
      <Comments contactEvent={contactEvent} />
    </>
  );
};

Component.defaultProps = {
  tag: undefined,
  emailParticipant: undefined,
  conversationMemberStatus: undefined
};

Component.propTypes = {
  tag: PropTypes.instanceOf(Object),
  _index: PropTypes.number.isRequired,
  selectAll: PropTypes.bool.isRequired,
  onCheckBoxChange: PropTypes.func.isRequired,
  event: PropTypes.instanceOf(Object).isRequired,
  emailParticipant: PropTypes.instanceOf(Object),
  contact: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired,
  conversation: PropTypes.instanceOf(Object).isRequired,
  conversationMemberStatus: PropTypes.instanceOf(Object)
};

export default Component;
