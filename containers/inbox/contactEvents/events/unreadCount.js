import pluralize from "pluralize";
import PropTypes from "prop-types";
import { useState } from "react";

import Image from "../../../../components/image";
import closeImage from "../../../../public/images/close.svg";
import useHandleConversationMemberStatus from "../../../../components/hooks/inbox/useHandleConversationMemberStatus";

const UnreadCount = ({ selectedConversationId }) => {
  const [busy, setBusy] = useState(false);

  const { contactEventMemberStatuses, onDestroyContactEventMemberStatuses } = useHandleConversationMemberStatus({
    selectedConversationId
  });

  const keys = Object.keys(contactEventMemberStatuses);

  const onClose = () => {
    if (busy) return;

    setBusy(true);

    onDestroyContactEventMemberStatuses(keys).finally(() => {
      setBusy(false);
    });
  };

  return keys.length ? (
    <div className="conversation-alert-count">
      <span className="conversion-alert-count-content">
        <span className="icon">
          <i className="fa fa-arrow-down" />
        </span>
        &nbsp; {pluralize("new message", keys.length, true)}
      </span>
      <span className="close" onClick={onClose}>
        <Image src={closeImage} alt="" />
      </span>
    </div>
  ) : null;
};

UnreadCount.defaultProps = {
  selectedConversationId: undefined
};

UnreadCount.propTypes = {
  selectedConversationId: PropTypes.string
};

export default UnreadCount;
