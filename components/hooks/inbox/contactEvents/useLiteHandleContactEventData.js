import PropTypes from "prop-types";
import { useEffect, useState } from "react";

import { insertContactEventData } from "../../../../lib/resourceUtil/inbox";

const useLiteHandleContactEventData = ({ selectedConversationId, contactEventIds, contactEvents }) => {
  const [data, setData] = useState();

  useEffect(() => {
    if (data && selectedConversationId) {
      setData();
      const [{ response, direction }, requestConversationId] = data;
      if (requestConversationId === selectedConversationId)
        insertContactEventData(response, direction, selectedConversationId, contactEventIds, contactEvents);
    }
  }, [selectedConversationId, data]); // NOTE: dont add the other deps as it makes this hook quite unstable.

  return { onLiteContactEventData: setData };
};

useLiteHandleContactEventData.defaultProps = {
  contactEventIds: [],
  contactEvents: undefined,
  selectedConversationId: undefined
};

useLiteHandleContactEventData.propTypes = {
  selectedConversationId: PropTypes.string,
  contactEvents: PropTypes.instanceOf(Object),
  contactEventIds: PropTypes.instanceOf(Array)
};

export default useLiteHandleContactEventData;
