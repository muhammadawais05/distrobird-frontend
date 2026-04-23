import PropTypes from "prop-types";
import { Field } from "react-final-form";

import SetRecurring from "./setRecurring";
import CREDS from "../../../config/creds";
import ChooseAmount from "./chooseAmount";
import { numberWithCommas } from "../../../lib/number";
import NumberInput from "../../../components/inputs/numberInput";
import { recurringText } from "../../../lib/resourceUtil/paymentWidget";

const ItemAmount = ({ form, items, itemAmounts, values }) => {
  const { amount, item_amount_id } = values;
  const item = items[values.item_id];
  let item_amount;
  if (item_amount_id) {
    item_amount = itemAmounts[item_amount_id];
  }
  return (
    <>
      <div className="payment-price-wrapper">
        {item.attributes.show_total_format === "show_total_collected" ? (
          <p className="payment-total-collected-wrapper">
            Total Collected:
            <span className="payment-total-collected">
              {` ${numberWithCommas(item.attributes.total_collected / 100.0)}`}
            </span>
          </p>
        ) : (
          ""
        )}
        {item.attributes.show_total_format ===
        "show_total_collected_and_goal" ? (
          <div className="goal-progress-wrapper">
            <p className="payment-collected-goal">
              <span className="payment-total-collected">{`${numberWithCommas(
                item.attributes.total_collected / 100.0
              )}`}</span>
              {` collected of ${numberWithCommas(
                item.attributes.collection_goal / 100.0
              )} goal`}
            </p>
            <progress
              max="100"
              className="progress is-small"
              value={
                (item.attributes.total_collected /
                  item.attributes.collection_goal) *
                100
              }
            />
          </div>
        ) : (
          <span />
        )}
        {item.attributes.allow_customer_specify_different_amount ? (
          <div className="static-input-group">
            <label className="static-content">$</label>
            <Field
              name="amount"
              decimalPlaces={2}
              component={NumberInput}
              min={CREDS.stripeMinAmount}
              max={CREDS.stripeMaxAmount}
              className="input-text static-left"
              validate={value => (value ? undefined : "Specify amount")}
              onChange={(event, value) => {
                form.change("amount", value);
                form.change("item_amount_id", undefined);
              }}
            />
          </div>
        ) : (
          <h4 className="payment-price">
            {item_amount
              ? `$${item_amount.attributes.amount / 100.0}`
              : `$${amount}`}
          </h4>
        )}
      </div>
      {item.attributes.payment_frequency === "recurring_payment" ? (
        <div className="payment-frequency-wrapper">
          <p className="payment-frequency-fixed">
            {`Billed every ${recurringText(
              item.attributes.interval_count,
              item.attributes.interval_unit
            )}`}
          </p>
        </div>
      ) : (
        ""
      )}
      {item.attributes.payment_frequency ===
      "allow_customer_specify_payment_frequency" ? (
        <SetRecurring form={form} items={items} />
      ) : (
        ""
      )}
      {item.attributes.item_amount_ids.length > 1 ? (
        <ChooseAmount form={form} items={items} itemAmounts={itemAmounts} />
      ) : (
        ""
      )}
    </>
  );
};

ItemAmount.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired,
  items: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  itemAmounts: PropTypes.instanceOf(Object).isRequired
};

export default ItemAmount;
