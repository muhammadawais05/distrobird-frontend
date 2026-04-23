import PropTypes from "prop-types";
import { Field } from "react-final-form";

import AsyncValidate from "../asyncValidate";

import loader from "../css/loader";
import PhoneInput from "./phoneInput";

// Just a thin wrapper for async validations
const AsyncValidatePhoneInput = ({
  id,
  name,
  error,
  onBlur,
  disabled,
  validate,
  formChange,
  targetName,
  placeholder,
  defaultValue,
  inputClassName,
  setOnAsyncValidation,
  setAsyncValidatingState
}) => {
  const onFieldBlur = (onAsyncValidation) => {
    if (error) {
      onAsyncValidation({
        asyncErrorMessage: "",
        asyncValidating: false,
        asyncWarningMessage: ""
      });
    } else {
      onBlur(onAsyncValidation);
    }
  };

  const renderField = ({ asyncValidating, asyncErrorMessage, onAsyncValidation, asyncWarningMessage }) => (
    <Field
      id={id}
      name={name}
      validate={validate}
      component={PhoneInput}
      targetName={targetName}
      formChange={formChange}
      placeholder={placeholder}
      defaultValue={defaultValue}
      inputClassName={inputClassName}
      asyncErrorMessage={asyncErrorMessage}
      asyncWarningMessage={asyncWarningMessage}
      onBlur={() => onFieldBlur(onAsyncValidation)}
      disabled={disabled || (asyncValidating && !asyncErrorMessage.length)}
    />
  );

  renderField.propTypes = {
    asyncValidating: PropTypes.bool.isRequired,
    onAsyncValidation: PropTypes.func.isRequired,
    asyncErrorMessage: PropTypes.string.isRequired,
    asyncWarningMessage: PropTypes.string.isRequired
  };

  return (
    <>
      <AsyncValidate
        setOnAsyncValidation={setOnAsyncValidation}
        setAsyncValidatingState={setAsyncValidatingState}
        render={({ asyncValidating, asyncErrorMessage, onAsyncValidation, asyncWarningMessage }) => {
          const showSpinner = asyncValidating && !asyncErrorMessage.length;
          return (
            <div className={`${showSpinner ? "has-spinner" : ""}`}>
              {renderField({
                asyncValidating,
                asyncErrorMessage,
                onAsyncValidation,
                asyncWarningMessage
              })}
              {showSpinner && (
                <div className="lds-ring">
                  <div />
                  <div />
                  <div />
                  <div />
                </div>
              )}
            </div>
          );
        }}
      />
      <style jsx>{loader}</style>
    </>
  );
};

AsyncValidatePhoneInput.defaultProps = {
  disabled: false,
  error: undefined,
  inputClassName: "",
  validate: undefined,
  placeholder: undefined,
  defaultValue: undefined,
  setOnAsyncValidation: undefined
};

AsyncValidatePhoneInput.propTypes = {
  error: PropTypes.string,
  validate: PropTypes.func,
  disabled: PropTypes.bool,
  placeholder: PropTypes.string,
  defaultValue: PropTypes.string,
  id: PropTypes.string.isRequired,
  inputClassName: PropTypes.string,
  name: PropTypes.string.isRequired,
  onBlur: PropTypes.func.isRequired,
  setOnAsyncValidation: PropTypes.func,
  formChange: PropTypes.func.isRequired,
  targetName: PropTypes.string.isRequired,
  setAsyncValidatingState: PropTypes.func.isRequired
};

export default AsyncValidatePhoneInput;
