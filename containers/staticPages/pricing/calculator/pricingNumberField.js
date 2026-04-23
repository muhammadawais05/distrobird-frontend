import PropTypes from "prop-types";
import { Field } from "react-final-form";

import Image from "../../../../components/image";
import NumberInput from "../../../../components/inputs/numberInput";

import counterSubImage from "../../../../public/images/counter-sub.svg";
import counterAddImage from "../../../../public/images/counter-add.svg";

const PricingNumberField = ({ min, max, form, disabled, required, fieldName, placeholder, decimalPlaces }) => {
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
    if (`${values[fieldName]}`.includes(".")) newValue = newValue.toFixed(decimalPlaces);
    form.change(fieldName, newValue);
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
    if (`${values[fieldName]}`.includes(".")) newValue = newValue.toFixed(decimalPlaces);
    form.change(fieldName, newValue);
    return undefined;
  };

  return (
    <>
      <div className="counter-action" onClick={onDecrement}>
        <Image alt="counter reduce action icon" src={counterSubImage} />
      </div>

      <div className="input-text-wrapper">
        <Field
          min={min}
          disabled
          max={max}
          name={fieldName}
          component={NumberInput}
          placeholder={placeholder}
          decimalPlaces={decimalPlaces}
          className="input-text counter-input"
          isInteger={decimalPlaces === undefined}
          validate={(value) => {
            if (required) {
              return value ? undefined : "This field is required";
            }
            return undefined;
          }}
        />
      </div>
      <div className="counter-action" onClick={onIncrement}>
        <Image alt="counter add action icon" src={counterAddImage} />
      </div>
    </>
  );
};

PricingNumberField.defaultProps = {
  max: undefined,
  min: undefined,
  disabled: false,
  placeholder: "",
  required: false,
  decimalPlaces: undefined
};

PricingNumberField.propTypes = {
  max: PropTypes.number,
  min: PropTypes.number,
  disabled: PropTypes.bool,
  required: PropTypes.bool,
  placeholder: PropTypes.string,
  decimalPlaces: PropTypes.number,
  fieldName: PropTypes.string.isRequired,
  form: PropTypes.instanceOf(Object).isRequired
};

export default PricingNumberField;
