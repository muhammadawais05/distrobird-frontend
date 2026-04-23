import PropTypes from "prop-types";
import { Field } from "react-final-form";

import Image from "../../../../components/image";
import NumberInput from "../../../../components/inputs/numberInput";
import tooltipIconImage from "../../../../public/images/tooltip-icon.svg";
import CheckboxSlider from "../../../../components/inputs/checkboxSlider";
import AnimationWrapper from "../../../common/animations/animationWrapper";
import CollapsibleWrapper from "../../../common/animations/collapsibleWrapper";

const QueueToVoicemail = ({ form, values }) => (
  <>
    <div className="input-group">
      <div className="radio-button-group y-axis">
        <label className="input-label">
          <div className="toggle-block is-marginless">
            <Field
              className="check"
              component={CheckboxSlider}
              labelClassName="toggle-text"
              name="enable_queue_to_voicemail"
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
                      Enable queue to voicemail
                    </span>
                    <div className="tooltip-group ">
                      <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                      <div className="tooltip-content">
                        Give callers the option to go straight to voicemail without waiting in queue.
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
        {values.enable_queue_to_voicemail ? (
          <>
            <CollapsibleWrapper element="p" wrapperClassName="input-info-text">
              <>Specify keypress to initiate queue to voicemail</>
            </CollapsibleWrapper>
            <CollapsibleWrapper wrapperClassName="static-input-group small">
              <>
                <div className="static-content left">Key to press</div>
                <Field
                  max={9}
                  isInteger
                  component={NumberInput}
                  name="queue_to_voicemail_key"
                  className="input-text static-left"
                  validate={(value) =>
                    value === undefined || value === "" || value === null ? "Key is required" : undefined
                  }
                  onChange={(_, value) => {
                    if (value === undefined || value === "" || value === null) {
                      form.change("queue_to_voicemail_key", undefined);
                    } else if (`${value}`.length <= 1) {
                      form.change("queue_to_voicemail_key", value);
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
  </>
);

QueueToVoicemail.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default QueueToVoicemail;
