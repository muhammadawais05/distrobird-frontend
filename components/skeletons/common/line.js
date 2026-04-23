import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";

const line = ({ width, height }) => (width ? <Skeleton width={width} height={height} /> : <Skeleton height={height} />);

line.defaultProps = {
  width: undefined
};

line.propTypes = {
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired
};

export default line;
