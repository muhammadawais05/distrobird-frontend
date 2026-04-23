import PropTypes from "prop-types";
import arrayMutators from "final-form-arrays";
import { FieldArray } from "react-final-form-arrays";
import { Form, Field, FormSpy } from "react-final-form";

import TextInput from "../../../inputs/textInput";
import selectInput from "../../../inputs/selectInput/selectInput";
import { getInitialValue } from "../../../../lib/resourceUtil/people";
import { FORM_VALUES_ONLY, FORM_WITH_VALUES, MERGE_VARIABLES_DATA_TYPES } from "../../../../config/form";

const EMPTY_ARRAY = [];

const Slideout = ({
  callback,
  onSubmit,
  renderField,
  initialValues,
  mergeVariables,
  onNewAttributeTypeChange,
  onExistingAttributeChange,
  onRemoveExistingAttribute,
  validateNewAttributeField,
  validateExistingAttributeField
}) => {
  return (
    <Form
      onSubmit={onSubmit}
      mutators={{ ...arrayMutators }}
      subscription={FORM_VALUES_ONLY}
      render={({ form, values, handleSubmit }) => (
        <form onSubmit={handleSubmit}>
          <FieldArray name="custom_data">
            {({ fields }) =>
              fields.map((field, index) => (
                <div key={field} className="input-sub-group for-other-variables">
                  <div className="variable-group">
                    <Field
                      searchable
                      component={selectInput}
                      options={mergeVariables}
                      className="select-option"
                      name={`${field}.attribute`}
                      placeholder="Select a value"
                      validateFields={EMPTY_ARRAY}
                      onChange={(event) => {
                        onExistingAttributeChange(event, form, `${field}.attribute`, `${field}.value`, values, index);
                        form.change(`${field}.value`, getInitialValue(event.data_type, initialValues[event.value]));
                      }}
                      validate={validateExistingAttributeField}
                    />
                    <span className="delete-entry" onClick={() => onRemoveExistingAttribute(fields, index)} />
                  </div>
                  {values.custom_data[index] &&
                    values.custom_data[index].attribute &&
                    renderField(values.custom_data[index].attribute.data_type, `${field}.value`, form.change)}
                </div>
              ))
            }
          </FieldArray>
          <div className="input-sub-group">
            <a className="form-link addition" onClick={() => form.mutators.push("custom_data", undefined)}>
              + Add existing attribute
            </a>
          </div>

          <FieldArray name="new_custom_data">
            {({ fields }) =>
              fields.map((field, index) => (
                <div key={field} className="input-sub-group for-other-variables">
                  <div className="variable-group">
                    <Field
                      name={`${field}.type`}
                      component={selectInput}
                      className="select-option"
                      placeholder="Select a value"
                      onChange={(event) =>
                        onNewAttributeTypeChange(event, form, `${field}.type`, `${field}.value`, values, index)
                      }
                      options={MERGE_VARIABLES_DATA_TYPES}
                      defaultValue={MERGE_VARIABLES_DATA_TYPES[0]}
                    />
                    <span className="delete-entry" onClick={() => fields.remove(index)} />
                  </div>

                  <Field
                    type="text"
                    placeholder="Title"
                    component={TextInput}
                    className="input-text"
                    name={`${field}.attribute`}
                    validateFields={EMPTY_ARRAY}
                    validate={(value) => validateNewAttributeField(value, values, index)}
                  />

                  {values.new_custom_data[index] &&
                    values.new_custom_data[index].type &&
                    renderField(values.new_custom_data[index].type.value, `${field}.value`, form.change)}
                </div>
              ))
            }
          </FieldArray>
          <div className="input-sub-group ">
            <a className="form-link addition" onClick={() => form.mutators.push("new_custom_data", undefined)}>
              + Add new attribute
            </a>
          </div>

          {/*
              // TODO revisit formspy warning from 16.13.1. see https://github.com/final-form/react-final-form/issues/751 ..
              // TODO settimeout is a temp fix
          */}
          <FormSpy
            subscription={FORM_WITH_VALUES}
            onChange={({ invalid, values: newValues }) => {
              setTimeout(() => callback({ invalid, values: newValues }), 0);
            }}
          />
        </form>
      )}
    />
  );
};

Slideout.propTypes = {
  callback: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  renderField: PropTypes.func.isRequired,
  onNewAttributeTypeChange: PropTypes.func.isRequired,
  validateNewAttributeField: PropTypes.func.isRequired,
  onExistingAttributeChange: PropTypes.func.isRequired,
  onRemoveExistingAttribute: PropTypes.func.isRequired,
  initialValues: PropTypes.instanceOf(Object).isRequired,
  mergeVariables: PropTypes.instanceOf(Object).isRequired,
  validateExistingAttributeField: PropTypes.func.isRequired
};

export default Slideout;
