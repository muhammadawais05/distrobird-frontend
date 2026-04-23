import PropTypes from "prop-types";
import { Fragment } from "react";

import { numberWithCommas } from "../../../lib/number";

const ChooseAmount = ({ form, items, itemAmounts }) => {
  const { values } = form.getState();
  const item = items[values.item_id];
  return (
    <div className="payment-amount-wrapper">
      {item.attributes.item_amount_ids.map(id => {
        const item_amount = itemAmounts[id];
        if (item_amount) {
          const checked =
            values.item_amount_id === id ||
            item_amount.attributes.amount === values.amount * 100.0;
          const amount = item_amount.attributes.amount / 100.0;
          return (
            <Fragment key={item_amount.id}>
              <input
                readOnly
                value={id}
                type="radio"
                checked={checked}
                className="radio-select"
              />
              <label
                className="radio-select-label"
                onClick={() => {
                  form.change("item_amount_id", id);
                  form.change("amount", amount);
                }}
              >
                {numberWithCommas(amount)}
              </label>
            </Fragment>
          );
        } else {
          return <></>;
        }
      })}
    </div>
  );
};

ChooseAmount.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired,
  items: PropTypes.instanceOf(Object).isRequired,
  itemAmounts: PropTypes.instanceOf(Object).isRequired
};

export default ChooseAmount;
