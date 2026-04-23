import PropTypes from "prop-types";
import AsyncSelect from "react-select/async";
import { useRef, useMemo, useState, useCallback } from "react";

const AsyncSelectInput = ({
  meta,
  input,
  value,
  error,
  multi,
  darkMode,
  disabled,
  onChange,
  errorMsg,
  className,
  showValue,
  clearable,
  usePortal,
  searchable,
  loadOptions,
  placeholder,
  defaultValue,
  cacheOptions,
  defaultOptions,
  getOptionLabel,
  getOptionValue,
  backspaceRemovesValue
}) => {
  const wrapper = useRef();
  const [focused, setFocused] = useState(false);

  const onInputFocus = useCallback(
    (event) => {
      setFocused(true);
      input?.onFocus(event);
    },
    [input]
  );

  const onInputBlur = useCallback(() => {
    setFocused(false);
  }, []);

  const styleProps = useMemo(() => {
    let borderColor;
    if (darkMode) {
      borderColor = "rgba(228, 228, 228, 0.11)";
    } else {
      if (focused) {
        borderColor = "1var(--border-color-hover)";
      }
      borderColor = "var(--border-color-button)";
    }

    const errorColor = "var(--accent-color-two)";
    const obj = {
      control: (base, state) => ({
        ...base,
        boxShadow: "none",
        "&:hover": {
          borderColor: "#000"
        },
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: meta?.touched && meta?.invalid ? errorColor : state.isFocused ? "#000" : borderColor
      }),
      menu: (base) => ({
        ...base,
        zIndex: 100,
        animation: "selectFadeIn 0.2s ease-in-out"
      })
    };
    if (usePortal)
      obj.menuPortal = (base) => ({
        ...base,
        left: 0,
        top: "100%",
        zIndex: 4001
      });
    return obj;
  }, [darkMode, usePortal, focused, meta?.touched, meta?.invalid]);

  const theme = useCallback(
    (base) => {
      const obj = { ...base };
      if (darkMode) {
        obj.colors = {
          ...base.colors,
          primary: "#f3f3f5",
          neutral0: "#1b2127",
          primary25: "#393e45",
          neutral5: "#f5f5f52e",
          primary50: "#f5f5f52e",
          neutral80: "#ffffff8c",
          neutral10: "#f5f5f52e"
        };
      }
      return obj;
    },
    [darkMode]
  );

  const errorComponent = useMemo(() => <p className="text-danger"> {errorMsg} </p>, [errorMsg]);

  return (
    <div style={{ position: "relative" }} ref={wrapper}>
      <AsyncSelect
        theme={theme}
        isMulti={multi}
        name={input?.name}
        styles={styleProps}
        onBlur={onInputBlur}
        menuPlacement="auto"
        isDisabled={disabled}
        className={className}
        onFocus={onInputFocus}
        isClearable={clearable}
        placeholder={placeholder}
        loadOptions={loadOptions}
        isSearchable={searchable}
        cacheOptions={cacheOptions}
        defaultValue={defaultValue}
        value={input?.value || value}
        defaultOptions={defaultOptions}
        getOptionLabel={getOptionLabel}
        getOptionValue={getOptionValue}
        controlShouldRenderValue={showValue}
        onChange={onChange || input.onChange}
        backspaceRemovesValue={backspaceRemovesValue}
        menuPortalTarget={usePortal ? wrapper.current : undefined}
      />
      {error ? errorComponent : ""}
      {meta.error && meta.touched && <p className="error-text">{meta.error}</p>}
      {meta.submitError && <p className="error-text">{meta.submitError}</p>}
    </div>
  );
};

AsyncSelectInput.defaultProps = {
  meta: {},
  multi: false,
  className: "",
  showValue: true,
  disabled: false,
  darkMode: false,
  usePortal: false,
  clearable: false,
  input: undefined,
  value: undefined,
  searchable: false,
  cacheOptions: true,
  onChange: undefined,
  loadOptions: undefined,
  defaultValue: undefined,
  defaultOptions: undefined,
  getOptionValue: undefined,
  getOptionLabel: undefined,
  backspaceRemovesValue: true,
  placeholder: "Select an option"
};

AsyncSelectInput.propTypes = {
  multi: PropTypes.bool,
  disabled: PropTypes.bool,
  darkMode: PropTypes.bool,
  onChange: PropTypes.func,
  showValue: PropTypes.bool,
  usePortal: PropTypes.bool,
  clearable: PropTypes.bool,
  searchable: PropTypes.bool,
  loadOptions: PropTypes.func,
  className: PropTypes.string,
  cacheOptions: PropTypes.bool,
  placeholder: PropTypes.string,
  getOptionLabel: PropTypes.func,
  getOptionValue: PropTypes.func,
  input: PropTypes.instanceOf(Object),
  value: PropTypes.instanceOf(Object),
  backspaceRemovesValue: PropTypes.bool,
  meta: PropTypes.objectOf(PropTypes.any),
  defaultValue: PropTypes.instanceOf(Array),
  defaultOptions: PropTypes.instanceOf(Array)
};

export default AsyncSelectInput;
