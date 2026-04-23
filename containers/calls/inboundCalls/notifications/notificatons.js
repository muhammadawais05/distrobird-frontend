import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback, useState, useEffect } from "react";

import CallNotification from "./callNotification";
import CallbackNotification from "./callbackNotification";
import updateCallData from "../../../../actions/calls/updateCallData";
import { normalizePersonPayload } from "../../../../lib/resourceUtil/call";
import AnimationWrapper from "../../../common/animations/animationWrapper";
import { dispatchOtherReplay, logToConsole } from "../../../../lib/object";
import setPubNubCallData from "../../../../actions/calls/setPubNubCallData";
import NotificationWrapper from "../../../common/animations/notificationWrapper";
import { ANSWER_CALL, REJECT_CALL, SNOOZE_CALL } from "../../../../constants/calls";
import provisionConference from "../../../../actions/conferences/provisionConference";
import createMemberStatus from "../../../../actions/memberStatuses/createMemberStatus";

const Notifications = ({
  auth,
  online,
  updateCallData,
  pubNubCallData,
  currentCallData,
  setPubNubCallData,
  createMemberStatus,
  provisionConference,
  client: telnyxClient
}) => {
  const [busy, setBusy] = useState(false);
  const [incomingCalls, setIncomingCalls] = useState({});
  const [widgetCallbacks, setWidgetCallbacks] = useState({});

  const setCurrentCallData = useCallback(
    (data) => {
      updateCallData({ currentCallData: data });
    },
    [updateCallData]
  );

  const removeCall = useCallback(
    (callId) => {
      const obj = { ...incomingCalls };
      delete obj[callId];
      setIncomingCalls(obj);
    },
    [incomingCalls]
  );

  const addCall = useCallback(
    (message) => {
      setIncomingCalls({
        ...incomingCalls,
        [message.call_id]: normalizePersonPayload({ ...message })
      });
    },
    [incomingCalls]
  );

  const replaceCall = useCallback(
    (message) => {
      removeCall(message.call_id);
      addCall(message);
    },
    [removeCall, addCall]
  );

  const removeWidgetCallRequest = useCallback(
    (requestId) => {
      const obj = { ...widgetCallbacks };
      delete obj[requestId];
      setWidgetCallbacks(obj);
    },
    [widgetCallbacks]
  );

  const handleIncomingSignals = useCallback(
    (message) => {
      switch (message.action) {
        case "incoming-call":
          logToConsole("******incoming call******", message);
          if (telnyxClient) replaceCall(message);
          break;
        case "widget-callback-request":
          logToConsole("******widget callback******", message);
          if (telnyxClient) {
            setWidgetCallbacks({
              ...widgetCallbacks,
              [message.request_id]: normalizePersonPayload({ ...message })
            });
          }
          break;
        case "caller-called-back":
          logToConsole("******caller called back******", message);
          if (currentCallData?.person) {
            setCurrentCallData({
              ...(currentCallData || {}),
              ...normalizePersonPayload({ ...message })
            });
          }
          break;
        case "outbound-call":
          logToConsole("******outbound call******", message);
          setCurrentCallData({
            ...(currentCallData || {}),
            ...message
          });
          break;
        case "terminate-ringer":
          logToConsole("******terminate ringer******", message);
          removeCall(message.call_id);
          break;
        case "terminate-widget-callback-request-ringer":
          logToConsole("******terminate widget request ringer******", message);
          removeWidgetCallRequest(message.request_id);
          break;
        case "conference-opened":
          logToConsole("******conference opened******", message);
          if (currentCallData?.call_id === message.call_id) {
            setCurrentCallData({ ...currentCallData, opened: true });
          }
          break;
        case "person-joined":
          logToConsole("******person joined******", message);
          if (currentCallData?.call_id === message.call_id) {
            setCurrentCallData({ ...currentCallData, bridged: true });
          }
          break;
        case "member-left":
          logToConsole("******member left******", message);
          if (currentCallData?.call_id === message.call_id) {
            const members = { ...(currentCallData.members || {}) };
            delete members[message.member_id];
            setCurrentCallData({
              ...currentCallData,
              members
            });
          }
          break;
        case "member-joined":
          logToConsole("******member joined******", message, message);
          if (currentCallData?.call_id === message.call_id) {
            setCurrentCallData({
              ...currentCallData,
              member_id: message.member_id,
              members: {
                ...(currentCallData.members || {}),
                [message.member.member_id]: message.member
              }
            });
          }
          break;
        default:
          break;
      }
    },
    [
      removeCall,
      replaceCall,
      telnyxClient,
      widgetCallbacks,
      currentCallData,
      setCurrentCallData,
      removeWidgetCallRequest
    ]
  );

  const provisionConferenceParams = useCallback((call, obj = {}) => {
    return {
      body: obj.message,
      due_in: obj.due_in,
      source: call.source,
      direction: "inbound",
      conference_id: call.call_id,
      callback_at: obj.callback_at,
      callable_type: call.callable_type,
      is_invitation: call.invitation?.join,
      phone_number: call.phone_number.phone_number
    };
  }, []);

  const answerWidgetCallbackParams = useCallback(
    (requestId) => {
      const request = widgetCallbacks[requestId];
      return {
        direction: "outbound",
        source_id: request.source_id,
        request_id: request.request_id,
        source_type: request.source_type,
        call_action: "accept_widget_call_request",
        phone_number: request.phone_number.phone_number
      };
    },
    [widgetCallbacks]
  );

  const answerWidgetCallback = useCallback(
    (requestId) => {
      const data = answerWidgetCallbackParams(requestId);

      setBusy(true);
      dispatchOtherReplay(answerWidgetCallback, requestId);

      provisionConference(data)
        .then((response) => {
          removeWidgetCallRequest(requestId);
          if (response?.data?.success) {
            const obj = {
              ...normalizePersonPayload(response.data.call)
            };
            setCurrentCallData(obj);
            const newCallParams = {
              destinationNumber: data.phone_number,
              callerNumber: response.data.call.source
            };
            telnyxClient.newCall(newCallParams);
          }
        })
        .catch(() => {
          createMemberStatus({ call_status: "free" });
          setCurrentCallData(undefined);
        })
        .finally(() => {
          setBusy(false);
        });
    },
    [
      telnyxClient,
      createMemberStatus,
      setCurrentCallData,
      provisionConference,
      removeWidgetCallRequest,
      answerWidgetCallbackParams
    ]
  );

  const provision = useCallback(
    (data, call) => {
      setBusy(true);
      dispatchOtherReplay(provision, data, call);

      provisionConference(data)
        .then((response) => {
          if (
            data.call_action === "answer" ||
            data.call_action === "callback" ||
            data.call_action === "accept_invitation"
          ) {
            removeCall(data.conference_id);
            if (response?.data?.success) {
              const callParams = {
                callerNumber: data.source,
                destinationNumber: data.phone_number
              };
              const obj = { ...call };
              if (!call.invitation) obj.member_id = auth.member.id;
              setCurrentCallData(obj);
              telnyxClient.newCall(callParams);
            } else {
              setCurrentCallData(undefined);
            }
          }
        })
        .catch(() => {
          createMemberStatus({ call_status: "free" });
          setCurrentCallData(undefined);
        })
        .finally(() => {
          setBusy(false);
        });
    },
    [auth, removeCall, telnyxClient, createMemberStatus, setCurrentCallData, provisionConference]
  );

  const answerCall = useCallback(
    (callId) => {
      if (!online || currentCallData) return;

      const call = { ...incomingCalls[callId] };
      const data = provisionConferenceParams(call);
      if (call.invitation) {
        data.call_action = "accept_invitation";
      } else if (call.caller_callback) {
        data.call_action = "callback";
      } else {
        data.call_action = "answer";
      }
      provision(data, call);
    },
    [online, provision, incomingCalls, currentCallData, provisionConferenceParams]
  );

  const rejectCall = useCallback(
    (callId, obj) => {
      const call = incomingCalls[callId];
      const data = provisionConferenceParams(call, obj);
      data.call_action = "reject";
      removeCall(callId);
      if (online) provision(data);
    },
    [online, provision, removeCall, incomingCalls, provisionConferenceParams]
  );

  const snoozeCall = useCallback(
    (callId, obj) => {
      if (!online) return;

      const call = incomingCalls[callId];
      const data = provisionConferenceParams(call, obj);
      data.call_action = "snooze";
      removeCall(callId);
      provision(data);
    },
    [online, provision, removeCall, incomingCalls, provisionConferenceParams]
  );

  const handleCallResponse = useCallback(
    (action, callId, obj) => {
      if (action === ANSWER_CALL) answerCall(callId);
      if (action === SNOOZE_CALL) snoozeCall(callId, obj);
      if (action === REJECT_CALL) rejectCall(callId, obj);
    },
    [answerCall, rejectCall, snoozeCall]
  );

  useEffect(() => {
    if (Object.keys(pubNubCallData).length) {
      handleIncomingSignals(pubNubCallData);
      setPubNubCallData({});
    }
  }, [pubNubCallData, setPubNubCallData, handleIncomingSignals]);

  useEffect(() => {
    if (currentCallData) return;

    const call = Object.values(incomingCalls).find(
      ({ auto_answer: autoAnswer, invitation }) => autoAnswer && !invitation
    );

    const request = Object.values(widgetCallbacks).find(({ auto_answer: autoAnswer }) => autoAnswer);

    if (call) {
      answerCall(call.call_id);
    } else if (request) {
      answerWidgetCallback(request.request_id);
    }
  }, [answerCall, incomingCalls, currentCallData, widgetCallbacks, answerWidgetCallback]);

  return (
    <section className="notification-wrapper for-calls">
      <div className="notification-scroller">
        <AnimationWrapper>
          {Object.values(incomingCalls).map((call) => {
            if (!currentCallData || call.invitation) {
              return (
                <NotificationWrapper
                  element="article"
                  id={call.call_id}
                  wrapperClassName="notification-card for-incoming-call"
                >
                  <CallNotification
                    call={call}
                    busy={busy}
                    online={online}
                    handleCallResponse={handleCallResponse}
                    whisper={!!call.invitation && currentCallData}
                  />
                </NotificationWrapper>
              );
            }
            return null;
          })}
          {Object.values(widgetCallbacks).map((request) => {
            if (!currentCallData) {
              return (
                <NotificationWrapper
                  element="article"
                  id={request.request_id}
                  wrapperClassName="notification-card for-incoming-call"
                >
                  <CallbackNotification
                    busy={busy}
                    online={online}
                    request={request}
                    answerWidgetCallback={answerWidgetCallback}
                  />
                </NotificationWrapper>
              );
            }
            return null;
          })}
        </AnimationWrapper>
      </div>
    </section>
  );
};

Notifications.defaultProps = {
  client: null,
  currentCallData: undefined
};

Notifications.propTypes = {
  online: PropTypes.bool.isRequired,
  client: PropTypes.instanceOf(Object),
  updateCallData: PropTypes.func.isRequired,
  setPubNubCallData: PropTypes.func.isRequired,
  createMemberStatus: PropTypes.func.isRequired,
  currentCallData: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  provisionConference: PropTypes.func.isRequired,
  pubNubCallData: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ call, telnyxClient }) => {
  const { client } = telnyxClient;
  const { pubNubCallData, currentCallData } = call;
  return {
    client,
    pubNubCallData,
    currentCallData
  };
};

export default connect(mapStateToProps, {
  updateCallData,
  setPubNubCallData,
  createMemberStatus,
  provisionConference
})(Notifications);
