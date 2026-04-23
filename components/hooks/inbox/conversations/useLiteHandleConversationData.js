import PropTypes from "prop-types";
import isEqual from "lodash/isEqual";
import { useEffect, useState } from "react";

import { insertConversationData } from "../../../../lib/resourceUtil/inbox";

// TODO disable all conversation filters when fetching data sent into onLiteConversationData
// TODO disable all contact event filters when fetching data sent into onLiteContactEventData
const useLiteHandleConversationData = ({ selectedInbox }) => {
  const [data, setData] = useState();

  useEffect(() => {
    if (data && selectedInbox) {
      const [payload, requestInbox] = data;
      setData();
      if (isEqual(requestInbox, selectedInbox)) insertConversationData(payload);
    }
  }, [data, selectedInbox]);

  // NOTE: we don't validate if conversations can go into the page because the request (unlike in the publish event hook)
  // NOTE: fetching the data is already using the inbox and filters in the page and we disable the filters on request
  return { onLiteConversationData: setData };
};

useLiteHandleConversationData.defaultProps = {
  selectedInbox: undefined
};

useLiteHandleConversationData.propTypes = {
  selectedInbox: PropTypes.instanceOf(Object)
};

export default useLiteHandleConversationData;
