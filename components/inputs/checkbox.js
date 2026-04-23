import PropTypes from "prop-types";
import Parser from "html-react-parser"; // don't need this if we aren't inserting html

import { doNothing } from "../../lib/object";

// Handles checkboxes used as Field component or normal checkboxes
const Checkbox = ({
  id,
  meta,
  input,
  label,
  setRef,
  _index,
  checked,
  onClick,
  onChange,
  labelFor,
  disabled,
  className,
  labelclassname
}) => {
  const handleChange = (event) => {
    return onChange ? onChange(event) : input.onChange(event.target.checked);
  };

  const handleLabelClick = () => {
    if (disabled) return;

    handleChange({
      preventDefault: doNothing,
      target: { checked: !(input.checked || input.value), name: input.name },
      currentTarget: {
        checked: !(input.checked || input.value),
        name: input.name
      }
    });
  };

  return (
    <>
      <input
        {...input}
        id={id}
        ref={setRef}
        type="checkbox"
        _index={_index}
        onClick={onClick}
        disabled={disabled}
        className={className}
        onChange={handleChange}
        // Some inputs store their value in checked other in value
        checked={input.value || input.checked || checked}
      />

      {label ? (
        <label
          aria-label="label"
          onClick={handleLabelClick}
          htmlFor={labelFor || input.name}
          className={labelclassname || ""}
        >
          {Parser(label)}
        </label>
      ) : null}
      {meta.error && meta.touched && <p className="error-text">{meta.error}</p>}
      {meta.submitError && <p className="error-text">{meta.submitError}</p>}
    </>
  );
};

Checkbox.defaultProps = {
  meta: {},
  input: {},
  label: "",
  labelFor: "",
  className: "",
  id: undefined,
  checked: false, // used mainly when checkbox is used outside the form component
  disabled: false,
  type: "checkbox",
  setRef: undefined,
  _index: undefined,
  onClick: undefined,
  labelclassname: "",
  onChange: undefined
};

Checkbox.propTypes = {
  id: PropTypes.string,
  type: PropTypes.string,
  label: PropTypes.string,
  checked: PropTypes.bool,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  _index: PropTypes.number,
  onChange: PropTypes.func,
  labelFor: PropTypes.string,
  className: PropTypes.string,
  labelclassname: PropTypes.string,
  meta: PropTypes.instanceOf(Object),
  setRef: PropTypes.instanceOf(Object),
  input: PropTypes.objectOf(PropTypes.any)
};

export default Checkbox;
