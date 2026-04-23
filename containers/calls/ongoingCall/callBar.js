import http from "http";
import https from "https";
import axios from "axios";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import arrayMutators from "final-form-arrays";
import { useBeforeunload } from "react-beforeunload";
import { useRef, useEffect, useState, useCallback } from "react";

import Keypad from "./keypad";
import Settings from "./settings";
import CallActions from "./actions";
import Callables from "./callables";
import CallerInfo from "./callerInfo";
import CallCampaign from "./callCampaign";
import CallParticipants from "./participants";
import AcwProgressBar from "./acwProgressBar";
import { baseUrl } from "../../../config/url";
import DispositionTabs from "./dispositionTabs";
import { normalizeData } from "../../../lib/object";
import { FORM_WITH_VALUES } from "../../../config/form";
import { checkMemberCan } from "../../common/can/member";
import updateCallData from "../../../actions/calls/updateCallData";
import { LOG_CALL_SENTIMENT } from "../../../config/ability/constants";
import updateConference from "../../../actions/conferences/updateConference";
import provisionConference from "../../../actions/conferences/provisionConference";
import { nextCallData, callLogValues, validateCallLog, callBarInitialValues } from "../../../lib/callUtil";

import messagingDashboard from "../../../components/css/messaging-dashboard";

const OngoingCallBar = ({
  auth,
  drag,
  online,
  pubNub,
  position,
  telnyxAudioRef,
  updateCallData,
  currentCallData,
  updateConference,
  provisionConference,
  client: telnyxClient,
  updateCallCampaignState
}) => {
  const { telnyxCall } = currentCallData;
  const [logging, setLogging] = useState(false);
  const [extendAcw, setExtendAcw] = useState("");
  const [currentTab, setCurrentTab] = useState("");
  const [closeAfterHangup, setCloseAfterHangup] = useState(false);

  const memberId = useRef(auth.member.id);

  const changeMemberCallStatus = useCallback((params, config = {}) => {
    axios.post(
      `${baseUrl()}/create_member_status`,
      {
        ...params,
        member_id: memberId.current
      },
      config
    );
  }, []);

  useBeforeunload(() => {
    telnyxCall?.hangup();
    changeMemberCallStatus(
      { call_status: "free" },
      {
        httpAgent: new http.Agent({ keepAlive: true }),
        httpsAgent: new https.Agent({ keepAlive: true })
      }
    );
  });

  const finalForm = useRef();
  const initialValues = useRef();

  const canLogCallSentiment = checkMemberCan({
    auth,
    actions: [LOG_CALL_SENTIMENT]
  });

  const isConferenceOwner = `${currentCallData.member_id}` === `${auth.member.id}`;

  const setInitialValues = useCallback(() => {
    if (!initialValues.current) {
      initialValues.current = callBarInitialValues(currentCallData);
    }
  }, [currentCallData]);

  if (!initialValues.current) setInitialValues();

  const telnyxCallEnded = telnyxCall?.state === "destroy";

  const setCurrentCallData = useCallback(
    (data) => {
      updateCallData({ currentCallData: data });
    },
    [updateCallData]
  );

  useEffect(() => {
    return () => {
      changeMemberCallStatus({ call_status: "free" });
    };
  }, [changeMemberCallStatus]);

  useEffect(() => {
    if (currentCallData.channel_name) {
      pubNub.subscribe({
        channels: [currentCallData.channel_name]
      });
    }
    return () => {
      pubNub.unsubscribe({
        channels: [currentCallData.channel_name]
      });
    };
  }, [pubNub, currentCallData.channel_name]);

  useEffect(() => {
    if (!telnyxCallEnded) return undefined;

    if (!currentCallData.call_id) {
      setCurrentCallData(undefined);
      return undefined;
    }

    if (!closeAfterHangup && isConferenceOwner) {
      changeMemberCallStatus({ call_status: "in_acw", current_status: "in_call" });
      setCurrentTab("disposition");
    } else {
      setCurrentCallData(undefined);
    }

    return undefined;
  }, [
    auth.member.id,
    telnyxCallEnded,
    closeAfterHangup,
    isConferenceOwner,
    setCurrentCallData,
    changeMemberCallStatus,
    currentCallData.call_id,
    currentCallData.member_id
  ]);

  const hangUp = useCallback(
    (close = false) => {
      setCloseAfterHangup(close);
      telnyxCall?.hangup();
    },
    [telnyxCall]
  );

  const log = useCallback(
    (values) => {
      if (!telnyxCallEnded) return undefined;

      const logValues = callLogValues(values || finalForm.current.getState().values);
      logValues.id = currentCallData.call_id;
      logValues.sequence_item_id = currentCallData.sequenceItem?.id;
      logValues.phone_number = currentCallData.phone_number.phone_number;
      logValues.log_status = values ? "fully_logged" : "partially_logged";
      setLogging(true);
      return updateConference(logValues)
        .then((res) => {
          const data = res.data ? normalizeData(res) : undefined;
          if (data?.campaign_audience) {
            const obj = nextCallData(normalizeData(res));
            if (obj.number || obj.verifiedNumber) {
              setExtendAcw("");
              setCurrentTab("");
              setLogging(false);
              setInitialValues();
              setCurrentCallData(obj);
              setCloseAfterHangup(false);
              changeMemberCallStatus({ call_status: "free" });
              setTimeout(() => finalForm.current.reset(initialValues.current));
            } else {
              updateCallCampaignState({ done: true });
              setCurrentCallData(undefined);
            }
          } else if (currentCallData.callCampaign) {
            updateCallCampaignState({ done: true });
            setCurrentCallData(undefined);
          } else {
            setCurrentCallData(undefined);
          }
        })
        .catch(() => {
          setLogging(false);
        });
    },
    [
      telnyxCallEnded,
      setInitialValues,
      updateConference,
      setCurrentCallData,
      changeMemberCallStatus,
      currentCallData.call_id,
      updateCallCampaignState,
      currentCallData.callCampaign,
      currentCallData.sequenceItem?.id,
      currentCallData.phone_number?.phone_number
    ]
  );

  return currentCallData.person ? (
    <>
      <Form
        onSubmit={log}
        validate={validateCallLog}
        subscription={FORM_WITH_VALUES}
        mutators={{ ...arrayMutators }}
        initialValues={initialValues.current}
        render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
          finalForm.current = form;
          return (
            <div
              ref={drag}
              style={{ top: `${position.top}%`, left: `${position.left}%` }}
              className={`floating-dialer${telnyxCallEnded ? " acw-active" : ""}`}
            >
              {currentCallData.callCampaign && (
                <CallCampaign
                  auth={auth}
                  telnyxCall={telnyxCall}
                  telnyxClient={telnyxClient}
                  number={currentCallData.number}
                  person={currentCallData.person}
                  channel={currentCallData.channel}
                  sequence={currentCallData.sequence}
                  setCurrentCallData={setCurrentCallData}
                  provisionConference={provisionConference}
                  sequenceItem={currentCallData.sequenceItem}
                  callCampaign={currentCallData.callCampaign}
                  verifiedNumber={currentCallData.verifiedNumber}
                  campaignAudience={currentCallData.campaignAudience}
                />
              )}
              {telnyxCall && (
                <div className="floating-dialer-container">
                  {telnyxCallEnded && isConferenceOwner && (
                    <AcwProgressBar extendAcw={extendAcw} currentCallData={currentCallData} />
                  )}
                  <CallerInfo
                    log={log}
                    auth={auth}
                    form={form}
                    extendAcw={extendAcw}
                    currentTab={currentTab}
                    setExtendAcw={setExtendAcw}
                    setCurrentTab={setCurrentTab}
                    telnyxCallEnded={telnyxCallEnded}
                    currentCallData={currentCallData}
                  />
                  {!telnyxCallEnded && (
                    <>
                      <CallActions
                        auth={auth}
                        online={online}
                        hangUp={hangUp}
                        telnyxCall={telnyxCall}
                        currentTab={currentTab}
                        setCurrentTab={setCurrentTab}
                        currentCallData={currentCallData}
                      />
                      {currentTab === "participants" && (
                        <CallParticipants auth={auth} currentCallData={currentCallData} />
                      )}
                      {currentTab === "keypad" && <Keypad online={online} telnyxCall={telnyxCall} />}
                      {currentTab === "transfer" && (
                        <Callables auth={auth} online={online} hangUp={hangUp} currentCallData={currentCallData} />
                      )}
                      {currentTab === "settings" && (
                        <Settings telnyxCall={telnyxCall} telnyxClient={telnyxClient} telnyxAudioRef={telnyxAudioRef} />
                      )}
                    </>
                  )}
                  {currentTab === "disposition" && (
                    <DispositionTabs
                      auth={auth}
                      form={form}
                      values={values}
                      online={online}
                      handleSubmit={handleSubmit}
                      currentCallData={currentCallData}
                      telnyxCallEnded={telnyxCallEnded}
                      submitting={submitting || logging}
                      canLogCallSentiment={canLogCallSentiment}
                      hasValidationErrors={hasValidationErrors}
                    />
                  )}
                </div>
              )}
            </div>
          );
        }}
      />
      <style jsx>{messagingDashboard}</style>
    </>
  ) : null;
};

OngoingCallBar.defaultProps = {
  client: null
};

OngoingCallBar.propTypes = {
  online: PropTypes.bool.isRequired,
  client: PropTypes.instanceOf(Object),
  updateCallData: PropTypes.func.isRequired,
  updateConference: PropTypes.func.isRequired,
  drag: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  pubNub: PropTypes.instanceOf(Object).isRequired,
  position: PropTypes.instanceOf(Object).isRequired,
  updateCallCampaignState: PropTypes.func.isRequired,
  currentCallData: PropTypes.instanceOf(Object).isRequired,
  telnyxAudioRef: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ auth, pubNub: { pubNub }, telnyxClient: { client } }) => {
  return { auth, pubNub, client };
};

export default connect(mapStateToProps, {
  updateCallData,
  updateConference,
  provisionConference
})(OngoingCallBar);
