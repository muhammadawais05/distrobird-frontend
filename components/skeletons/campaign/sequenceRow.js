import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";

const SequenceRow = ({ rows }) => {
  return (
    <>
      <div style={{ overflow: "visible", height: "0px" }}>
        <div className="campaign-container">
          <div
            className="campaign-inner "
            style={{ height: "133px", width: "100%" }}
          >
            {Array(rows)
              .fill()
              .map((item, key) => {
                return (
                  <div key={`skeleton-${key}`} className="campaign-block">
                    <a className="campaign-body">
                      <div className="level">
                        <div className="level-left">
                          <div className="level-item campaign-details">
                            <h6 className="campaign-name">
                              <Skeleton width={190} height={15} />
                            </h6>
                            <div className="campaign-created-due">
                              <p className="campaign-date-created-wrapper">
                                <Skeleton width={120} height={15} />
                              </p>
                              <span className="campaign-created-due-separator">
                                —
                              </span>
                              <p className="campaign-date-due-wrapper">
                                <Skeleton width={120} height={15} />
                              </p>
                            </div>
                          </div>
                          <div className="level-item campaign-stats">
                            <div className="stat-number">
                              <div className="assigned-team-member-wrapper">
                                {Array(3)
                                  .fill()
                                  .map((item, index) => (
                                    <span
                                      key={`skeleton-${key}-${index}`}
                                      className="assigned-team-member"
                                    >
                                      <Skeleton circle width={25} height={25} />
                                    </span>
                                  ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="level-right">
                          <div className="level-item campaign-stats">
                            <Skeleton width={80} height={25} />
                          </div>
                          <div className="level-item campaign-stats">
                            <Skeleton width={80} height={22} />
                          </div>
                          <div className="level-item campaign-stats">
                            <Skeleton width={80} height={22} />
                          </div>
                        </div>
                      </div>
                    </a>
                    <div className="campaign-footer">
                      <div className="level">
                        <div className="level-left">
                          <div className="level-item">
                            <Skeleton width={130} height={20} />
                          </div>
                          <div className="level-item">
                            <Skeleton width={120} height={20} />
                          </div>
                          <div className="level-item">
                            <Skeleton width={110} height={20} />
                          </div>
                          <div className="level-item">
                            <Skeleton width={100} height={20} />
                          </div>
                        </div>
                        <div className="level-right">
                          <div className="level-item">
                            <Skeleton width={130} height={20} />
                          </div>
                          <div className="level-item">
                            <Skeleton width={120} height={20} />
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
      </div>
    </>
  );
};

SequenceRow.propTypes = {
  rows: PropTypes.number.isRequired
};

export default SequenceRow;
