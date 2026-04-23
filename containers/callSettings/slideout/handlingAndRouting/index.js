import PropTypes from "prop-types";

import Routing from "./routingOptions";
import HandlingOptions from "./handlingOptions";
import FallbackOptions from "./fallbackOptions";
import { titleize } from "../../../../lib/object";
import { isSendToApp } from "../../../../lib/resourceUtil/callSettings";
import SpeechComponent from "../../../../components/fields/speechComponent/index";

const HandlingAndRouting = ({
  form,
  auth,
  online,
  values,
  callableId,
  callSetting,
  callableType,
  openOrderingModal,
  destroyMediaAttachment
}) => {
  return (
    <>
      <div className="unlink-template-notification all-round">
        <div className="unlink-msg-wrapper">
          <p>
            {`Configure call settings that will only apply to this ${callableType} during
            office hours`}
          </p>
        </div>
      </div>
      <div className="input-group">
        <label className="input-label">
          <div className="label-text">Welcome greeting</div>
        </label>
        <p className="input-info-text">
          {`A welcome greeting is the first thing callers hear when they reach
          your team. E.g. "Thanks for calling ${titleize(auth.organization.attributes.name)}."`}
        </p>
        <div className="input-sub-group">
          <SpeechComponent
            form={form}
            withWrapper
            doNotValidate
            online={online}
            values={values}
            unset={destroyMediaAttachment}
            speech={values.welcome_greeting}
            speechFieldName="welcome_greeting"
            speechUrl={values.welcome_greeting_url}
            speechUrlFieldName="welcome_greeting_url"
            speechText={values.welcome_greeting_text}
            formatFieldName="welcome_greeting_format"
            speechTextFieldName="welcome_greeting_text"
            speechTextFieldLabel="Enter welcome greeting"
            format={values.welcome_greeting_format.value}
            voiceType={values.welcome_greeting_voice_type}
            voiceTypeFieldName="welcome_greeting_voice_type"
            formatLabel={`<span class="label-text">Select format for welcome greeting</span>`}
          />
        </div>
      </div>
      <hr className="settings-divider" />
      <HandlingOptions
        auth={auth}
        form={form}
        values={values}
        online={online}
        change={form.change}
        callableId={callableId}
        callSetting={callSetting}
        callableType={callableType}
      />
      {isSendToApp(values) ? (
        <>
          {callableType === "team" ? (
            <Routing auth={auth} rankingType="calls" openOrderingModal={openOrderingModal} />
          ) : (
            ""
          )}
          <FallbackOptions
            auth={auth}
            form={form}
            values={values}
            online={online}
            change={form.change}
            callableId={callableId}
            callableType={callableType}
          />
        </>
      ) : (
        ""
      )}
    </>
  );
};

HandlingAndRouting.propTypes = {
  online: PropTypes.bool.isRequired,
  callableId: PropTypes.number.isRequired,
  callableType: PropTypes.string.isRequired,
  openOrderingModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  destroyMediaAttachment: PropTypes.func.isRequired,
  callSetting: PropTypes.instanceOf(Object).isRequired
};

export default HandlingAndRouting;
