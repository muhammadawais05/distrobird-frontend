import dayjs from "dayjs";
import { Fragment } from "react";
import { Field, FormSpy } from "react-final-form";
import { FieldArray } from "react-final-form-arrays";
import advancedFormat from "dayjs/plugin/advancedFormat";

import {
  defaultReminder,
  reminderUnitOptions
} from "../../../lib/resourceUtil/invoices";
import TextArea from "../../../components/inputs/textarea";
import SelectField from "../../../components/fields/selectField";
import NumberInput from "../../../components/inputs/numberInput";
import CheckboxSlider from "../../../components/inputs/checkboxSlider";

dayjs.extend(advancedFormat);

const Reminders = () => {
  return (
    <FormSpy subscriptions={{ values: true }}>
      {({ values }) => {
        let disabled = !values.due_at;
        disabled =
          disabled || (Array.isArray(values.due_at) && !values.due_at.length);

        return (
          <>
            <div className="input-group">
              <div className="toggle-block">
                <Field
                  className="check"
                  disabled={disabled}
                  name="enable_reminders"
                  label="Enable reminders"
                  component={CheckboxSlider}
                  labelClassName="toggle-text"
                />
              </div>
            </div>
            {values.enable_reminders ? (
              <div className="input-group">
                <label className="input-label">
                  <span className="label-text">Send reminder</span>
                </label>
                <FieldArray name="reminders">
                  {({ fields }) => (
                    <>
                      {fields.map((field, idx) => {
                        const reminder = fields.value[idx];
                        const readOnly = reminder.unit.value === "on_due_date";
                        return (
                          <Fragment key={field}>
                            <div className="single-line recurring-frequency-group">
                              {readOnly ? (
                                <input className="input-text" readOnly />
                              ) : (
                                <Field
                                  name={`${field}.num_of_days`}
                                  className="input-text"
                                  component={NumberInput}
                                  validate={(value) =>
                                    value ? undefined : "Required"
                                  }
                                />
                              )}
                              <div className="select-option">
                                <SelectField
                                  name={`${field}.unit`}
                                  className="select-option"
                                  options={reminderUnitOptions}
                                />
                              </div>
                              {fields.length > 1 ? (
                                <div
                                  className="delete-entry"
                                  onClick={() => fields.remove(idx)}
                                />
                              ) : (
                                ""
                              )}
                            </div>
                            <div className="input-sub-group">
                              <Field
                                component={TextArea}
                                name={`${field}.message`}
                                className="input-textarea"
                              />
                            </div>
                            <div className="input-sub-group-child single-line">
                              <p>
                                Reminder is scheduled for{" "}
                                <b>
                                  {reminder.unit.value === "after_due_date"
                                    ? dayjs(
                                        Array.isArray(values.due_at)
                                          ? values.due_at[0]
                                          : values.due_at
                                      )
                                        .add(reminder.num_of_days || 0, "day")
                                        .format("Do, MMMM YYYY")
                                    : ""}

                                  {reminder.unit.value === "before_due_date"
                                    ? dayjs(
                                        Array.isArray(values.due_at)
                                          ? values.due_at[0]
                                          : values.due_at
                                      )
                                        .subtract(
                                          reminder.num_of_days || 0,
                                          "day"
                                        )
                                        .format("Do, MMMM YYYY")
                                    : ""}
                                  {reminder.unit.value === "on_due_date"
                                    ? dayjs(
                                        Array.isArray(values.due_at)
                                          ? values.due_at[0]
                                          : values.due_at
                                      ).format("Do, MMMM YYYY")
                                    : ""}
                                </b>
                              </p>
                            </div>
                            {idx === fields.length - 1 ? (
                              <div className="input-sub-group-child">
                                <a
                                  className="form-link addition"
                                  onClick={() => fields.push(defaultReminder)}
                                >
                                  + Add new reminder
                                </a>
                              </div>
                            ) : (
                              ""
                            )}
                          </Fragment>
                        );
                      })}
                    </>
                  )}
                </FieldArray>
              </div>
            ) : (
              <></>
            )}
          </>
        );
      }}
    </FormSpy>
  );
};

export default Reminders;
