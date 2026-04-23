import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useCallback } from "react";

import Image from "../../../../components/image";
import { checkMemberCan } from "../../../common/can/member";
import Checkbox from "../../../../components/inputs/checkbox";
import useAppName from "../../../../components/hooks/useAppName";
import RadioInput from "../../../../components/inputs/radioInput";
import AnimationWrapper from "../../../common/animations/animationWrapper";
import { TRANSCRIBE_CONFERENCE } from "../../../../config/ability/constants";
import CollapsibleWrapper from "../../../common/animations/collapsibleWrapper";
import SpeechComponent from "../../../../components/fields/speechComponent/index";
import icons8BuyUpgradeImage from "../../../../public/images/icons8-buy-upgrade.svg";
import FeatureUpgradeTrigger from "../../../../components/payment/featureUpgradeTrigger1";

const transcribeOptions = ["Yes", "No"];
const transcribeActions = [TRANSCRIBE_CONFERENCE];

const CallRecord = ({ auth, form, online, values }) => {
  const appName = useAppName();

  const canTranscribeConference = checkMemberCan({
    auth,
    actions: transcribeActions
  });

  const renderUpgradeTrigger = useCallback(
    () => (
      <FeatureUpgradeTrigger
        permissionValue
        productKey="voice"
        featureKey="call_transcriptions"
        permissionKey="call_transcriptions_allowed"
        title="Upgrade to unlock call transcription"
      />
    ),
    []
  );

  return (
    <>
      <div className="input-group">
        <div className="checkbox-group">
          <Field
            type="checkbox"
            name="record_call"
            className="checkbox"
            component={Checkbox}
            labelclassname="checkbox-label"
            label="<b>Enable call recording</b>"
          />
        </div>
        <AnimationWrapper>
          {values.record_call ? (
            <CollapsibleWrapper wrapperClassName="input-sub-group offset">
              <p>
                <span className="upgrade-dropdown">
                  <span className={canTranscribeConference ? "" : "opacity-h"}>Transcribe Audio</span>
                  {!canTranscribeConference && (
                    <div className="upgrade-container">
                      <Image alt="" src={icons8BuyUpgradeImage} />
                      {renderUpgradeTrigger()}
                    </div>
                  )}
                </span>
              </p>
              <div className="radio-button-group">
                {transcribeOptions.map((value) => (
                  <div key={value} className="radio-button-wrapper">
                    <Field
                      type="radio"
                      value={value}
                      label={value}
                      name="transcribe_call"
                      component={RadioInput}
                      className="radio-button"
                      disabled={!canTranscribeConference}
                      labelClassName={`radio-button-label${canTranscribeConference ? "" : " opacity-h"}`}
                    />
                  </div>
                ))}
              </div>
            </CollapsibleWrapper>
          ) : null}
        </AnimationWrapper>
      </div>
      <AnimationWrapper>
        {values.record_call ? (
          <CollapsibleWrapper wrapperClassName="input-group">
            <div className="checkbox-group">
              <Field
                type="checkbox"
                className="checkbox"
                component={Checkbox}
                labelclassname="checkbox-label"
                name="notify_caller_of_recording"
                label={`<b>Notify caller that the call is being recorded by the ${appName} user</b>`}
              />
            </div>
            <AnimationWrapper>
              {values.notify_caller_of_recording ? (
                <CollapsibleWrapper wrapperClassName="input-sub-group offset">
                  <SpeechComponent
                    form={form}
                    withWrapper
                    online={online}
                    values={values}
                    allowDefaultOption
                    speech={values.call_record_notification}
                    speechTextFieldLabel="Enter notification"
                    speechFieldName="call_record_notification"
                    speechUrl={values.call_record_notification_url}
                    speechUrlFieldName="call_record_notification_url"
                    speechText={values.call_record_notification_text}
                    formatFieldName="call_record_notification_format"
                    speechTextFieldName="call_record_notification_text"
                    format={values.call_record_notification_format.value}
                    voiceType={values.call_record_notification_voice_type}
                    voiceTypeFieldName="call_record_notification_voice_type"
                    formatLabel="<span>Select format for notification</span>"
                  />
                </CollapsibleWrapper>
              ) : null}
            </AnimationWrapper>
          </CollapsibleWrapper>
        ) : null}
      </AnimationWrapper>
    </>
  );
};

CallRecord.propTypes = {
  online: PropTypes.bool.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default CallRecord;
