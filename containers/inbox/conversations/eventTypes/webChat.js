import PropTypes from "prop-types";

import Tags from "./sections/tags";
import Date from "./sections/date";
import Unread from "./sections/unread";
import Comments from "./sections/comments";
import Checkbox from "./sections/checkbox";

const Component = ({ tag, event, _index, selectAll, conversation, checkedItems, contactEvent, onCheckBoxChange }) => {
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
              {/* {contactEvent.attributes.status === "inbound"
                ? event.attributes.from
                : event.attributes.to} */}
            </label>
            <Date conversation={conversation} />
            <Unread conversation={conversation} />
          </div>
          {/* <p className="conversation-subject">Brandon Groce</p> */}
        </div>
      </article>
      {/* <p className="conversation-preview">{event.attributes.snippet}</p> */}
      <Tags tag={tag} contactEvent={contactEvent} />
      <Comments contactEvent={contactEvent} />
    </>
  );
};

Component.defaultProps = {
  tag: undefined
};

Component.propTypes = {
  tag: PropTypes.instanceOf(Object),
  _index: PropTypes.number.isRequired,
  selectAll: PropTypes.bool.isRequired,
  onCheckBoxChange: PropTypes.func.isRequired,
  event: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired,
  conversation: PropTypes.instanceOf(Object).isRequired
};

export default Component;
