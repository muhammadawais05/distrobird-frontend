import PropTypes from "prop-types";
import { Field } from "react-final-form";

import IvrKeys from "./ivrKeys";
import RadioInput from "../../../../components/inputs/radioInput";
import AnimationWrapper from "../../../common/animations/animationWrapper";
import { callSettingsFields } from "../../../../lib/resourceUtil/callSettings";
import CollapsibleWrapper from "../../../common/animations/collapsibleWrapper";
import SpeechComponent from "../../../../components/fields/speechComponent/index";

const ToIvrMenu = ({ name, form, auth, online, values, disabled, callableId, callSetting, callableType }) => {
  const action = "to_ivr_menu";

  return (
    <>
      <div className="radio-button-wrapper">
        <Field
          name={name}
          type="radio"
          value={action}
          disabled={disabled}
          component={RadioInput}
          className="radio-button"
          labelClassName="radio-button-label"
          label="To an automated response menu"
        />
      </div>
      <AnimationWrapper>
        {values[name] === action ? (
          <CollapsibleWrapper wrapperClassName="input-sub-group offset">
            <SpeechComponent
              form={form}
              withWrapper
              online={online}
              values={values}
              speech={values.ivr_initial_greeting}
              speechFieldName="ivr_initial_greeting"
              speechUrl={values.ivr_initial_greeting_url}
              speechUrlFieldName="ivr_initial_greeting_url"
              formatFieldName="ivr_initial_greeting_format"
              speechText={values.ivr_initial_greeting_text}
              speechTextFieldName="ivr_initial_greeting_text"
              speechTextFieldLabel="Enter IVR initial greeting"
              format={values.ivr_initial_greeting_format.value}
              voiceType={values.ivr_initial_greeting_voice_type}
              voiceTypeFieldName="ivr_initial_greeting_voice_type"
              formatLabel={`<span class="label-text">Select format IVR initial greeting</span>`}
            />
            {callSettingsFields.ivr_keys[callableType] ? (
              <IvrKeys
                auth={auth}
                form={form}
                online={online}
                values={values}
                callableId={callableId}
                callSetting={callSetting}
              />
            ) : (
              ""
            )}
          </CollapsibleWrapper>
        ) : null}
      </AnimationWrapper>
    </>
  );
};

ToIvrMenu.defaultProps = { disabled: false };

ToIvrMenu.propTypes = {
  disabled: PropTypes.bool,
  name: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  callableId: PropTypes.number.isRequired,
  callableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  callSetting: PropTypes.instanceOf(Object).isRequired
};

export default ToIvrMenu;
