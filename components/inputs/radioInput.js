import PropTypes from "prop-types";

import { doNothing } from "../../lib/object";

const RadioInput = (props) => {
  const { meta, input, label, checked, onChange, disabled, className, renderLabel, labelClassName } = props;
  const handleChange = (event) => {
    if (disabled) return;

    if (onChange) {
      onChange(event);
    } else {
      input.onChange(event);
    }
  };

  const handleLabelClick = () => {
    if (input.checked || disabled) return;

    handleChange({
      preventDefault: doNothing,
      target: { value: input.value },
      currentTarget: { value: input.value }
    });
  };

  const renderDefaultLabel = () => {
    if (!label) return null;

    return (
      <label aria-label="label" onClick={handleLabelClick} className={labelClassName || ""}>
        {label}
      </label>
    );
  };

  return (
    <>
      <input
        {...input}
        type="radio"
        disabled={disabled}
        className={className}
        onChange={handleChange}
        checked={input ? input.checked : checked}
      />
      {renderLabel ? renderLabel(handleLabelClick) : renderDefaultLabel()}
      {meta.error && meta.touched && <p className="error-text">{meta.error}</p>}
      {meta.submitError && <p className="error-text">{meta.submitError}</p>}
    </>
  );
};

RadioInput.defaultProps = {
  meta: {},
  input: {},
  className: "",
  checked: false,
  disabled: false,
  label: undefined,
  onChange: undefined,
  renderLabel: undefined,
  labelClassName: undefined
};

RadioInput.propTypes = {
  checked: PropTypes.bool,
  label: PropTypes.string,
  onChange: PropTypes.func,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  renderLabel: PropTypes.func,
  labelClassName: PropTypes.string,
  meta: PropTypes.instanceOf(Object),
  input: PropTypes.objectOf(PropTypes.any)
};

export default RadioInput;
