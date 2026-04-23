import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";

import SkeletonStyle from "../../css/skeleton";

const indexRows = ({ rows }) => {
  return (
    <div style={{ overflow: "visible", height: "0px" }}>
      <div className="item-container item-row-skeleton">
        <div className="item-inner " style={{ height: "133px", width: "100%" }}>
          {Array(rows)
            .fill()
            .map((_item, key) => {
              return (
                <div
                  key={`skeleton-${key}`}
                  className="item-block item-row-skeleton"
                >
                  <a className="item-body">
                    <div className="level">
                      <div className="level-left">
                        <div className="level-item item-icon">
                          <Skeleton circle width={25} height={25} />
                        </div>
                        <div className="level-item item-details">
                          <h6 className="item-name">
                            <Skeleton width={80} height={15} />
                          </h6>
                          <p className="item-date-created">
                            <Skeleton width={120} height={12} />
                          </p>
                        </div>
                        <div className="level-item item-stats">
                          <div className="stat-number">
                            <div className="item-clients">
                              {Array(4)
                                .fill()
                                .map((item, index) => (
                                  <span
                                    key={`skeleton-${key}-${index}`}
                                    className="item-client"
                                  >
                                    <Skeleton circle width={25} height={25} />
                                  </span>
                                ))}
                            </div>
                          </div>
                          <div className="stat-type">
                            <Skeleton width={140} height={12} />
                          </div>
                        </div>
                      </div>
                      <div className="level-right">
                        <div className="level-item item-stats">
                          <div className="stat-number">
                            <Skeleton width={80} height={15} />
                          </div>
                          <div className="stat-type">
                            <Skeleton width={120} height={12} />
                          </div>
                        </div>
                        <div className="level-item item-stats">
                          <div className="stat-number">
                            <Skeleton width={80} height={15} />
                          </div>
                          <div className="stat-type">
                            <Skeleton width={120} height={12} />
                          </div>
                        </div>
                        <div className="level-item item-stats">
                          <div className="stat-number">
                            <Skeleton width={80} height={15} />
                          </div>
                          <div className="stat-type">
                            <Skeleton width={120} height={12} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>
                  <div className="item-footer">
                    <div className="level">
                      <div className="level-left">
                        <div className="level-item">
                          <Skeleton width={130} height={20} />
                        </div>
                        <div className="level-item">
                          <Skeleton width={120} height={20} />
                        </div>
                        <div className="level-item">
                          <Skeleton width={100} height={20} />
                        </div>
                      </div>
                      <div className="level-right">
                        <div className="level-item">
                          <Skeleton width={120} height={20} />
                        </div>
                        <div className="level-item">
                          <Skeleton width={110} height={20} />
                        </div>
                        <div className="level-item">
                          <Skeleton width={20} height={15} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
      <style jsx>{SkeletonStyle}</style>
    </div>
  );
};

indexRows.propTypes = {
  style: PropTypes.instanceOf(Object)
};

export default indexRows;
