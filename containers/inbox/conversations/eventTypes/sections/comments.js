import PropTypes from "prop-types";

import CommentsSnapshot from "../../../contactEvents/events/comments/snapshot";

const Component = ({ contactEvent }) => (
  <CommentsSnapshot
    contactEvent={contactEvent}
    render={({ comments, replies }) => (
      <p className="comments-reply-text">
        {comments} • {replies}
      </p>
    )}
  />
);

Component.propTypes = {
  contactEvent: PropTypes.instanceOf(Object).isRequired
};

export default Component;
