import PropTypes from "prop-types";
import arrayMutators from "final-form-arrays";
import { FieldArray } from "react-final-form-arrays";
import { Form, Field, FormSpy } from "react-final-form";

import {
  FORM_VALUES_ONLY,
  FORM_WITH_VALUES,
  MERGE_VARIABLES_DATA_TYPES
} from "../../../../config/form";
import TextInput from "../../../inputs/textInput";
import selectInput from "../../../inputs/selectInput/selectInput";

const EMPTY_ARRAY = [];

const Modal = ({
  callback,
  onSubmit,
  renderField,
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
          <div className="relay-modal-body form-body no-scroll">
            <div className="input-group">
              <div className="input-sub-group is-top">
                <label className="input-label">
                  <span className="label-text">Existing attributes</span>
                </label>
              </div>
              <FieldArray name="custom_data">
                {({ fields }) =>
                  fields.map((field, index) => (
                    <div key={field} className="input-sub-group">
                      <div className="single-line">
                        <div className="single-line-child">
                          {index === 0 && (
                            <label
                              className="input-label"
                              htmlFor="add-variable-attribute-1"
                            >
                              Attribute
                            </label>
                          )}
                          <Field
                            searchable
                            component={selectInput}
                            options={mergeVariables}
                            className="select-option"
                            name={`${field}.attribute`}
                            placeholder="Select a value"
                            validateFields={EMPTY_ARRAY}
                            onChange={event =>
                              onExistingAttributeChange(
                                event,
                                form,
                                `${field}.attribute`,
                                `${field}.value`,
                                values,
                                index
                              )
                            }
                            validate={validateExistingAttributeField}
                          />
                        </div>
                        <div className="single-line-child">
                          {values.custom_data[index] &&
                            values.custom_data[index].attribute && (
                              <>
                                {index === 0 && (
                                  <label
                                    className="input-label"
                                    htmlFor="variable-attribute-value-1"
                                  >
                                    Value
                                  </label>
                                )}
                                {renderField(
                                  values.custom_data[index].attribute.data_type,
                                  `${field}.value`,
                                  form.change
                                )}
                              </>
                            )}
                        </div>
                        <div
                          className="delete-entry"
                          onClick={() =>
                            onRemoveExistingAttribute(fields, index)
                          }
                        />
                      </div>
                    </div>
                  ))
                }
              </FieldArray>
              <a
                className="form-link addition"
                onClick={() => form.mutators.push("custom_data", undefined)}
              >
                + Add existing attribute
              </a>
            </div>
            <hr className="modal-divider" />
            <div className="input-group">
              <div className="input-sub-group">
                <label className="input-label">
                  <span className="label-text">New attributes</span>
                </label>
              </div>
              <FieldArray name="new_custom_data">
                {({ fields }) =>
                  fields.map((field, index) => (
                    <div key={field} className="input-sub-group">
                      <div className="single-line trio">
                        <div className="single-line-child">
                          {index === 0 && (
                            <label
                              className="input-label"
                              htmlFor="new-attribute-type-1"
                            >
                              Data type
                            </label>
                          )}
                          <Field
                            name={`${field}.type`}
                            component={selectInput}
                            className="select-option"
                            placeholder="Select a value"
                            onChange={event =>
                              onNewAttributeTypeChange(
                                event,
                                form,
                                `${field}.type`,
                                `${field}.value`,
                                values,
                                index
                              )
                            }
                            options={MERGE_VARIABLES_DATA_TYPES}
                            defaultValue={MERGE_VARIABLES_DATA_TYPES[0]}
                          />
                        </div>
                        <div className="single-line-child">
                          {index === 0 && (
                            <label
                              className="input-label"
                              htmlFor="new-variable-attribute-name-1"
                            >
                              Attribute name
                            </label>
                          )}
                          <Field
                            type="text"
                            component={TextInput}
                            className="input-text"
                            name={`${field}.attribute`}
                            placeholder="Attribute name"
                            validateFields={EMPTY_ARRAY}
                            validate={value =>
                              validateNewAttributeField(value, values, index)
                            }
                          />
                        </div>
                        <div className="single-line-child">
                          {values.new_custom_data[index] &&
                            values.new_custom_data[index].type && (
                              <>
                                {index === 0 && (
                                  <label
                                    className="input-label"
                                    htmlFor="new-variable-attribute-value-1"
                                  >
                                    Value
                                  </label>
                                )}
                                {renderField(
                                  values.new_custom_data[index].type.value,
                                  `$
                                {field}.value`,
                                  form.change
                                )}
                              </>
                            )}
                        </div>
                        <div
                          className="delete-entry"
                          onClick={() => fields.remove(index)}
                        />
                      </div>
                    </div>
                  ))
                }
              </FieldArray>
              <a
                className="form-link addition"
                onClick={() => form.mutators.push("new_custom_data", undefined)}
              >
                + Create new attribute
              </a>
            </div>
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

Modal.propTypes = {
  callback: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  renderField: PropTypes.func.isRequired,
  onNewAttributeTypeChange: PropTypes.func.isRequired,
  validateNewAttributeField: PropTypes.func.isRequired,
  onExistingAttributeChange: PropTypes.func.isRequired,
  onRemoveExistingAttribute: PropTypes.func.isRequired,
  mergeVariables: PropTypes.instanceOf(Object).isRequired,
  validateExistingAttributeField: PropTypes.func.isRequired
};

export default Modal;
