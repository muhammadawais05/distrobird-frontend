import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";

const Summary = ({ row }) => {
  return Array(row)
    .fill()
    .map((_, index) => (
      <div key={index} className="settings-misc-toggle-container">
        <div className="settings-misc-toggle-left-content">
          <Skeleton width={30} height={30} circle />
          <Skeleton width={200} height={14} />
        </div>
      </div>
    ));
};

Summary.defaultProps = {
  row: 2
};

Summary.propTypes = {
  row: PropTypes.number
};

export default Summary;
