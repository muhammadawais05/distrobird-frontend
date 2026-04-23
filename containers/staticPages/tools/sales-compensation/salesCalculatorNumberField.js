import PropTypes from "prop-types";
import { Field } from "react-final-form";

import NumberInput from "../../../../components/inputs/numberInput";

const SalesCalculatorNumberField = ({
  min,
  max,
  form,
  disabled,
  required,
  onChange,
  fieldName,
  className,
  placeholder,
  defaultValue,
  decimalPlaces
}) => {
  const onIncrement = () => {
    if (disabled) return;

    const { values } = form.getState();
    const currentValue = values[fieldName]
      ? `${values[fieldName]}`.includes(".")
        ? parseFloat(values[fieldName])
        : parseInt(values[fieldName])
      : 0;
    if (max !== undefined && currentValue === max) return undefined;
    let newValue = currentValue + 1;
    if (`${values[fieldName]}`.includes("."))
      newValue = newValue.toFixed(decimalPlaces);
    onChange ? onChange("", newValue) : form.change(fieldName, newValue);
    return undefined;
  };

  const onDecrement = () => {
    if (disabled) return;

    const { values } = form.getState();
    const currentValue = values[fieldName]
      ? `${values[fieldName]}`.includes(".")
        ? parseFloat(values[fieldName])
        : parseInt(values[fieldName])
      : 0;
    if (min !== undefined && currentValue === min) return undefined;
    let newValue = currentValue - 1;
    if (`${values[fieldName]}`.includes("."))
      newValue = newValue.toFixed(decimalPlaces);
    onChange ? onChange("", newValue) : form.change(fieldName, newValue);
    return undefined;
  };

  return (
    <>
      <button type="button" className="calc-btn" onClick={onDecrement}>
        −
      </button>
      <div className="input-text-wrapper">
        <Field
          min={min}
          max={max}
          name={fieldName}
          onChange={onChange}
          disabled={disabled}
          className={className}
          component={NumberInput}
          placeholder={placeholder}
          defaultValue={defaultValue}
          decimalPlaces={decimalPlaces}
          isInteger={decimalPlaces === undefined}
          validate={(value) => {
            if (required) {
              return value ? undefined : "This field is required";
            }
            return undefined;
          }}
        />
      </div>
      <button type="button" className="calc-btn" onClick={onIncrement}>
        +
      </button>
    </>
  );
};

SalesCalculatorNumberField.defaultProps = {
  className: "",
  max: undefined,
  min: undefined,
  disabled: false,
  placeholder: "",
  required: false,
  defaultValue: null,
  onChange: undefined,
  decimalPlaces: undefined
};

SalesCalculatorNumberField.propTypes = {
  max: PropTypes.number,
  min: PropTypes.number,
  disabled: PropTypes.bool,
  onChange: PropTypes.func,
  required: PropTypes.bool,
  className: PropTypes.string,
  placeholder: PropTypes.string,
  defaultValue: PropTypes.number,
  decimalPlaces: PropTypes.number,
  fieldName: PropTypes.string.isRequired,
  form: PropTypes.instanceOf(Object).isRequired
};

export default SalesCalculatorNumberField;
