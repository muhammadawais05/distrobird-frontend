import PropTypes from "prop-types";
import AsyncCreatableSelect from "react-select/async-creatable";
import { useRef, useMemo, useState, useCallback } from "react";

import { doNothing } from "../../../lib/object";

const AsyncCreatableSelectInput = ({
  input,
  error,
  meta,
  multi,
  styles,
  onBlur,
  options,
  onFocus,
  errorMsg,
  onChange,
  clearable,
  usePortal,
  isLoading,
  searchable,
  components,
  placeholder,
  loadOptions,
  defaultOptions,
  loadingMessage,
  getOptionLabel,
  getOptionValue,
  noOptionsMessage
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
    let border = "1px solid var(--border-color-button)";

    if (focused) border = "1px solid #000";

    const errorColor = "1px solid var(--accent-color-two)";

    const obj = {
      control: (base) => ({
        ...base,
        height: "100%",
        marginBottom: 0,
        boxShadow: "none",
        minWidth: "18rem",
        minHeight: "none",
        cursor: "pointer",
        color: "var(--text-color-primary)",
        "&:hover": { border: "1px solid #000" },
        border: meta?.touched && meta?.invalid ? errorColor : border
      }),
      placeholder: (base) => ({
        ...base,
        fontWeight: 400,
        fontSize: "1.08rem",
        letterSpacing: ".03rem",
        fontFamily: "var(--font-regular)",
        color: "var(--text-color-primary)",
        textRendering: "optimizeLegibility"
      }),
      menu: (base) => ({
        ...base,
        zIndex: 100,
        fontSize: "1.08rem",
        animation: "selectFadeIn 0.2s ease-in-out"
      })
    };
    if (usePortal)
      obj.menuPortal = (base) => ({
        ...base,
        left: 0,
        top: "34px",
        zIndex: 4001
      });
    return obj;
  }, [meta, focused, usePortal]);

  const errorComponent = useMemo(() => <p className="text-danger"> {errorMsg} </p>, [errorMsg]);

  return (
    <div style={{ position: "relative" }} ref={wrapper}>
      <AsyncCreatableSelect
        cacheOptions
        isMulti={multi}
        name={input.name}
        styles={styleProps}
        onBlur={onInputBlur}
        // options={options}
        onFocus={onInputFocus}
        isClearable={clearable}
        // isLoading={isLoading}
        isSearchable={searchable}
        placeholder={placeholder}
        loadOptions={loadOptions}
        // components={components}
        value={input.value || null}
        defaultOptions={defaultOptions}
        // getOptionValue={getOptionValue}
        // loadingMessage={loadingMessage}
        // onInputChange={handleInputChange}
        onChange={onChange || input.onChange}
        // noOptionsMessage={noOptionsMessage}
        // getOptionLabel={getOptionLabel} // This is affecting how label is displayed... makes label blank
        menuPortalTarget={usePortal ? wrapper.current : undefined}
      />
      {error ? errorComponent : ""}
      {meta.error && meta.touched && <p className="error-text">{meta.error}</p>}
      {meta.submitError && <p className="error-text">{meta.submitError}</p>}
    </div>
  );
};

AsyncCreatableSelectInput.defaultProps = {
  meta: {},
  styles: {},
  multi: false,
  components: {},
  usePortal: false,
  clearable: false,
  onBlur: doNothing,
  searchable: false,
  onFocus: doNothing,
  //isLoading: false,
  defaultOptions: undefined,
  getOptionValue: doNothing,
  getOptionLabel: doNothing,
  //getOptionValue: undefined,
  placeholder: "Select an option",
  loadingMessage: () => "Loading...",
  noOptionsMessage: () => "No Option"
};

AsyncCreatableSelectInput.propTypes = {
  multi: PropTypes.bool,
  onBlur: PropTypes.func,
  onFocus: PropTypes.func,
  usePortal: PropTypes.bool,
  clearable: PropTypes.bool,
  searchable: PropTypes.bool,
  // isLoading: PropTypes.bool,
  placeholder: PropTypes.string,
  getOptionValue: PropTypes.func,
  loadingMessage: PropTypes.func,
  getOptionLabel: PropTypes.func,
  noOptionsMessage: PropTypes.func,
  meta: PropTypes.objectOf(PropTypes.any),
  components: PropTypes.instanceOf(Object),
  defaultOptions: PropTypes.instanceOf(Array),
  styles: PropTypes.objectOf(PropTypes.object),
  //handleInputChange: PropTypes.func.isRequired,
  input: PropTypes.instanceOf(Object).isRequired
  //options: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default AsyncCreatableSelectInput;
