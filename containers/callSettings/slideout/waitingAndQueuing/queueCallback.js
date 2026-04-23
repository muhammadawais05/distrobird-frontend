import PropTypes from "prop-types";
import { Field } from "react-final-form";

import Image from "../../../../components/image";
import NumberInput from "../../../../components/inputs/numberInput";
import CheckboxSlider from "../../../../components/inputs/checkboxSlider";
import tooltipIconImage from "../../../../public/images/tooltip-icon.svg";
import AnimationWrapper from "../../../common/animations/animationWrapper";
import SpeechComponent from "../../../../components/fields/speechComponent";
import CollapsibleWrapper from "../../../common/animations/collapsibleWrapper";
import { callSettingsFields } from "../../../../lib/resourceUtil/callSettings";

const QueueCallback = ({ form, values, online, callableType }) => (
  <>
    <div className="input-group">
      <div className="radio-button-group y-axis">
        <label className="input-label">
          <div className="toggle-block is-marginless">
            <Field
              className="check"
              component={CheckboxSlider}
              name="enable_queue_callback"
              wrapperClassName="toggle has-tooltip"
              renderLabel={(onLabelClick) => {
                return (
                  <label className="toggle-text input-label">
                    &nbsp;{" "}
                    <span
                      className="label-text"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onLabelClick();
                      }}
                    >
                      Enable queue call-back
                    </span>
                    <div className="tooltip-group ">
                      <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                      <div className="tooltip-content">
                        Give callers the option to request a callback while maintaining their position on the queue.
                        <div className="tooltip-content-ext" />
                      </div>
                    </div>
                  </label>
                );
              }}
            />
          </div>
        </label>
      </div>
      <AnimationWrapper>
        {values.enable_queue_callback ? (
          <>
            <CollapsibleWrapper element="p" wrapperClassName="input-info-text">
              <>Specify a keypress to initiate callback request</>
            </CollapsibleWrapper>
            <CollapsibleWrapper wrapperClassName="static-input-group small">
              <>
                <div className="static-content left">Key to press</div>
                <Field
                  max={9}
                  isInteger
                  component={NumberInput}
                  name="queue_callback_key"
                  className="input-text static-left"
                  validate={(value) =>
                    value === undefined || value === "" || value === null ? "Key is required" : undefined
                  }
                  onChange={(_, value) => {
                    if (value === undefined || value === "" || value === null) {
                      form.change("queue_callback_key", undefined);
                    } else if (`${value}`.length <= 1) {
                      form.change("queue_callback_key", value);
                    }
                  }}
                />
              </>
            </CollapsibleWrapper>
          </>
        ) : null}
      </AnimationWrapper>
    </div>
    <hr className="settings-divider" />
    <AnimationWrapper>
      {callSettingsFields.callback_confirmation[callableType] && values.enable_queue_callback ? (
        <CollapsibleWrapper wrapperClassName="input-group">
          <label className="input-label">Set callback confirmation</label>
          <div className="input-sub-group">
            <SpeechComponent
              form={form}
              withWrapper
              online={online}
              values={values}
              allowDefaultOption
              speech={values.callback_confirmation}
              speechFieldName="callback_confirmation"
              speechUrl={values.callback_confirmation_url}
              speechUrlFieldName="callback_confirmation_url"
              speechText={values.callback_confirmation_text}
              formatFieldName="callback_confirmation_format"
              speechTextFieldName="callback_confirmation_text"
              format={values.callback_confirmation_format.value}
              voiceType={values.callback_confirmation_voice_type}
              voiceTypeFieldName="callback_confirmation_voice_type"
              speechTextFieldLabel="Enter callback confirmation message"
              formatLabel={`<span class="label-text">Select format for callback confirmation message</span>`}
            />
          </div>
          <hr className="settings-divider" />
        </CollapsibleWrapper>
      ) : null}
    </AnimationWrapper>
  </>
);

QueueCallback.propTypes = {
  online: PropTypes.bool.isRequired,
  callableType: PropTypes.string.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default QueueCallback;
