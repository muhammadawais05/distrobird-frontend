import PropTypes from "prop-types";

import Tags from "./sections/tags";
import Comments from "./sections/comments";
import Image from "../../../../../components/image";

const Component = ({ tag, auth, event, online, contactEvent, contactEventTag }) => {
  const isMissed = event.attributes.missed;
  const isInbound = event.attributes.direction === "inbound"; // or contactEvent.attributes.status === "inbound";

  return (
    <>
      <article className="media conversation-top-line">
        <div className="media-content">
          <div className="conversation-sender-time">
            <label htmlFor="cbx-4" className="sender-number">
              {isInbound ? event.attributes.channel_name : event.attributes.source_name}
            </label>
          </div>
          <p className="conversation-subject">
            <Image
              alt=""
              className="call-icon"
              src={`/images/${isMissed ? "missed" : isInbound ? "inbound" : "outbound"}-call-arrow.svg`}
            />
            {isMissed ? "Missed call" : isInbound ? "Called you" : "You called"} • Summer Andrews
          </p>
        </div>
      </article>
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
