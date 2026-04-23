import PropTypes from "prop-types";
import { useRef, useMemo, useEffect, useCallback } from "react";

const TextInput = ({
  id,
  meta,
  name,
  value,
  input,
  onBlur,
  onFocus,
  onClick,
  invalid,
  disabled,
  readOnly,
  onChange,
  tabIndex,
  fieldType,
  className,
  placeholder,
  hideErrorText,
  setInsertMethod,
  asyncErrorMessage,
  asyncWarningMessage
}) => {
  const inputRef = useRef();

  const hasAsyncErrorMessage = useMemo(() => asyncErrorMessage.trim().length > 1, [asyncErrorMessage]);
  const hasAsyncWarningMessage = useMemo(() => asyncWarningMessage.trim().length > 1, [asyncWarningMessage]);

  const insertAtCursor = useCallback(
    (val) => {
      // TODO remove this as we no longer support IE
      // IE support
      // TODO:: IE REQUIRES TESTING
      if (document.selection) {
        inputRef.current.focus();
        const sel = document.selection.createRange();
        sel.text = val;
      }
      // MOZILLA and others
      else if (inputRef.current.selectionStart || inputRef.current.selectionStart === 0) {
        const endPos = inputRef.current.selectionEnd;
        const startPos = inputRef.current.selectionStart;
        const newValue = input.value.substring(0, startPos) + val + input.value.substring(endPos, input.value.length);
        input.onChange(newValue);
        setTimeout(() => {
          inputRef.current.selectionStart = startPos + val.length;
          inputRef.current.selectionEnd = startPos + val.length;
          inputRef.current.focus();
        });
      } else {
        input.onChange(input.value + val);
      }
    },
    [input]
  );

  useEffect(() => {
    if (setInsertMethod) setInsertMethod(insertAtCursor);
  }, [insertAtCursor, setInsertMethod]);

  const getErrorClass = useCallback(() => {
    if (invalid.trim.length || hasAsyncErrorMessage || (meta.touched && meta.invalid)) {
      return " is-danger";
    }
    return "";
  }, [meta, invalid, hasAsyncErrorMessage]);

  const change = useCallback(
    (event) => {
      if (onChange) {
        onChange(event);
      } else {
        input.onChange(event.currentTarget.value);
      }
    },
    [onChange, input]
  );

  const blur = useCallback(
    (event) => {
      if (onBlur) onBlur(event);
      if (input.onBlur) input.onBlur(event);
    },
    [onBlur, input]
  );

  const focus = useCallback(
    (event) => {
      if (onFocus) onFocus(event, input.name);
      if (input.onFocus) input.onFocus(event);
    },
    [onFocus, input]
  );

  return (
    <>
      <input
        id={id}
        onBlur={blur}
        ref={inputRef}
        onFocus={focus}
        onClick={onClick}
        onChange={change}
        tabIndex={tabIndex}
        disabled={disabled}
        readOnly={readOnly}
        placeholder={placeholder}
        name={input?.name || name}
        value={input?.value || value}
        type={fieldType || input.type || "text"}
        className={`${className}${getErrorClass()}`}
      />
      {meta.error && meta.error.trim() && meta.touched && !hideErrorText && (
        <p className="help is-danger">{meta.error}</p>
      )}
      {hasAsyncErrorMessage && <p className="help is-danger">{asyncErrorMessage}</p>}
      {hasAsyncWarningMessage && <p className="warning-text">{asyncWarningMessage}</p>}
      {/*{meta.submitError && !meta.dirtySinceLastSubmit && (*/}
      {/*  <p className="error-text">{meta.submitError}</p>*/}
      {/*)}*/}
      {meta.submitError && !meta.dirtySinceLastSubmit && <p className="help is-danger">{meta.submitError}</p>}
      {/* // todo who is using this? */}
      {invalid.trim().length > 1 && <p className="help is-danger">{invalid}</p>}
    </>
  );
};

TextInput.defaultProps = {
  id: "",
  name: "",
  meta: {},
  input: {},
  value: "",
  invalid: "",
  className: "",
  disabled: false,
  readOnly: false,
  onBlur: undefined,
  onFocus: undefined,
  onClick: undefined,
  tabIndex: undefined,
  onChange: undefined,
  placeholder: "Value",
  fieldType: undefined,
  hideErrorText: false, // TODO: do we need this
  asyncErrorMessage: "",
  asyncWarningMessage: "",
  setInsertMethod: undefined
};

TextInput.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  onBlur: PropTypes.func,
  onFocus: PropTypes.func,
  value: PropTypes.string,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  readOnly: PropTypes.bool,
  onChange: PropTypes.func,
  invalid: PropTypes.string,
  tabIndex: PropTypes.string,
  className: PropTypes.string,
  fieldType: PropTypes.string,
  hideErrorText: PropTypes.bool,
  placeholder: PropTypes.string,
  setInsertMethod: PropTypes.func,
  asyncErrorMessage: PropTypes.string,
  asyncWarningMessage: PropTypes.string,
  meta: PropTypes.objectOf(PropTypes.any),
  input: PropTypes.objectOf(PropTypes.any)
};

export default TextInput;
