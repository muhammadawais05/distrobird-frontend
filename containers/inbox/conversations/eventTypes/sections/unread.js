import PropTypes from "prop-types";

const Component = ({ conversationMemberStatus }) =>
  conversationMemberStatus && conversationMemberStatus.attributes.unread_count > 0 ? (
    <div className="unread-count">
      {conversationMemberStatus.attributes.unread_count < 100
        ? `${conversationMemberStatus.attributes.unread_count}`
        : "99+"}
    </div>
  ) : null;

Component.defaultProps = {
  conversationMemberStatus: undefined
};

Component.propTypes = {
  conversationMemberStatus: PropTypes.instanceOf(Object)
};

export default Component;
