import PropTypes from "prop-types"; // don't need this if we aren't inserting html
import { useCallback } from "react";

import { doNothing, isEnterKeyEvent } from "../../lib/object";

// Handles checkboxes used as Field component or normal checkboxes
const CheckboxSlider = ({
  id,
  name,
  meta,
  input,
  label,
  checked,
  onChange,
  disabled,
  className,
  renderLabel,
  labelClassName,
  wrapperClassName
}) => {
  const handleChange = useCallback(
    (event) => {
      return disabled || (onChange ? onChange(event) : input.onChange(event.target.checked));
    },
    [disabled, input, onChange]
  );

  const onLabelClick = useCallback(() => {
    if (!disabled) {
      handleChange({
        preventDefault: doNothing,
        target: {
          name: input?.name || name,
          checked: !(input?.value || checked)
        },
        currentTarget: {
          name: input?.name || name,
          checked: !(input?.value || checked)
        }
      });
    }
  }, [checked, disabled, handleChange, input?.name, input?.value, name]);

  const renderDefaultLabel = () => {
    if (!label) return null;

    return (
      <label
        htmlFor={id}
        onClick={onLabelClick}
        className={labelClassName || ""}
        onKeyUp={(e) => isEnterKeyEvent(e) && onLabelClick()}
      >
        {label}
      </label>
    );
  };

  return (
    <>
      <section className={wrapperClassName}>
        <input
          {...input}
          id={id}
          type="checkbox"
          disabled={disabled}
          className={className}
          onChange={handleChange}
          name={input ? input.name : name}
          checked={input ? input.value : checked}
        />
        <b className="b switch" />
        <b className="b track" />
      </section>
      {renderLabel ? renderLabel(onLabelClick) : renderDefaultLabel()}
      {meta.error && meta.touched && <p className="error-text">{meta.error}</p>}
      {meta.submitError && <p className="error-text">{meta.submitError}</p>}
    </>
  );
};

CheckboxSlider.defaultProps = {
  name: "",
  meta: {},
  label: "",
  className: "",
  id: undefined,
  checked: false,
  disabled: false,
  input: undefined,
  labelClassName: "",
  onChange: undefined,
  renderLabel: undefined,
  wrapperClassName: "toggle"
};

CheckboxSlider.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  checked: PropTypes.bool,
  disabled: PropTypes.bool,
  onChange: PropTypes.func,
  renderLabel: PropTypes.func,
  className: PropTypes.string,
  labelClassName: PropTypes.string,
  wrapperClassName: PropTypes.string,
  meta: PropTypes.instanceOf(Object),
  input: PropTypes.objectOf(PropTypes.any),
  label: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Object)])
};

export default CheckboxSlider;
