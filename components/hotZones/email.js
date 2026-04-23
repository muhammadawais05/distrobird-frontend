import PropTypes from "prop-types";

const Component = ({ channel, children, person_id }) => {
  return <div>{children}</div>;
};

Component.defaultProps = { person_id: undefined };

Component.propTypes = {
  person_id: PropTypes.string,
  children: PropTypes.node.isRequired,
  channel: PropTypes.string.isRequired
};

export default Component;
