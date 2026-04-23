import PropTypes from "prop-types";
import { Field } from "react-final-form";

import RadioInput from "../../../../components/inputs/radioInput";
import AnimationWrapper from "../../../common/animations/animationWrapper";
import CollapsibleWrapper from "../../../common/animations/collapsibleWrapper";
import SpeechComponent from "../../../../components/fields/speechComponent/index";

const ToSavedMessage = ({ values, form, name, online, disabled }) => {
  const action = "to_saved_message";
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
          label="Sent to a recorded message"
          labelClassName="radio-button-label"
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
              speech={values.saved_message}
              speechFieldName="saved_message"
              speechTextFieldLabel="Enter message"
              speechUrl={values.saved_message_url}
              formatFieldName="saved_message_format"
              speechUrlFieldName="saved_message_url"
              speechText={values.saved_message_text}
              speechTextFieldName="saved_message_text"
              format={values.saved_message_format.value}
              voiceType={values.saved_message_voice_type}
              voiceTypeFieldName="saved_message_voice_type"
              formatLabel={`<span class="label-text">Select format for message audio</span>`}
            />
          </CollapsibleWrapper>
        ) : null}
      </AnimationWrapper>
    </>
  );
};

ToSavedMessage.defaultProps = { disabled: false };

ToSavedMessage.propTypes = {
  disabled: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  name: PropTypes.string.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default ToSavedMessage;
