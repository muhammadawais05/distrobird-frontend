import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";

const Conversation = ({ rows }) => {
  return Array(rows)
    .fill()
    .map((_, index) => (
      <div key={`skeleton-${index}`} className="conversation-block">
        <article className="media conversation-top-line">
          <div className="media-content">
            <div className="conversation-sender-time">
              <label htmlFor="cbx-3" className="sender-number">
                <Skeleton width={200} height={13} />
              </label>
              <div className="conversation-date-time">
                <Skeleton width={20} height={13} />
              </div>
            </div>
            <p className="conversation-subject">
              <Skeleton width={200} height={17} />
            </p>
          </div>
        </article>
        <p className="conversation-preview">
          <Skeleton width={500} height={15} />
        </p>
        <div className="conversation-tag-wrapper">
          <Skeleton className="conversation-tag" width={80} height={20} />
          <Skeleton className="conversation-tag" width={80} height={20} />
          <Skeleton className="conversation-tag" width={80} height={20} />
        </div>
      </div>
    ));
};

Conversation.propTypes = {
  rows: PropTypes.number.isRequired
};

export default Conversation;
