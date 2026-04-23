import PropTypes from "prop-types";

import Tags from "./sections/tags";
import Date from "./sections/date";
import Unread from "./sections/unread";
import Comments from "./sections/comments";
import Checkbox from "./sections/checkbox";
import Image from "../../../../components/image";

const Component = ({
  tag,
  event,
  _index,
  selectAll,
  conversation,
  checkedItems,
  contactEvent,
  onCheckBoxChange,
  conversationMemberStatus
}) => {
  const isInbound = event.attributes.direction === "inbound"; // or contactEvent.attributes.status === "inbound";

  const getImageText = () => {
    if (event.attributes.missed) return "missed";

    return isInbound ? "inbound" : "outbound";
  };

  const getDirectionText = () => {
    if (event.attributes.missed) return "Missed call";

    return isInbound ? "Called you" : "You called";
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
              {isInbound ? event.attributes.channel_name : event.attributes.source_name}
            </label>
            <Date conversation={conversation} />
            <Unread conversationMemberStatus={conversationMemberStatus} />
          </div>
          <p className="conversation-subject">
            <Image alt="" className="call-icon" src={`/images/${getImageText()}-call-arrow.svg`} />
            {getDirectionText()} • Summer Andrews
          </p>
        </div>
      </article>
      <Tags tag={tag} contactEvent={contactEvent} />
      <Comments contactEvent={contactEvent} />
    </>
  );
};

Component.defaultProps = {
  tag: undefined,
  conversationMemberStatus: undefined
};

Component.propTypes = {
  tag: PropTypes.instanceOf(Object),
  _index: PropTypes.number.isRequired,
  selectAll: PropTypes.bool.isRequired,
  onCheckBoxChange: PropTypes.func.isRequired,
  event: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired,
  conversation: PropTypes.instanceOf(Object).isRequired,
  conversationMemberStatus: PropTypes.instanceOf(Object)
};

export default Component;
