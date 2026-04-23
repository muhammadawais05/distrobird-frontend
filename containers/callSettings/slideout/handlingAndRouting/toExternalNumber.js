import PropTypes from "prop-types";
import { Field } from "react-final-form";

import {
  required,
  composeValidators,
  validatePhoneNumber
} from "../../../../lib/resourceUtil/auth";
import RadioInput from "../../../../components/inputs/radioInput";
import phoneInput from "../../../../components/fields/phoneInput";
import AnimationWrapper from "../../../common/animations/animationWrapper";
import CollapsibleWrapper from "../../../common/animations/collapsibleWrapper";

const ToExternalNumber = ({ values, change, name }) => {
  const action = "to_external_number";

  return (
    <>
      <div className="radio-button-wrapper">
        <Field
          name={name}
          type="radio"
          value={action}
          component={RadioInput}
          className="radio-button"
          labelClassName="radio-button-label"
          label="Forwarded to an external number"
        />
      </div>
      <AnimationWrapper>
        {values[name] === action ? (
          <CollapsibleWrapper wrapperClassName="input-sub-group offset">
            <label className="input-label">
              <span className="label-text">Enter external number</span>
            </label>
            <Field
              formChange={change}
              id="external_number"
              component={phoneInput}
              name="external_number"
              inputClassName="input-text"
              targetName="external_number"
              validate={composeValidators(required, validatePhoneNumber)}
            />
          </CollapsibleWrapper>
        ) : (
          ""
        )}
      </AnimationWrapper>
    </>
  );
};

ToExternalNumber.propTypes = {
  change: PropTypes.func.isRequired,
  name: PropTypes.string.isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default ToExternalNumber;
