import PropTypes from "prop-types";
import { connect } from "react-redux";
import { createElement, useEffect, useCallback } from "react";

import Notifications from "./notificatons";
import { createPubNub } from "../../../../lib/pubnub";
import createTelnyxClient from "../../../../lib/createTelnyxClient";
import updateCallData from "../../../../actions/calls/updateCallData";
import generateTelnyxJwt from "../../../../actions/members/generateTelnyxJwt";

const TelnyxAudio = ({ stream, telnyxAudioRef }) => {
  useEffect(() => {
    if (stream) {
      telnyxAudioRef.current.srcObject = stream;
    }
  }, [stream, telnyxAudioRef]);

  return createElement("audio", { ref: telnyxAudioRef, autoPlay: true });
};

TelnyxAudio.defaultProps = {
  stream: undefined
};

TelnyxAudio.propTypes = {
  stream: PropTypes.instanceOf(Object),
  telnyxAudioRef: PropTypes.instanceOf(Object).isRequired
};

const CallNotifications = ({ auth, online, telnyxAudioRef, currentCallData, generateTelnyxJwt }) => {
  useEffect(() => {
    if (auth.member?.attributes?.channel_name && auth.organization?.attributes?.channel_name) {
      createPubNub(auth.member.attributes.channel_name, [
        auth.member.attributes.channel_name,
        auth.organization.attributes.channel_name
      ]);
    }
  }, [auth.member?.attributes?.channel_name, auth.organization?.attributes?.channel_name]);

  useEffect(() => {
    if (auth.member?.id && auth.organization?.id) {
      createTelnyxClient(auth.member.id, auth.organization.id, generateTelnyxJwt);
    }
  }, [auth.member?.id, auth.organization?.id, generateTelnyxJwt]);

  const Audio = useCallback(() => {
    return <TelnyxAudio stream={currentCallData?.telnyxCall?.remoteStream} telnyxAudioRef={telnyxAudioRef} />;
  }, [currentCallData?.telnyxCall?.remoteStream]);

  return auth.member ? (
    <>
      <Audio />
      <Notifications auth={auth} online={online} />
    </>
  ) : (
    ""
  );
};

CallNotifications.defaultProps = {
  currentCallData: undefined
};

CallNotifications.propTypes = {
  online: PropTypes.bool.isRequired,
  generateTelnyxJwt: PropTypes.func.isRequired,
  currentCallData: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  telnyxAudioRef: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ auth, call: { currentCallData } }) => {
  return { auth, currentCallData };
};

export default connect(mapStateToProps, { updateCallData, generateTelnyxJwt })(CallNotifications);
