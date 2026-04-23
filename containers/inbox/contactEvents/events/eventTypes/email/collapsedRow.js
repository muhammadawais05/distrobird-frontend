import PropTypes from "prop-types";

import Tags from "../sections/tags";
import Comments from "../sections/comments";
import TypingDisplay from "../sections/typingDisplay";

const Component = ({
  tag,
  auth,
  email,
  online,
  openTag,
  onExpand,
  openComment,
  contactEvent,
  setOpenComment,
  tagSuggestions,
  contactEventTag,
  lastContactEvent
}) => {
  return (
    <>
      <div onClick={onExpand} className="conversation-content collapsed">
        <div className="conversation-content-head">
          <div className="conversation-author-details">
            <h6 className="conversation-author-name">
              <b>{email.attributes.subject}</b>
            </h6>
            {email.attributes.snippet?.length > 0 && <p className="conversation-snippet">{email.attributes.snippet}</p>}
          </div>
          <TypingDisplay contactEventId={contactEvent.id} />
          <div className="conversation-msg-count">
            <svg width="16" height="16" fill="none" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
              <path
                fill="#1B2027"
                d="M1.5 4V13H14.5V4H1.5ZM3.65625 5H12.3438L8 7.89062L3.65625 5ZM2.5 5.4375L7.71875 8.92188L8 9.09375L8.28125 8.92188L13.5 5.4375V12H2.5V5.4375Z"
              />
            </svg>
            <span>16</span>
          </div>
        </div>
      </div>
      <Tags
        tag={tag}
        auth={auth}
        online={online}
        openTag={openTag}
        contactEvent={contactEvent}
        tagSuggestions={tagSuggestions}
        contactEventTag={contactEventTag}
        lastContactEvent={lastContactEvent}
      />
      <Comments
        auth={auth}
        online={online}
        openComment={openComment}
        contactEvent={contactEvent}
        setOpenComment={setOpenComment}
      />
    </>
  );
};

Component.defaultProps = {
  tag: undefined,
  contactEventTag: undefined
};

Component.propTypes = {
  tag: PropTypes.instanceOf(Object),
  online: PropTypes.bool.isRequired,
  openTag: PropTypes.bool.isRequired,
  onExpand: PropTypes.func.isRequired,
  openComment: PropTypes.bool.isRequired,
  setOpenComment: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  contactEventTag: PropTypes.instanceOf(Object),
  email: PropTypes.instanceOf(Object).isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired,
  tagSuggestions: PropTypes.instanceOf(Array).isRequired,
  lastContactEvent: PropTypes.instanceOf(Object).isRequired
};

export default Component;
