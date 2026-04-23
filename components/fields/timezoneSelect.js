import PropTypes from "prop-types";

import SelectField from "./selectField";
import { timeZones } from "../../config/timeZones";

const TimezoneSelect = ({ name, label, validate, disabled, defaultValue, labelClassName, labelWrapperClassName }) => (
  <>
    <label className={labelWrapperClassName}>
      <span className={labelClassName}>{label}</span>
    </label>
    <SelectField
      searchable
      name={name}
      disabled={disabled}
      validate={validate}
      options={timeZones}
      defaultValue={defaultValue}
    />
  </>
);

TimezoneSelect.defaultProps = {
  disabled: false,
  validate: undefined,
  label: "Set timezone",
  defaultValue: undefined,
  labelClassName: "label-text",
  labelWrapperClassName: "input-label"
};

TimezoneSelect.propTypes = {
  label: PropTypes.string,
  validate: PropTypes.func,
  disabled: PropTypes.bool,
  labelClassName: PropTypes.string,
  name: PropTypes.string.isRequired,
  labelWrapperClassName: PropTypes.string,
  defaultValue: PropTypes.instanceOf(Object)
};

export default TimezoneSelect;
