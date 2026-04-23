import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useRef, createRef } from "react";

import NumberInput from "../../../components/inputs/numberInput";

const ConfirmationCodeInput = ({ form, isOnboarding, numOfFields }) => {
  const codeRefs = useRef(
    Array(numOfFields)
      .fill()
      .map(() => createRef())
  );

  const onChange = (e) => {
    form.change(e.target.name, e.target.value);
    const index = parseInt(e.target.name.split("_")[1]);
    if (e.target.value) {
      if (index < numOfFields) codeRefs.current[index].current.focus();
    } else if (index > 1) {
      codeRefs.current[index - 2].current.focus();
    }
  };

  const getOtpInputFields = () => {
    const ary = [];
    for (let i = 1; i < numOfFields + 1; i += 1) {
      ary.push(
        <Field
          min={0}
          max={9}
          isInteger
          autoFocus
          type="text"
          id={`code_${i}`}
          key={`code_${i}`}
          name={`code_${i}`}
          onChange={onChange}
          className="input-text"
          component={NumberInput}
          ref={codeRefs.current[i - 1]}
        />
      );
    }
    return ary;
  };

  return <div className={`${isOnboarding ? "onboarding-" : ""}verification-input`}>{getOtpInputFields()}</div>;
};

ConfirmationCodeInput.defaultProps = {
  isOnboarding: false
};

ConfirmationCodeInput.propTypes = {
  isOnboarding: PropTypes.bool,
  numOfFields: PropTypes.number.isRequired,
  form: PropTypes.instanceOf(Object).isRequired
};

export default ConfirmationCodeInput;
