import PropTypes from "prop-types";
import { Field } from "react-final-form";

import TextArea from "../../../../components/inputs/textarea";
import RadioInput from "../../../../components/inputs/radioInput";
import AnimationWrapper from "../../../common/animations/animationWrapper";
import CollapsibleWrapper from "../../../common/animations/collapsibleWrapper";
import SpeechComponent from "../../../../components/fields/speechComponent/index";

const ToTextback = ({ values, form, name, online, disabled }) => {
  const action = "textback";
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
          label="Send SMS (Textback)"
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
              speech={values.textback_confirmation}
              speechFieldName="textback_confirmation"
              speechUrl={values.textback_confirmation_url}
              formatFieldName="textback_confirmation_format"
              speechUrlFieldName="textback_confirmation_url"
              speechText={values.textback_confirmation_text}
              speechTextFieldName="textback_confirmation_text"
              format={values.textback_confirmation_format.value}
              voiceType={values.textback_confirmation_voice_type}
              speechTextFieldLabel="Enter text-back confirmation"
              voiceTypeFieldName="textback_confirmation_voice_type"
              formatLabel={`<span class="label-text">Select format for text-back confirmation</span>`}
            />
            <label className="input-label">
              <span className="label-text">Text-back message</span>
            </label>
            <Field
              component={TextArea}
              name="textback_message"
              className="input-textarea"
              validate={(value) =>
                value ? undefined : "Text back message is required"
              }
            />
          </CollapsibleWrapper>
        ) : null}
      </AnimationWrapper>
    </>
  );
};

ToTextback.defaultProps = { disabled: false };

ToTextback.propTypes = {
  disabled: PropTypes.bool,
  name: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default ToTextback;
