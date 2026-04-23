import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { FieldArray } from "react-final-form-arrays";

import Checkbox from "../inputs/checkbox";
import TextInput from "../inputs/textInput";
import SelectField from "../fields/selectField";
import CheckboxSlider from "../inputs/checkboxSlider";
import { fieldTypeOptions } from "../../lib/resourceUtil/products";

const EditField = ({
  form,
  index,
  fields,
  editTitle,
  showField,
  fieldName,
  fieldValue
}) => {
  let valid = !!fieldValue.label?.trim();
  fieldValue.options.forEach((option) => {
    valid = valid && !!option.value?.trim();
  });

  return (
    <div className="input-group" key={index}>
      <div className="input-slide-down">
        <div className="slide-down-header">
          <div className="slide-down-header-text">{editTitle}</div>
        </div>
        <div className="slide-down-body">
          <div className="input-group">
            <label className="input-label">
              <div className="label-text">Field Label</div>
            </label>
            <Field
              component={TextInput}
              className="input-text"
              name={`${fieldName}.label`}
              defaultValue={fieldValue.label}
              validate={(value) => (value ? undefined : "This is required")}
            />
            <div className="checkbox-group">
              <Field
                type="checkbox"
                className="checkbox"
                component={Checkbox}
                name={`${fieldName}.required`}
                label="Set field as required"
                labelclassname="checkbox-label"
              />
            </div>
          </div>
          <div className="input-group">
            <SelectField
              options={fieldTypeOptions}
              name={`${fieldName}.field_type`}
              onChange={(option) => {
                form.change(`${fieldName}.field_type`, option);
                if (["radio", "select"].includes(option.value)) {
                  form.change(`${fieldName}.options`, [
                    { value: "" },
                    { value: "" }
                  ]);
                } else {
                  form.change(`${fieldName}.options`, []);
                }
              }}
            />
          </div>
          {["radio", "select"].includes(fieldValue.field_type.value) ? (
            <div className="input-group">
              <label className="input-label" htmlFor="event-answer">
                <div className="label-text">Options</div>
              </label>
              <FieldArray name={`${fieldName}.options`}>
                {({ fields }) => (
                  <>
                    {/* // todo dont use index.. should we add field? */}
                    {fields.map((field, index) => (
                      <div className="options-group" key={index}>
                        <Field
                          className="input-text"
                          component={TextInput}
                          name={`${field}.value`}
                          validate={(value) =>
                            value ? undefined : "This field is required"
                          }
                        />
                        {fields.value.length > 2 ? (
                          <div
                            className="delete-entry"
                            onClick={() => fields.remove(index)}
                          />
                        ) : (
                          ""
                        )}
                      </div>
                    ))}
                    <a
                      className="form-link addition"
                      onClick={() => fields.push({ value: "" })}
                    >
                      + Add one more
                    </a>
                  </>
                )}
              </FieldArray>
            </div>
          ) : (
            ""
          )}
          <div className="input-group">
            <div className="toggle-block">
              <Field
                className="check"
                label="Enable field"
                component={CheckboxSlider}
                labelClassName="toggle-text"
                name={`${fieldName}.enabled`}
              />
            </div>
          </div>
        </div>
        <div className="slide-down-footer">
          <button
            type="button"
            disabled={!valid}
            onClick={() => {
              if (valid) showField();
            }}
            className="button is-small is-link"
          >
            Collapse
          </button>
          <button
            type="button"
            onClick={() => fields.remove(index)}
            className="remove button is-small is-outlined"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

EditField.propTypes = {
  index: PropTypes.number.isRequired,
  showField: PropTypes.func.isRequired,
  fieldName: PropTypes.string.isRequired,
  editTitle: PropTypes.string.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  fields: PropTypes.instanceOf(Object).isRequired,
  fieldValue: PropTypes.instanceOf(Object).isRequired
};

export default EditField;
