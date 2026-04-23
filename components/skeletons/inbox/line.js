import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";

const Line = ({ width, height }) => <Skeleton width={width} height={height} />;

Line.defaultProps = {
  width: 15,
  height: 15
};

Line.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number
};

export default Line;
