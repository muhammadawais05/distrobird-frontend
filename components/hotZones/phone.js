import PropTypes from "prop-types";

const Component = ({ channel, children, person_id }) => {
  return <div>{children}</div>;
};

Component.propTypes = {
  children: PropTypes.node.isRequired,
  channel: PropTypes.string.isRequired,
  person_id: PropTypes.string.isRequired
};

export default Component;
