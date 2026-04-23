import PropTypes from "prop-types";
import Flatpickr from "react-flatpickr";

import "flatpickr/dist/flatpickr.min.css";
import datePickerStyles from "../css/relay-datepicker";
// import datePickerStyles from "../css/relay-datepicker-inline"; // todo remove and remove file?

const DatePicker = ({
  meta,
  name,
  style,
  value,
  input,
  options,
  onChange,
  withTime,
  disabled,
  className,
  placeholder,
  autoComplete
}) => {
  const onDateChange = (date) =>
    onChange ? onChange(date) : input.onChange(date);

  return (
    <>
      <Flatpickr
        style={style}
        options={options}
        disabled={disabled}
        className={className}
        onChange={onDateChange}
        placeholder={placeholder}
        data-enable-time={withTime}
        name={input?.name ? input.name : name}
        autoComplete={autoComplete ? "on" : "off"}
        value={input?.value ? input.value : value}
      />
      {meta.error && meta.dirty && (
        <span className="error-text">{meta.error}</span>
      )}
      {meta.submitError && (
        <span className="error-text">{meta.submitError}</span>
      )}
      <style jsx>{datePickerStyles}</style>
    </>
  );
};

DatePicker.defaultProps = {
  meta: {},
  value: "",
  style: {},
  options: {},
  className: "",
  withTime: false,
  disabled: false,
  input: undefined,
  autoComplete: true,
  onChange: undefined,
  placeholder: "Select date..."
};

DatePicker.propTypes = {
  onChange: PropTypes.func,
  withTime: PropTypes.bool,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  autoComplete: PropTypes.bool,
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.instanceOf(Array),
    PropTypes.instanceOf(Object)
  ]),
  placeholder: PropTypes.string,
  meta: PropTypes.instanceOf(Object),
  style: PropTypes.instanceOf(Object),
  input: PropTypes.instanceOf(Object),
  options: PropTypes.instanceOf(Object)
};

export default DatePicker;
