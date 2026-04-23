import PropTypes from "prop-types";
import { useRef, useEffect } from "react";

import getModel from "../../../../config/modelMap";
import { INBOUND_CALL_SOUND_URL } from "../../../../config/call";

import Progress from "./progress";
import Image from "../../../../components/image";
import CallbackNotificationActions from "./callbackNotificationActions";

const CallbackNotification = ({ request, busy, online, answerWidgetCallback }) => {
  const player = useRef(new Audio(INBOUND_CALL_SOUND_URL));
  player.current.loop = true;

  useEffect(() => {
    const audioPlayer = player.current;
    audioPlayer.play();
    return () => audioPlayer.pause();
  }, []);

  const {
    person: { attributes },
    phone_number: phoneNumber,
    clearbit_data: clearbitData
  } = request;

  const callerImage = clearbitData?.attributes?.email_data?.avatar ? (
    <Image alt="contact" className="notification-img" src={clearbitData.attributes.email_data.avatar} />
  ) : (
    <div className="notification-img" style={{ backgroundColor: attributes.color_code }}>
      {attributes.full_name ? attributes.full_name[0].toUpperCase() : "#"}
    </div>
  );

  const callLabel = () => {
    return (
      <span>{`${request.widget_name} widget callback request for ${
        request.callable_type === getModel("team") ? request.callable_name : "you"
      }`}</span>
    );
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
        {request.auto_answer ? null : (
          <CallbackNotificationActions
            busy={busy}
            online={online}
            request={request}
            answerWidgetCallback={answerWidgetCallback}
          />
        )}
      </div>
      <Progress ringDuration={request.call_setting.ring_duration} />
    </>
  );
};

CallbackNotification.propTypes = {
  busy: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  answerWidgetCallback: PropTypes.func.isRequired,
  request: PropTypes.instanceOf(Object).isRequired
};

export default CallbackNotification;
