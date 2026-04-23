import PropTypes from "prop-types";
import { Field, FormSpy } from "react-final-form";
import { FieldArray } from "react-final-form-arrays";

import Checkbox from "../inputs/checkbox";
import TextInput from "../inputs/textInput";
import RadioInput from "../inputs/radioInput";
import NumberInput from "../inputs/numberInput";

const AdditionalFees = ({ form }) => {
  return (
    <FormSpy subscriptions={{ values: true }}>
      {({ values }) => (
        <>
          <div className="checkbox-group">
            <Field
              component={Checkbox}
              className="checkbox"
              name="charge_additional_fee"
              label="Charge additional fee"
              labelclassname="checkbox-label"
              onChange={(event) => {
                const {
                  target: { checked }
                } = event;
                form.change("charge_additional_fee", checked);
                if (!values.additional_fees.length) {
                  form.change("additional_fees", [{ type: "amount" }]);
                }
              }}
            />
          </div>
          {values.charge_additional_fee ? (
            <FieldArray form={form} name="additional_fees">
              {({ fields }) => {
                return (
                  <>
                    {fields.map((field, index) => (
                      <div key={field} className="input-sub-group">
                        <div className="input-sub-group-child">
                          <label className="input-label">Fee name:</label>
                          <div className="additional-fee-block">
                            <Field
                              component={TextInput}
                              className="input-text"
                              name={`${field}.name`}
                              placeholder="eg. Shipping Fee"
                              validate={(value) =>
                                value ? undefined : "This field is required"
                              }
                            />
                            {fields.length > 1 ? (
                              <div
                                className="delete-entry"
                                onClick={() => fields.remove(index)}
                              />
                            ) : (
                              ""
                            )}
                          </div>
                        </div>
                        <div className="input-sub-group-child">
                          <label className="input-label">Fee type:</label>
                          <div className="radio-button-group">
                            {[
                              { label: "Amount", value: "amount" },
                              { label: "Percent", value: "percent" }
                            ].map((additionalFee) => (
                              <div
                                key={additionalFee.value}
                                className="radio-button-wrapper"
                              >
                                <Field
                                  type="radio"
                                  name={`${field}.type`}
                                  component={RadioInput}
                                  className="radio-button"
                                  label={additionalFee.label}
                                  value={additionalFee.value}
                                  labelClassName="radio-button-label"
                                  onChange={(event) => {
                                    const {
                                      target: { value }
                                    } = event;
                                    form.change(`${field}.type`, value);
                                    if (
                                      value === "percent" &&
                                      parseFloat(fields.value[index].value) >
                                        100
                                    ) {
                                      form.change(`${field}.value`, undefined);
                                    }
                                  }}
                                />
                              </div>
                            ))}
                          </div>
                          <div className="static-input-group slide-down small">
                            <Field
                              decimalPlaces={2}
                              name={`${field}.value`}
                              component={NumberInput}
                              className="input-text static-left"
                              validate={(value) =>
                                value ? undefined : "This field is required"
                              }
                              max={
                                fields.value[index].type === "percent"
                                  ? 100
                                  : undefined
                              }
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    <a
                      className="form-link addition"
                      onClick={() => fields.push({ type: "amount" })}
                    >
                      + Add additional fee
                    </a>
                  </>
                );
              }}
            </FieldArray>
          ) : (
            ""
          )}
        </>
      )}
    </FormSpy>
  );
};

AdditionalFees.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired
};

export default AdditionalFees;
