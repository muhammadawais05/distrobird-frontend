import PropTypes from "prop-types";
import { Field } from "react-final-form";

import NumberInput from "../../../components/inputs/numberInput";
import SelectField from "../../../components/fields/selectField";
import { intervalUnits } from "../../../lib/resourceUtil/paymentWidget";

const SetRecurring = ({ form, items }) => {
  const { values } = form.getState();
  const item = items[values.item_id];
  return (
    <div className="payment-frequency-wrapper">
      <div className="checkbox-group right">
        <Field
          name="recurring"
          type="checkbox"
          render={({ input }) => {
            const onChange = () => {
              form.change(
                "interval_unit",
                input.checked ? undefined : { label: "Day(s)", value: "day" }
              );
              form.change("interval_count", "");
              input.onChange(!input.checked);
            };
            return (
              <>
                <label onClick={onChange} className="checkbox-label">
                  Recurring
                </label>
                <input
                  className="checkbox"
                  type="checkbox"
                  checked={input.checked}
                  onChange={onChange}
                />
              </>
            );
          }}
        />
      </div>
      {item.attributes.payment_frequency ===
        "allow_customer_specify_payment_frequency" && values.recurring ? (
        <div className="input-sub-group">
          <label className="input-label">Payment would recur every:</label>
          <div className="single-line">
            <Field
              isInteger
              name="interval_count"
              className="input-text"
              component={NumberInput}
              validate={value => (value ? undefined : "Required")}
            />
            <SelectField name="interval_unit" options={intervalUnits} />
          </div>
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

SetRecurring.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired,
  items: PropTypes.objectOf(PropTypes.any).isRequired
};

export default SetRecurring;
