import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";

const Comment = ({ rows }) => {
  const getRows = () => {
    return Array(rows)
      .fill()
      .map((_, index) => (
        <div key={`skeleton-${index}`} className="comment-block-wrapper">
          <div className="comment-block">
            <div className="comment-avatar-wrapper">
              <Skeleton circle width={26} height={26} className="comment-author-avatar" />
            </div>
            <div className="comment-bubble">
              <p className="comment-text">
                <Skeleton width={160} />
              </p>
              <p className="comment-date-time">
                <Skeleton width={100} />
              </p>
            </div>
          </div>
        </div>
      ));
  };

  return (
    <>
      <div className="conversation-comments-header">
        <p className="comments-count">
          <Skeleton width={160} />
        </p>
      </div>
      <div className="conversation-comments-body">{getRows()}</div>
    </>
  );
};

Comment.propTypes = {
  rows: PropTypes.number.isRequired
};

export default Comment;
