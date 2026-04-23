import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";

const Event = ({ rows }) => {
  const getStyle = (index) => {
    return {
      paddingTop: index === 0 ? "2.4rem" : undefined,
      paddingBottom: index === rows - 1 ? "8rem" : undefined
    };
  };

  return Array(rows)
    .fill()
    .map((_, index) => (
      <div style={getStyle(index)} key={`skeleton-${index}`} className="timeline-block">
        <div className="timeline-branch">
          <div className="timeline-time" />
          <div className="timeline-stem" />
        </div>
        <div className="conversation-content-block">
          <h5 className="conversation-label">
            <Skeleton width={300} height={15} />
          </h5>
          <div className="conversation-content collapsed">
            <div className="conversation-content-head">
              <div className="conversation-author-details">
                <h6 className="conversation-author-name">
                  <b>
                    <Skeleton width={300} height={15} />
                  </b>
                </h6>
                <p className="conversation-snippet">
                  <Skeleton width={700} height={15} />
                </p>
              </div>
              <div className="conversation-typing-indicator">
                <p>
                  <Skeleton width={130} height={15} />
                </p>
              </div>
              <div className="conversation-msg-count">
                <Skeleton width={30} height={15} />
              </div>
            </div>
          </div>
          <div className="conversation-comments-wrapper">
            <div className="comments-reply-wrapper">
              <div className="commenter-wrapper">
                <Skeleton circle width={15} height={15} className="commenter" />
                <Skeleton circle width={15} height={15} className="commenter" />
                <Skeleton circle width={15} height={15} className="commenter " />
              </div>
              <Skeleton width={100} height={15} className="comments-reply-text" />
            </div>
          </div>
        </div>
      </div>
    ));
};

Event.propTypes = {
  rows: PropTypes.number.isRequired
};

export default Event;
