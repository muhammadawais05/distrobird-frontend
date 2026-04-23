import PropTypes from "prop-types";
import { Field } from "react-final-form";

import phoneInput from "./phoneInput";
import { required, composeValidators, validatePhoneNumber } from "../../lib/resourceUtil/auth";

const PhoneNumberField = ({
  name,
  change,
  onBlur,
  disabled,
  labelText,
  setCountry,
  placeholder,
  requiredText,
  defaultValue,
  requiredField,
  defaultCountry,
  inputClassName
}) => {
  return (
    <section className="input-group">
      {labelText && (
        <label className="input-label">
          <div className="label-text">{labelText}</div>
        </label>
      )}
      <Field
        id={name}
        name={name}
        onBlur={onBlur}
        targetName={name}
        disabled={disabled}
        formChange={change}
        component={phoneInput}
        setCountry={setCountry}
        placeholder={placeholder}
        defaultValue={defaultValue}
        defaultCountry={defaultCountry}
        inputClassName={inputClassName}
        validate={
          requiredField
            ? composeValidators((value) => {
                const error = required(value);
                return error ? requiredText || error : undefined;
              }, validatePhoneNumber)
            : validatePhoneNumber
        }
      />
    </section>
  );
};

PhoneNumberField.defaultProps = {
  labelText: "",
  disabled: false,
  onBlur: undefined,
  setCountry: undefined,
  requiredText: undefined,
  defaultValue: undefined,
  defaultCountry: undefined,
  inputClassName: "input-text complete-registration"
};

PhoneNumberField.propTypes = {
  onBlur: PropTypes.func,
  disabled: PropTypes.bool,
  setCountry: PropTypes.bool,
  labelText: PropTypes.string,
  defaultValue: PropTypes.string,
  requiredText: PropTypes.string,
  defaultCountry: PropTypes.string,
  inputClassName: PropTypes.string,
  name: PropTypes.string.isRequired,
  change: PropTypes.func.isRequired,
  requiredField: PropTypes.bool.isRequired
};

export default PhoneNumberField;
