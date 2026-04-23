import PropTypes from "prop-types";
import { useRef, useEffect, useCallback } from "react";

const TextArea = ({
  meta,
  input,
  onBlur,
  onFocus,
  onChange,
  disabled,
  password,
  className,
  onKeyDown,
  placeholder,
  setInsertMethod
}) => {
  const inputRef = useRef();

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
      <textarea
        onBlur={blur}
        ref={inputRef}
        onFocus={focus}
        name={input.name}
        onChange={change}
        disabled={disabled}
        value={input.value}
        onKeyDown={onKeyDown}
        placeholder={placeholder || ""}
        type={password ? "password" : "text"}
        className={`${className}${`${meta.touched ? `${meta.valid ? "" : " error"}` : ""}`}`}
      />
      {meta.error && meta.touched && <p className="error-text">{meta.error}</p>}
      {meta.submitError && <p className="error-text">{meta.submitError}</p>}
    </>
  );
};

TextArea.defaultProps = {
  meta: {},
  input: {},
  className: "",
  password: false,
  disabled: false,
  placeholder: "",
  onBlur: undefined,
  onFocus: undefined,
  onChange: undefined,
  onKeyDown: undefined,
  setInsertMethod: undefined
};

TextArea.propTypes = {
  onBlur: PropTypes.func,
  onFocus: PropTypes.func,
  onChange: PropTypes.func,
  password: PropTypes.bool,
  disabled: PropTypes.bool,
  onKeyDown: PropTypes.func,
  className: PropTypes.string,
  placeholder: PropTypes.string,
  setInsertMethod: PropTypes.func,
  meta: PropTypes.objectOf(PropTypes.any),
  input: PropTypes.objectOf(PropTypes.any)
};

export default TextArea;
