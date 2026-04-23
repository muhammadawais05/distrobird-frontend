import PropTypes from "prop-types";
import { useRef, useEffect, useState } from "react";

import getModel from "../../../../config/modelMap";
import { INBOUND_CALL_SOUND_URL } from "../../../../config/call";

import Snooze from "./snooze";
import Progress from "./progress";
import Textback from "./textback";
import CallNotificationActions from "./actions";
import Image from "../../../../components/image";

const CallNotification = ({ call, busy, online, whisper, handleCallResponse }) => {
  const [action, setAction] = useState(false);

  const toggleAction = (newAction) => {
    if (action === newAction) {
      setAction(undefined);
    } else {
      setAction(newAction);
    }
  };

  const player = useRef(new Audio(INBOUND_CALL_SOUND_URL));
  player.current.loop = true;

  useEffect(() => {
    const audioPlayer = player.current;
    if (whisper) {
      audioPlayer.pause();
    } else {
      audioPlayer.play();
    }
    return () => audioPlayer.pause();
  }, [whisper]);

  const {
    person: { attributes },
    phone_number: phoneNumber,
    clearbit_data: clearbitData
  } = call;

  const callerImage = clearbitData?.attributes?.email_data?.avatar ? (
    <Image alt="contact" className="notification-img" src={clearbitData.attributes.email_data.avatar} />
  ) : (
    <div className="notification-img" style={{ backgroundColor: attributes.color_code }}>
      {attributes.full_name ? attributes.full_name[0].toUpperCase() : "#"}
    </div>
  );

  const callLabel = () => {
    if (call.invitation) {
      return (
        <span>{`Invitation from ${call.callable_name}${call.callable_type === getModel("team") ? " team" : ""}`}</span>
      );
    }
    if (call.caller_callback) return <span>Requested callback</span>;
    if (call.call_type === "widget_call_request") return <span>Callback request from {call.widget_name} widget</span>;
    return <span>{`Incoming to ${call.callable_type === getModel("team") ? call.callable_name : "you"}`}</span>;
  };

  return (
    <>
      <div className="notification-details-wrapper">
        {callerImage}
        <div className="caller-details">
          {callLabel()}
          <b className="caller-name">
            {attributes.full_name || phoneNumber.national_format || phoneNumber.phone_number}
          </b>
        </div>
        {call.auto_answer ? null : (
          <CallNotificationActions
            call={call}
            busy={busy}
            online={online}
            whisper={whisper}
            toggleAction={toggleAction}
            handleCallResponse={handleCallResponse}
          />
        )}
      </div>
      {action === "textback" && (
        <Textback call={call} busy={busy} online={online} handleCallResponse={handleCallResponse} />
      )}
      {action === "snooze" && (
        <Snooze call={call} busy={busy} online={online} handleCallResponse={handleCallResponse} />
      )}
      {!call.invitation && <Progress ringDuration={call.call_setting.ring_duration} publishedAt={call.published_at} />}
    </>
  );
};

CallNotification.defaultProps = {
  whisper: false
};

CallNotification.propTypes = {
  whisper: PropTypes.bool,
  busy: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  call: PropTypes.instanceOf(Object).isRequired,
  handleCallResponse: PropTypes.func.isRequired
};

export default CallNotification;
