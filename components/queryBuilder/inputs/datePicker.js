import dayjs from "dayjs";
import PropTypes from "prop-types";
import isString from "lodash/isString";
import { useEffect } from "react";

import DatePickerInput from "../../inputs/datePicker";

const DatePicker = ({
  value,
  onChange,
  operator: { label, filterOperatorKey, maxRange }
}) => {
  const onDateChange = (date) => {
    let validationError = null;
    if (date) {
      let newDate = isString(date) ? date : dayjs(date[0]).format("YYYY-MM-DD");

      if (filterOperatorKey === "between_date") {
        newDate = [newDate];
        if (Array.isArray(date) && date[1]) {
          newDate.push(dayjs(date[1]).format("YYYY-MM-DD"));
        } else {
          validationError = "has incomplete range";
        }
      }

      let desc = `${label} `;
      if (filterOperatorKey === "between_date") {
        desc += `${dayjs(newDate[0], "YYYY-MM-DD").format(
          "ddd MMM D YYYY"
        )} and ${dayjs(newDate[1], "YYYY-MM-DD").format("ddd MMM D YYYY")}`;
      } else {
        desc += dayjs(newDate, "YYYY-MM-DD").format("ddd MMM D YYYY");
      }
      onChange(newDate, desc, validationError);
    } else {
      validationError = "is missing value";
      onChange(date, label, validationError);
    }
  };

  const getOptions = () => {
    const options = {
      inline: true,
      altInput: true,
      allowInput: false,
      altFormat: "F j, Y",
      altInputClass: "input-text"
    };
    if (filterOperatorKey == "between_date") {
      options.mode = "range";
      if (maxRange && value) {
        if (value.length === 1) {
          options.maxDate = dayjs(value[0])
            .add(maxRange, "day")
            .format("YYYY-MM-DD");
          options.minDate = dayjs(value[0])
            .subtract(maxRange, "day")
            .format("YYYY-MM-DD");
        } else {
          options.maxDate = undefined;
          options.minDate = undefined;
        }
      }
    } else {
      options.mode = "single";
    }

    return options;
  };

  // when component is initalized without date, use today
  const getDate = () => value || dayjs().format("YYYY-MM-DD");

  // NOTE: Run only on mount
  // NOTE: Notify expression builder of default date on mount
  useEffect(() => {
    onDateChange(getDate());
  }, []);

  return (
    <DatePickerInput
      value={getDate()}
      options={getOptions()}
      onChange={onDateChange}
    />
  );
};

DatePicker.defaultProps = {
  value: null
};

DatePicker.propTypes = {
  onChange: PropTypes.func.isRequired,
  operator: PropTypes.instanceOf(Object).isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Array)])
};

export default DatePicker;
