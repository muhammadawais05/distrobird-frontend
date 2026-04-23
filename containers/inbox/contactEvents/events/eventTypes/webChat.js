import PropTypes from "prop-types";

import Tags from "./sections/tags";
import Comments from "./sections/comments";

const Component = ({ tag, auth, event, online, contactEvent, contactEventTag }) => {
  return (
    <>
      <article className="media conversation-top-line">
        <div className="media-content">
          <div className="conversation-sender-time">
            <label htmlFor="cbx-4" className="sender-number">
              {/* {contactEvent.attributes.status === "inbound"
                ? event.attributes.from
                : event.attributes.to} */}
            </label>
          </div>
          {/* <p className="conversation-subject">Brandon Groce</p> */}
        </div>
      </article>
      {/* <p className="conversation-preview">{event.attributes.snippet}</p> */}
      <Tags tag={tag} auth={auth} online={online} contactEvent={contactEvent} contactEventTag={contactEventTag} />
      <Comments contactEvent={contactEvent} />
    </>
  );
};

Component.defaultProps = {
  tag: undefined,
  contactEventTag: undefined
};

Component.propTypes = {
  tag: PropTypes.instanceOf(Object),
  contactEventTag: PropTypes.instanceOf(Object),
  event: PropTypes.instanceOf(Object).isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired
};

export default Component;
