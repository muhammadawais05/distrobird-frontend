import PropTypes from "prop-types";

import Image from "../../../../components/image";
import dialNumberFillImage from "../../../../public/images/dial-number-fill.svg";

const CallbackNotificationActions = ({ request, busy, online, answerWidgetCallback }) => {
  return (
    <div className="call-actions">
      <div
        className={`call-action accept-call${!online || busy ? " disabled" : ""}`}
        onClick={() => {
          if (online && !busy) answerWidgetCallback(request.request_id);
        }}
      >
        <Image alt="accept call" className="call-action-icon" src={dialNumberFillImage} />
      </div>
    </div>
  );
};

CallbackNotificationActions.propTypes = {
  busy: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  answerWidgetCallback: PropTypes.func.isRequired,
  request: PropTypes.objectOf(PropTypes.any).isRequired
};

export default CallbackNotificationActions;
