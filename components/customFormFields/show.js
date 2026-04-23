import PropTypes from "prop-types";
import { Field } from "react-final-form";

import Checkbox from "../inputs/checkbox";
import TextArea from "../inputs/textarea";
import TextInput from "../inputs/textInput";
import RadioInput from "../inputs/radioInput";
import NumberInput from "../inputs/numberInput";
import SelectField from "../fields/selectField";

const validator = (required) => {
  if (required) {
    return (value) => (value ? undefined : "This is required");
  }
  return () => undefined;
};

const ShowField = ({ value, field }) => {
  const { label, options, required, field_type } = value;
  const fieldType = field_type?.value || field_type;

  if (fieldType === "single_line") {
    return (
      <>
        <label className="input-label">{label}</label>
        <Field
          component={TextInput}
          className="input-text"
          name={`${field}.answer`}
          validate={validator(required)}
        />
      </>
    );
  }
  if (fieldType === "multi_line") {
    return (
      <>
        <label className="input-label">{label}</label>
        <Field
          component={TextArea}
          name={`${field}.answer`}
          className="input-textarea"
          validate={validator(required)}
        />
      </>
    );
  }
  if (fieldType === "number") {
    return (
      <>
        <label className="input-label">{label}</label>
        <Field
          className="input-text"
          component={NumberInput}
          name={`${field}.answer`}
          validate={validator(required)}
        />
      </>
    );
  }
  if (fieldType === "radio") {
    return (
      <>
        <label className="input-label">{label}</label>
        <div className="radio-button-group y-axis">
          {options.map((option, index) => (
            <Field
              type="radio"
              value={option.value}
              label={option.value}
              component={RadioInput}
              name={`${field}.answer`}
              className="radio-button"
              validate={validator(required)}
              key={`${option.value}-${index}`}
              labelClassName="radio-button-label"
            />
          ))}
        </div>
      </>
    );
  }
  if (fieldType === "checkbox") {
    return (
      <>
        <div className="checkbox-group">
          <Field
            label={label}
            type="checkbox"
            className="checkbox"
            component={Checkbox}
            name={`${field}.answer`}
            labelclassname="checkbox-label"
          />
        </div>
      </>
    );
  }
  if (fieldType === "select") {
    return (
      <>
        <label className="input-label">{label}</label>
        <SelectField
          clearable
          options={options}
          name={`${field}.answer`}
          validate={validator(required)}
          getOptionValue={(option) => option.value}
          getOptionLabel={(option) => option.value}
        />
      </>
    );
  }

  return null;
};

ShowField.propTypes = {
  field: PropTypes.node.isRequired,
  value: PropTypes.instanceOf(Object).isRequired
};

export default ShowField;
