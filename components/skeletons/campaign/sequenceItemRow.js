import { Fragment } from "react";
import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";

const SequenceItemRow = ({ rows }) => {
  return (
    <>
      {Array(rows)
        .fill()
        .map((_item, key) => {
          return (
            <Fragment key={`skeleton-${key}`}>
              <div className="step-info">
                <Skeleton width={190} height={15} />
              </div>
              <div className="campaign-block">
                <div className="campaign-body campaign-step">
                  <div className="level">
                    <div className="level-left">
                      <div className="level-item variant-label-wrapper">
                        <span className="variant-label main">
                          <Skeleton width={10} height={10} />
                        </span>
                      </div>
                      <div className="level-item campaign-message-wrapper">
                        <h6 className="campaign-subject">
                          <Skeleton width={180} height={15} />
                        </h6>
                        <p className="campaign-message-preview">
                          <Skeleton width={700} height={28} />
                        </p>
                      </div>
                    </div>

                    <div className="level-right">
                      <div className="level-item">
                        <span className="send-type-label">
                          <Skeleton width={90} height={15} />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="campaign-stats-wrapper">
                  <div className="level">
                    {Array(6)
                      .fill()
                      .map((_, index) => (
                        <div key={`sequence-item-skeleton-${index}`} className="level-item campaign-stats">
                          <div className="stat-number">
                            <Skeleton width={30} height={15} />
                          </div>
                          <div className="stat-type">
                            <Skeleton width={50} height={15} />
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
                <div className="campaign-footer">
                  <div className="level">
                    <div className="level-left">
                      <div className="level-item">
                        <div className="dropdown ">
                          <Skeleton width={100} height={25} />
                        </div>
                      </div>
                    </div>
                    <div className="level-right">
                      <div className="level-item">
                        <Skeleton width={100} height={25} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Fragment>
          );
        })}
    </>
  );
};

SequenceItemRow.propTypes = {
  rows: PropTypes.number.isRequired
};

export default SequenceItemRow;
