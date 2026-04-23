import PropTypes from "prop-types";
import { useState } from "react";
import { Field } from "react-final-form";

import TextArea from "../../../../../components/inputs/textarea";
import TextInput from "../../../../../components/inputs/textInput";
import NumberInput from "../../../../../components/inputs/numberInput";
import SelectField from "../../../../../components/fields/selectField";

const validator = (required) => {
  if (required) {
    return (value) => (value ? undefined : "This is required");
  }
  return () => undefined;
};

const PlaybookField = ({ value, field }) => {
  const [opened, setOpened] = useState(true);

  const { label, options, required, field_type, answer } = value;
  const fieldType = field_type?.value || field_type;

  const toggleOpened = () => setOpened(!opened);

  return (
    <div className="dropdown-menu-background">
      <div
        className={`dropdown-menu-input-container${opened ? " active" : ""}`}
      >
        {fieldType === "single_line" && (
          <>
            <div className="dropdown-menu-input-container-header">
              <span>{label}</span>
              <i
                aria-hidden="true"
                onClick={toggleOpened}
                className={opened ? "fas fa-angle-down" : "fas fa-angle-up"}
              />
            </div>
            <div className="dropdown-menu-toggle-input-inner-container">
              <Field
                component={TextInput}
                name={`${field}.answer`}
                className="dropdown-control"
                validate={validator(required)}
              />
            </div>
          </>
        )}
        {fieldType === "multi_line" && (
          <>
            <div className="dropdown-menu-input-container-header">
              <span>{label}</span>
              <i
                aria-hidden="true"
                onClick={toggleOpened}
                className={opened ? "fas fa-angle-down" : "fas fa-angle-up"}
              />
            </div>
            <div className="dropdown-menu-toggle-input-inner-container">
              <Field
                rows={3}
                component={TextArea}
                name={`${field}.answer`}
                className="dropdown-control"
                validate={validator(required)}
              />
            </div>
          </>
        )}
        {fieldType === "number" && (
          <>
            <div className="dropdown-menu-input-container-header">
              <span>{label}</span>
              <i
                aria-hidden="true"
                onClick={toggleOpened}
                className={opened ? "fas fa-angle-down" : "fas fa-angle-up"}
              />
            </div>
            <div className="dropdown-menu-toggle-input-inner-container">
              <Field
                component={NumberInput}
                name={`${field}.answer`}
                className="dropdown-control"
                validate={validator(required)}
              />
            </div>
          </>
        )}
        {fieldType === "radio" && (
          <>
            <div className="dropdown-menu-input-container-header">
              <span>{label}</span>
              <i
                aria-hidden="true"
                onClick={toggleOpened}
                className={opened ? "fas fa-angle-down" : "fas fa-angle-up"}
              />
            </div>
            <div className="dropdown-menu-toggle-input-inner-container">
              {options.map((option, index) => (
                <Field
                  type="radio"
                  name={`${field}.answer`}
                  validate={validator(required)}
                  key={`${option.value}-${index}`}
                  render={({ input }) => (
                    <label
                      className="container"
                      htmlFor={`${field}.answer`}
                      onClick={() => input.onChange(option.value)}
                    >
                      {option.value}
                      <input
                        type="radio"
                        id={`${field}.answer`}
                        checked={answer === option.value}
                      />
                      <span className="checkmark" />
                    </label>
                  )}
                />
              ))}
            </div>
          </>
        )}
        {fieldType === "checkbox" && (
          <div className="dropdown-menu-script-inner no-h-padding">
            <Field
              type="checkbox"
              name={`${field}.answer`}
              render={({ input }) => (
                <label
                  htmlFor={`${field}.answer`}
                  className="container-check"
                  onClick={() => input.onChange(!input.checked)}
                >
                  <b
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  >
                    {label}
                  </b>
                  <input
                    type="checkbox"
                    id={`${field}.answer`}
                    checked={input.checked}
                  />
                  <span className="checkmark-check" />
                </label>
              )}
            />
          </div>
        )}
        {fieldType === "select" && (
          <>
            <div className="dropdown-menu-input-container-header">
              <span>{label}</span>
              <i
                aria-hidden="true"
                onClick={toggleOpened}
                className={opened ? "fas fa-angle-down" : "fas fa-angle-up"}
              />
            </div>
            <div className="dropdown-menu-toggle-input-inner-container">
              <SelectField
                darkMode
                usePortal
                options={options}
                name={`${field}.answer`}
                validate={validator(required)}
                getOptionValue={(option) => option.value}
                getOptionLabel={(option) => option.value}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

PlaybookField.propTypes = {
  change: PropTypes.func.isRequired,
  field: PropTypes.string.isRequired,
  value: PropTypes.instanceOf(Object).isRequired
};

export default PlaybookField;
