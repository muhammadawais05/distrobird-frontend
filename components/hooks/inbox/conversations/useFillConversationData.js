import { useEffect } from "react";
import PropTypes from "prop-types";

import { defaultConversationsParams } from "../../../../reducers/inbox/conversationsReducer";

// NOTE: Rather than using loadMore, consider fetching the data and passing to useFullHandleConversationData
const useFillConversationData = ({ loading, loadMore, isReachingEnd, conversationIds }) => {
  useEffect(() => {
    if (conversationIds.length < defaultConversationsParams.per_page && !isReachingEnd && !loading) {
      loadMore();
    }
  }, [conversationIds.length, isReachingEnd, loading, loadMore]);

  return null;
};

useFillConversationData.propTypes = {
  loading: PropTypes.bool.isRequired,
  loadMore: PropTypes.func.isRequired,
  isReachingEnd: PropTypes.bool.isRequired,
  conversationIds: PropTypes.instanceOf(Array).isRequired
};

export default useFillConversationData;
