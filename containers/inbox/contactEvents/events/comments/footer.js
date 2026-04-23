import pluralize from "pluralize";
import PropTypes from "prop-types";
import { useState } from "react";
import { useDispatch } from "react-redux";

import getComments from "../../../../../actions/comments/getComments";
import { COMMENTS_PER_PAGE } from "../../../../../lib/resourceUtil/inbox";

const Component = ({ online, cursor, totalCount, currentCount, contactEventId, afterAddComment }) => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  const onClick = () => {
    if (loading || !online) return;

    setLoading(true);
    dispatch(
      getComments({
        per_page: COMMENTS_PER_PAGE,
        cursor: cursor || undefined,
        contact_event_id: contactEventId
      })
    )
      .then((res) => afterAddComment(res))
      .finally(() => setLoading(false));
  };

  return (
    <div className="comment-footer">
      <p className="comments-count">
        <span>
          Showing{" "}
          <b>
            {currentCount} of {totalCount}
          </b>{" "}
          {pluralize("comment", totalCount)}
        </span>

        {currentCount < totalCount && (
          <>
            <span className="interpunct">•</span>
            <a onClick={onClick}>
              <b>{loading ? "Loading..." : "Load more"}</b>
            </a>
          </>
        )}
      </p>
    </div>
  );
};

Component.defaultProps = {
  cursor: undefined
};

Component.propTypes = {
  cursor: PropTypes.number,
  online: PropTypes.bool.isRequired,
  totalCount: PropTypes.number.isRequired,
  currentCount: PropTypes.number.isRequired,
  afterAddComment: PropTypes.func.isRequired,
  contactEventId: PropTypes.string.isRequired
};

export default Component;
