import PropTypes from "prop-types";

import Image from "../../../../components/image";
import getModel from "../../../../config/modelMap";
import endCallImage from "../../../../public/images/end-call.svg";
import { ANSWER_CALL, REJECT_CALL } from "../../../../constants/calls";
import snoozeCallImage from "../../../../public/images/snooze-call.svg";
import respondWithImage from "../../../../public/images/respond-with.svg";
import dialNumberFillImage from "../../../../public/images/dial-number-fill.svg";

const CallNotificationActions = ({ call, busy, online, whisper, toggleAction, handleCallResponse }) => {
  return (
    <>
      <div className="call-actions">
        {!call.invitation && !call.caller_callback && call.callable_type === getModel("member") ? (
          <>
            <div onClick={() => toggleAction("textback")} className="call-action ignore-call js-msg-handle">
              <Image alt="snooze call" className="call-action-icon" src={respondWithImage} />
            </div>
            <div
              onClick={() => toggleAction("snooze")}
              className={`call-action ignore-call${online && !busy ? "" : " disabled"}`}
            >
              <Image alt="snooze call" className="call-action-icon" src={snoozeCallImage} />
            </div>
          </>
        ) : (
          ""
        )}
        {call.allow_reject && (
          <div
            onClick={() => {
              if (online && !busy) handleCallResponse(REJECT_CALL, call.call_id);
            }}
            className={`call-action ignore-call${online && !busy ? "" : " disabled"}`}
          >
            <Image alt="reject call" className="call-action-icon" src={endCallImage} />
          </div>
        )}
        <div
          className={`call-action accept-call${!online || whisper || busy ? " disabled" : ""}`}
          onClick={() => {
            if (online && !whisper && !busy) handleCallResponse(ANSWER_CALL, call.call_id);
          }}
        >
          <Image alt="accept call" className="call-action-icon" src={dialNumberFillImage} />
        </div>
      </div>
    </>
  );
};

CallNotificationActions.defaultProps = {
  whisper: false
};

CallNotificationActions.propTypes = {
  whisper: PropTypes.bool,
  busy: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  toggleAction: PropTypes.func.isRequired,
  handleCallResponse: PropTypes.func.isRequired,
  call: PropTypes.objectOf(PropTypes.any).isRequired
};

export default CallNotificationActions;
