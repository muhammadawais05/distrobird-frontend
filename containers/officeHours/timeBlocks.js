import PropTypes from "prop-types";
import { useState, useRef } from "react";
import { Field, FormSpy } from "react-final-form";
import { FieldArray } from "react-final-form-arrays";

import DatePicker from "../../components/inputs/datePicker";
import { daysOfWeek } from "../../lib/resourceUtil/officeHours";
import AnimationsWrapper from "../common/animations/animationWrapper";
import CollapsibleWrapper from "../common/animations/collapsibleWrapper";

const OPTIONS = {
  noCalendar: true,
  dateFormat: "h:i K"
};

const newDate = (key) => {
  const date = new Date();
  date.setHours(key === "from" ? 9 : 17);
  date.setMinutes(0);
  date.setSeconds(0);
  return date;
};

const minDate = (fields, idx) => {
  let date = fields.value[idx].from;
  if (Array.isArray(date)) [date] = date;
  return date;
};

const maxDate = (fields, idx) => {
  let date = fields.value[idx].to;
  if (Array.isArray(date)) [date] = date;
  return date;
};

const TimeBlocks = ({
  auth,
  errors,
  disabled,
  renderOptions,
  tooltipContent,
  availabilityText,
  specifyHoursText,
  availabilityOptions,
  specificHoursOption,
  availabilityFieldName
}) => {
  const [currentDay, setCurrentDay] = useState("monday");

  const changeCurrentDay = (day) => setCurrentDay(day);

  const days = useRef(Object.keys(daysOfWeek));

  const validate = (value, values) => {
    if (value === specificHoursOption.value && !Object.keys(daysOfWeek).some((day) => values[day]?.length > 0)) {
      return " ";
    }

    return undefined;
  };

  return (
    <>
      {renderOptions({
        auth,
        disabled,
        validate,
        tooltipContent,
        availabilityText,
        availabilityOptions,
        availabilityFieldName
      })}
      <AnimationsWrapper>
        <FormSpy subscription={{ values: true }}>
          {({ values }) => (
            <div className="input-group">
              {values[availabilityFieldName] === specificHoursOption.value && (
                <CollapsibleWrapper wrapperClassName="input-sub-group">
                  <label className="input-label">
                    <span className="label-text">{specifyHoursText}</span>
                  </label>
                  {errors[availabilityFieldName]?.length > 0 && <p className="error-toast">Please make a selection</p>}
                  <div className="office-hours-block">
                    <div className="checkbox-select-group">
                      {days.current.map((dayOfWeek) => (
                        <label
                          key={dayOfWeek}
                          onClick={() => changeCurrentDay(dayOfWeek)}
                          className={`checkbox-select-label${dayOfWeek === currentDay ? " check-selected" : ""}`}
                        >
                          {daysOfWeek[dayOfWeek]}
                        </label>
                      ))}
                    </div>
                    {days.current.map((day) => {
                      if (day !== currentDay) return undefined;

                      return (
                        <FieldArray name={day} key={day}>
                          {({ fields }) => {
                            return fields.length ? (
                              <>
                                {fields.map((field, index) => (
                                  <CollapsibleWrapper key={field} uuid={field}>
                                    <div className="custom-date-block">
                                      <div className="settings-dual-input-group">
                                        <div className="static-input-group">
                                          <div className="static-content left">From</div>
                                          <Field
                                            name={`${field}.from`}
                                            render={({ input, meta }) => (
                                              <DatePicker
                                                withTime
                                                value={input.value}
                                                onChange={input.onChange}
                                                placeholder="Select time..."
                                                className={`select-option static-left time-input${
                                                  meta.touched && meta.invalid ? " error" : ""
                                                }`}
                                                options={{
                                                  ...OPTIONS,
                                                  maxDate: maxDate(fields, index)
                                                }}
                                              />
                                            )}
                                          />
                                        </div>
                                        <div className="static-input-group">
                                          <div className="static-content left">To</div>
                                          <Field
                                            name={`${field}.to`}
                                            render={({ input, meta }) => (
                                              <DatePicker
                                                withTime
                                                value={input.value}
                                                onChange={input.onChange}
                                                placeholder="Select time..."
                                                className={`select-option static-left time-input${
                                                  meta.touched && meta.invalid ? " error" : ""
                                                }`}
                                                options={{
                                                  ...OPTIONS,
                                                  minDate: minDate(fields, index)
                                                }}
                                              />
                                            )}
                                          />
                                        </div>
                                      </div>
                                    </div>
                                    <p className="settings-addition-link">
                                      {!disabled && index === fields.length - 1 ? (
                                        <>
                                          <a
                                            className="add-time-block"
                                            onClick={() => {
                                              fields.push({
                                                to: newDate("to"),
                                                from: newDate("from")
                                              });
                                            }}
                                          >
                                            + Add new time block
                                          </a>
                                          &nbsp; • &nbsp;
                                        </>
                                      ) : (
                                        ""
                                      )}
                                      {!disabled && (
                                        <a className="remove-time-block" onClick={() => fields.remove(index)}>
                                          Remove time block
                                        </a>
                                      )}
                                    </p>
                                  </CollapsibleWrapper>
                                ))}
                              </>
                            ) : (
                              <>
                                {!disabled && (
                                  <>
                                    <div className="custom-date-block" />
                                    <p className="settings-addition-link">
                                      <a
                                        className="add-time-block"
                                        onClick={() =>
                                          fields.push({
                                            to: newDate("to"),
                                            from: newDate("from")
                                          })
                                        }
                                      >
                                        + Add new time block
                                      </a>
                                    </p>
                                  </>
                                )}
                              </>
                            );
                          }}
                        </FieldArray>
                      );
                    })}
                  </div>
                </CollapsibleWrapper>
              )}
            </div>
          )}
        </FormSpy>
      </AnimationsWrapper>
    </>
  );
};

TimeBlocks.defaultProps = {
  auth: undefined,
  disabled: false,
  tooltipContent: undefined,
  availabilityText: undefined,
  specifyHoursText: "Specify hours"
};

TimeBlocks.propTypes = {
  disabled: PropTypes.bool,
  tooltipContent: PropTypes.string,
  auth: PropTypes.instanceOf(Object),
  availabilityText: PropTypes.string,
  specifyHoursText: PropTypes.string,
  renderOptions: PropTypes.func.isRequired,
  errors: PropTypes.instanceOf(Object).isRequired,
  availabilityFieldName: PropTypes.string.isRequired,
  availabilityOptions: PropTypes.instanceOf(Array).isRequired,
  specificHoursOption: PropTypes.instanceOf(Object).isRequired
};
export default TimeBlocks;
