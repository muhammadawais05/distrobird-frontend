import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { FieldArray } from "react-final-form-arrays";

import CREDS from "../../../../config/creds";
import NumberInput from "../../../../components/inputs/numberInput";

const ItemAmounts = ({ values, removeItemAmount, deletingItemAmount }) => (
  <FieldArray name="item_amounts">
    {({ fields }) => (
      <>
        <div className="amount-block">
          {fields.map((field, index) => (
            <div key={index} className="amount-entry first">
              <div className="static-input-group small">
                <div className="static-content left">$</div>
                <Field
                  decimalPlaces={2}
                  component={NumberInput}
                  name={`${field}.amount`}
                  min={CREDS.stripeMinAmount}
                  max={CREDS.stripeMaxAmount}
                  className="input-text static-left"
                  validate={(value, otherValues) => {
                    if (value) {
                      const { item_amounts } = otherValues;
                      const amount = item_amounts[index]?.amount;
                      const amountExists = item_amounts.some(
                        (item_amount, idx) => {
                          if (idx === index) return false;
                          return item_amount.amount * 100 === amount * 100;
                        }
                      );
                      return amountExists ? "Invalid" : undefined;
                    } else if (
                      !otherValues.allow_customer_specify_different_amount
                    ) {
                      return "Invalid";
                    }
                  }}
                />
              </div>
              {!deletingItemAmount &&
              (values.allow_customer_specify_different_amount ||
                fields.length > 1) ? (
                <div
                  className="delete-entry"
                  onClick={() => {
                    const { id } = fields.value[index];
                    if (id) {
                      removeItemAmount(id).then(() => fields.remove(index));
                    } else {
                      fields.remove(index);
                    }
                  }}
                />
              ) : (
                ""
              )}
            </div>
          ))}
        </div>
        <a onClick={() => fields.push({})} className="form-link addition">
          + Add amount
        </a>
      </>
    )}
  </FieldArray>
);

ItemAmounts.propTypes = {
  removeItemAmount: PropTypes.func.isRequired,
  deletingItemAmount: PropTypes.bool.isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default ItemAmounts;
