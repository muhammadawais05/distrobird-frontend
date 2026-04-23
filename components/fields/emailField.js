import PropTypes from "prop-types";
import { Field } from "react-final-form";

import TextInput from "../inputs/textInput";
import AsyncValidateTextInput from "./asyncTextInput";
import { required, validateEmail, validateOrgEmail, composeValidators } from "../../lib/resourceUtil/auth";

export default function EmailField({
  id,
  name,
  error,
  onBlur,
  change,
  disabled,
  validate,
  labelText,
  className,
  isOrgEmail,
  placeholder,
  defaultValue,
  validateField,
  asyncValidateField,
  containerClassName,
  setOnAsyncValidation,
  setIsAsyncValidatingState
}) {
  const onChange = (e) => {
    const val = e.target.value.trim();
    change(name, val);
  };

  return (
    <>
      {labelText && (
        <label className="input-label" htmlFor="work-email">
          <div className="label-text">{labelText}</div>
        </label>
      )}
      {asyncValidateField ? (
        <AsyncValidateTextInput
          id={id}
          name={name}
          error={error}
          onBlur={onBlur}
          onChange={onChange}
          className={className}
          placeholder={placeholder}
          defaultValue={defaultValue}
          containerClassName={containerClassName}
          setOnAsyncValidation={setOnAsyncValidation}
          setAsyncValidatingState={setIsAsyncValidatingState}
          validate={
            validateField
              ? validate ||
                (isOrgEmail
                  ? composeValidators(required, validateEmail, validateOrgEmail)
                  : composeValidators(required, validateEmail))
              : undefined
          }
        />
      ) : (
        <Field
          id={id}
          type="text"
          name={name}
          onChange={onChange}
          disabled={disabled}
          component={TextInput}
          className={className}
          placeholder={placeholder}
          defaultValue={defaultValue || undefined}
          validate={
            validateField
              ? validate ||
                (isOrgEmail
                  ? composeValidators(required, validateEmail, validateOrgEmail)
                  : composeValidators(required, validateEmail))
              : undefined
          }
        />
      )}
    </>
  );
}

EmailField.defaultProps = {
  name: "email",
  id: undefined,
  disabled: false,
  error: undefined,
  defaultValue: "",
  onBlur: undefined,
  isOrgEmail: false,
  validate: undefined,
  labelText: undefined,
  placeholder: undefined,
  containerClassName: "",
  className: "input-text",
  validateField: undefined,
  asyncValidateField: false,
  setOnAsyncValidation: undefined,
  setIsAsyncValidatingState: undefined
};

EmailField.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  onBlur: PropTypes.func,
  error: PropTypes.string,
  validate: PropTypes.func,
  disabled: PropTypes.bool,
  isOrgEmail: PropTypes.bool,
  labelText: PropTypes.string,
  className: PropTypes.string,
  placeholder: PropTypes.string,
  validateField: PropTypes.bool,
  defaultValue: PropTypes.string,
  change: PropTypes.func.isRequired,
  asyncValidateField: PropTypes.bool,
  setOnAsyncValidation: PropTypes.func,
  containerClassName: PropTypes.string,
  setIsAsyncValidatingState: PropTypes.func
};
