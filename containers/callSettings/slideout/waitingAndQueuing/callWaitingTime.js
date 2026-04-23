import PropTypes from "prop-types";
import { Field } from "react-final-form";

import NumberInput from "../../../../components/inputs/numberInput";
import CheckboxSlider from "../../../../components/inputs/checkboxSlider";
import AnimationWrapper from "../../../common/animations/animationWrapper";
import CollapsibleWrapper from "../../../common/animations/collapsibleWrapper";

const CallWaitingTime = ({ values }) => {
  return (
    <>
      <div className="input-group">
        <div className="radio-button-group y-axis">
          <label className="input-label">
            <div className="toggle-block is-marginless">
              <Field
                className="check"
                component={CheckboxSlider}
                labelClassName="toggle-text"
                name="enable_waiting_time_limit"
                label="Maximum call waiting time"
              />
            </div>
          </label>
        </div>
        <AnimationWrapper>
          {values.enable_waiting_time_limit && (
            <>
              <CollapsibleWrapper
                element="p"
                wrapperClassName="input-info-text"
              >
                <>
                  Callers will be sent to fall-back menu when this time elapses
                </>
              </CollapsibleWrapper>
              <CollapsibleWrapper wrapperClassName="static-input-group">
                <Field
                  isInteger
                  component={NumberInput}
                  name="waiting_time_limit"
                  className="input-text static-right"
                  validate={(value) =>
                    value === undefined ? "Required" : undefined
                  }
                />
                <div className="static-content right">mins</div>
              </CollapsibleWrapper>
            </>
          )}
        </AnimationWrapper>
      </div>
      <hr className="settings-divider" />
    </>
  );
};

CallWaitingTime.propTypes = {
  values: PropTypes.instanceOf(Object).isRequired
};

export default CallWaitingTime;
