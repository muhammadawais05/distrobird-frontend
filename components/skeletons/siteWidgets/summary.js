import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";

const Summary = ({ row }) => {
  return Array(row)
    .fill()
    .map((_, index) => (
      <div key={index} className="settings-misc-outer-widget-container">
        <div className="settings-misc-widget-container">
          <div className="settings-misc-inner-widget-item">
            <span className="widget-item-title">Name</span>
            <span className="widget-item-val">
              <Skeleton width={100} height={15} />
            </span>
          </div>
          <div className="settings-misc-inner-widget-item">
            <span className="widget-item-title">Created</span>
            <span className="widget-item-val">
              <Skeleton width={100} height={15} />
            </span>
          </div>
          <div className="settings-misc-inner-widget-item">
            <span className="widget-item-title">Status</span>
            <span className="widget-item-val">
              <Skeleton width={100} height={15} />
            </span>
          </div>
          <div className="settings-misc-inner-widget-item">
            <span className="widget-item-title">URL</span>
            <span className="widget-item-val">
              <Skeleton width={100} height={15} />
            </span>
          </div>
          <div className="settings-misc-inner-widget-item">
            <span className="widget-item-title">Form tracking</span>
            <span className="widget-item-val">
              <Skeleton width={100} height={15} />
            </span>
          </div>
        </div>
        <div className="settings-misc-inner-widget-item-footer">
          <div className="level">
            <div className="level-left">
              <div className="level-item">
                <Skeleton width={100} height={15} />
              </div>
            </div>
            <div className="level-right">
              <div className="level-item">
                <Skeleton width={100} height={15} />
              </div>
            </div>
          </div>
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
