import PropTypes from "prop-types";
import { Field } from "react-final-form";

import { doNothing } from "../../lib/object";

const AvailabilityOptions = ({ availabilityText, availabilityOptions, disabled, validate, availabilityFieldName }) => {
  const renderOption = ({ input, option }) => (
    <label
      onClick={() => {
        if (!disabled) input.onChange(option.value);
      }}
      className={`settings-radio-custom ${input.checked ? " active" : ""}`}
    >
      <input type="radio" disabled={disabled} onChange={doNothing} className="input-text" checked={input.checked} />
      <div className="settings-radio-content">
        <span className="label-text">{option.label}</span>
      </div>
    </label>
  );

  return (
    <div className="settings-dual-input-group">
      <label className="input-label">
        <span className="label-text">{availabilityText}</span>
      </label>
      {availabilityOptions.map((option) => (
        <div key={option.value} className="input-group">
          <Field
            type="radio"
            option={option}
            validate={validate}
            disabled={disabled}
            value={option.value}
            component={renderOption}
            name={availabilityFieldName}
          />
        </div>
      ))}
    </div>
  );
};

AvailabilityOptions.propTypes = {
  validate: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired,
  availabilityText: PropTypes.string.isRequired,
  availabilityFieldName: PropTypes.string.isRequired,
  availabilityOptions: PropTypes.instanceOf(Array).isRequired
};

export default AvailabilityOptions;
