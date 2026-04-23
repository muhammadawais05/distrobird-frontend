import PropTypes from "prop-types";
import { Field } from "react-final-form";

import TextInput from "../inputs/textInput";
import AsyncValidate from "../asyncValidate";

import loader from "../css/loader";

// Just a thin wrapper for async validations
const AsyncValidateTextInput = ({
  id,
  name,
  error,
  onBlur,
  onFocus,
  onClick,
  disabled,
  validate,
  onChange,
  className,
  placeholder,
  defaultValue,
  hideErrorText,
  containerClassName,
  setOnAsyncValidation,
  setAsyncValidatingState
}) => {
  const onFieldBlur = (e, onAsyncValidation) => {
    if (disabled) return;

    if (error) {
      onAsyncValidation({
        asyncErrorMessage: "",
        asyncValidating: false,
        asyncWarningMessage: ""
      });
    } else {
      onBlur(e, onAsyncValidation);
    }
  };

  const renderField = ({ asyncValidating, asyncErrorMessage, onAsyncValidation, asyncWarningMessage }) => (
    <Field
      id={id}
      name={name}
      type="text"
      onFocus={onFocus}
      onClick={onClick}
      onChange={onChange}
      validate={validate}
      component={TextInput}
      className={className}
      placeholder={placeholder}
      defaultValue={defaultValue}
      hideErrorText={hideErrorText}
      /// For async validations
      asyncErrorMessage={asyncErrorMessage}
      asyncWarningMessage={asyncWarningMessage}
      onBlur={(e) => onFieldBlur(e, onAsyncValidation)}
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
            <div className={`${showSpinner ? "has-spinner" : ""} ${containerClassName}`}>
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

AsyncValidateTextInput.defaultProps = {
  id: undefined,
  disabled: false,
  defaultValue: "",
  error: undefined,
  onFocus: undefined,
  onClick: undefined,
  validate: undefined,
  containerClassName: "",
  setOnAsyncValidation: undefined
};

AsyncValidateTextInput.propTypes = {
  id: PropTypes.string,
  error: PropTypes.string,
  onFocus: PropTypes.func,
  onClick: PropTypes.func,
  validate: PropTypes.func,
  disabled: PropTypes.bool,
  defaultValue: PropTypes.string,
  name: PropTypes.string.isRequired,
  onBlur: PropTypes.func.isRequired,
  onChange: PropTypes.func.isRequired,
  setOnAsyncValidation: PropTypes.func,
  containerClassName: PropTypes.string,
  className: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  setAsyncValidatingState: PropTypes.func.isRequired
};

export default AsyncValidateTextInput;
