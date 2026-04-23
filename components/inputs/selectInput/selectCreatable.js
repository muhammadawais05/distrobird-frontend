import PropTypes from "prop-types";
import Creatable from "react-select/creatable";

const defaultStyles = {
  control: {
    marginBottom: 0,
    height: "3.4rem",
    minHeight: "none",
    boxShadow: "none",
    minWidth: "18rem",
    cursor: "pointer",
    color: "var(--text-color-primary)",
    borderColor: "var(--border-color-button)"
  },
  placeholder: {
    fontWeight: 400,
    fontSize: "1.08rem",
    letterSpacing: ".03rem",
    color: "var(--text-color-primary)",
    fontFamily: "var(--font-regular)",
    textRendering: "optimizeLegibility"
  },
  indicatorSeparator: {
    display: "none"
  },
  menu: {
    zIndex: 100,
    fontSize: "1.08rem",
    animation: "selectFadeIn 0.2s ease-in-out"
  }
};

const SelectCreatable = (props) => {
  const { meta, input, options, multiple, onChange, usePortal, clearable, placeholder, handleInputChange } = props;
  const { touched, error } = meta;
  const hasError = touched && error;

  const { styles, ...otherProps } = props;

  const customStyles = {
    control: (base) => {
      const controlStyle = {
        ...base,
        ...defaultStyles.control,
        ...styles.control
      };
      if (hasError) controlStyle.borderColor = "red";
      return controlStyle;
    },
    placeholder: (base) => ({
      ...base,
      ...defaultStyles.placeholder,
      ...styles.placeholder
    }),
    indicatorSeparator: (base) => ({
      ...base,
      ...defaultStyles.indicatorSeparator,
      ...styles.indicatorSeparator
    }),
    menu: (base) => ({
      ...base,
      ...defaultStyles.menu,
      ...styles.menu
    })
  };

  if (usePortal) customStyles.menuPortal = (base) => ({ ...base, zIndex: 4001 });

  return (
    <>
      <Creatable
        {...otherProps}
        name={input.name}
        options={options}
        isMulti={multiple}
        styles={customStyles}
        isClearable={clearable}
        placeholder={placeholder}
        onInputChange={handleInputChange}
        onChange={onChange || input.onChange}
        value={input.value.value ? input.value : null} // deal with uncontrolled to controlled input
        menuPortalTarget={usePortal ? document.body : undefined}
      />
      {error && touched && <p className="error-text">{error}</p>}
      {meta.submitError && <p className="error-text">{meta.submitError}</p>}
    </>
  );
};

SelectCreatable.defaultProps = {
  styles: {},
  inputValue: "",
  meta: undefined,
  multiple: false,
  input: undefined,
  usePortal: false,
  clearable: false,
  onChange: undefined,
  placeholder: "Select an option"
};

SelectCreatable.propTypes = {
  onChange: PropTypes.bool,
  multiple: PropTypes.bool,
  usePortal: PropTypes.bool,
  clearable: PropTypes.bool,
  inputValue: PropTypes.string,
  placeholder: PropTypes.string,
  meta: PropTypes.instanceOf(Object),
  input: PropTypes.instanceOf(Object),
  styles: PropTypes.instanceOf(Object),
  handleInputChange: PropTypes.bool.isRequired,
  options: PropTypes.instanceOf(Object).isRequired
};

export default SelectCreatable;
