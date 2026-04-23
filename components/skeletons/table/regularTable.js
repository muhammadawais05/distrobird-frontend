import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";

import tableSkeletonStyle from "../../css/table-skeleton";

const RegularTable = ({ rows, columns }) => {
  return (
    <>
      {Array(rows)
        .fill()
        .map((_, index) => (
          <div className="table-row" key={`skeleton-${index}`}>
            {Array(columns)
              .fill()
              .map((_, idx) => (
                <div className="table-cell" key={`skeleton-${index}-${idx}`}>
                  <Skeleton width={150} height={14} />
                </div>
              ))}
          </div>
        ))}
      <style jsx>{tableSkeletonStyle}</style>
    </>
  );
};

RegularTable.defaultProps = {
  rows: 4
};

RegularTable.propTypes = {
  rows: PropTypes.number,
  columns: PropTypes.number.isRequired
};

export default RegularTable;
