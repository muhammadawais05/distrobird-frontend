import PropTypes from "prop-types";
import { Field } from "react-final-form";

import FormLabel from "../../../../components/formLabel";
import {
  intervalUnits,
  smsIntervalUnits,
  paymentFrequencies,
  smsPaymentFrequencies
} from "../../../../lib/resourceUtil/products";
import SelectField from "../../../../components/fields/selectField";
import NumberInput from "../../../../components/inputs/numberInput";

const paymentFrequencyDescription = {
  allow_customer_specify_payment_frequency:
    "Customers can choose either one-time charge or a recurring payment"
};

const ItemPaymentFrequency = ({ forSms, form, values }) => {
  const payment_frequency_field_name = forSms
    ? "sms_payment_frequency"
    : "payment_frequency";
  const interval_count_field_name = forSms
    ? "sms_interval_count"
    : "interval_count";
  const interval_unit_field_name = forSms
    ? "sms_interval_unit"
    : "interval_unit";

  return (
    <div className="input-group">
      <FormLabel
        showTooltip
        label={forSms ? "SMS Payment Frequency" : "Payment Frequency"}
      />
      <SelectField
        name={payment_frequency_field_name}
        options={forSms ? smsPaymentFrequencies : paymentFrequencies}
        onChange={frequency => {
          form.change(payment_frequency_field_name, frequency);
          if (forSms) {
            if (
              frequency.value === "recurring_sms_payment" &&
              !values[interval_unit_field_name]
            ) {
              form.change(interval_unit_field_name, smsIntervalUnits[0]);
            }
          } else {
            if (
              !values[interval_unit_field_name] &&
              frequency.value === "recurring_payment"
            ) {
              form.change(interval_unit_field_name, intervalUnits[0]);
            }
            if (
              values.allow_sms_payments &&
              !values.sms_payment_frequency &&
              frequency.value === "allow_customer_specify_payment_frequency"
            ) {
              form.change("sms_payment_frequency", smsPaymentFrequencies[0]);
            }
          }
        }}
        className="select-option"
      />
      {values[payment_frequency_field_name] ? (
        <>
          <span className="input-desc-text">
            {paymentFrequencyDescription[
              values[payment_frequency_field_name].value
            ] || ""}
          </span>
          {["recurring_payment", "recurring_sms_payment"].includes(
            values[payment_frequency_field_name].value
          ) ? (
            <div className="input-sub-group">
              <div className="input-sub-group-child">
                <label className="input-label">
                  Payment would recur every:
                </label>
                <div className="single-line recurring-frequency-group">
                  <Field
                    name={interval_count_field_name}
                    component={NumberInput}
                    className="input-text"
                    validate={value => (value ? undefined : "Required")}
                  />
                  <SelectField
                    name={interval_unit_field_name}
                    options={forSms ? smsIntervalUnits : intervalUnits}
                  />
                </div>
              </div>
            </div>
          ) : (
            ""
          )}
        </>
      ) : (
        ""
      )}
    </div>
  );
};

ItemPaymentFrequency.defaultProps = {
  forSms: false
};

ItemPaymentFrequency.propTypes = {
  forSms: PropTypes.bool,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default ItemPaymentFrequency;
