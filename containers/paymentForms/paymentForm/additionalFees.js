import PropTypes from "prop-types";

import { numberWithCommas } from "../../../lib/number";
import { additionalFeeValue } from "../../../lib/resourceUtil/products";

export const getFeeText = (fee, value) => {
  if (fee.type === "percent") {
    return `${fee.value}% | ${numberWithCommas(value)}`;
  } else if (fee.value === "amount") {
    return numberWithCommas(value / 100.0);
  }
};

const AdditionalFees = ({ values, paymentForm, items, itemAmounts }) => {
  const { item_amount_id, amount, item_id } = values;

  const item = items[item_id];

  const itemAmount = item_amount_id
    ? itemAmounts[item_amount_id].attributes.amount
    : amount
    ? amount * 100
    : 0;

  const {
    attributes: { charge_additional_fee, additional_fees }
  } = item;

  let itemAmountWIthAdditionalValues = itemAmount;
  if (charge_additional_fee) {
    itemAmountWIthAdditionalValues += additional_fees.reduce(
      (total, fee) => additionalFeeValue(fee, itemAmount),
      0
    );
  }

  return (
    <div className="payment-additional-fee-wrapper">
      {item.attributes.charge_additional_fee &&
        item.attributes.additional_fees.map((fee, index) => (
          <div key={`${fee.name}-${index}`} className="payment-additional-fee">
            <p className="payment-additional-fee-amount">
              {getFeeText(fee, additionalFeeValue(fee, itemAmount) / 100.0)}
            </p>
            <p className="payment-additional-fee-name">{fee.name}</p>
          </div>
        ))}
      {/*this will be useful when we begin to support multi item payments*/}
      {/*{paymentForm.attributes.charge_additional_fee &&*/}
      {/*  paymentForm.attributes.additional_fees.map((fee, index) => (*/}
      {/*    <div key={`${fee.name}-${index}`} className="payment-additional-fee">*/}
      {/*      <p className="payment-additional-fee-amount">*/}
      {/*        {getFeeText(*/}
      {/*          fee,*/}
      {/*          additionalFeeValue(fee, itemAmountWIthAdditionalValues) / 100.0*/}
      {/*        )}*/}
      {/*      </p>*/}
      {/*      <p className="payment-additional-fee-name">{fee.name}</p>*/}
      {/*    </div>*/}
      {/*  ))}*/}
    </div>
  );
};

AdditionalFees.propTypes = {
  items: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  paymentForm: PropTypes.instanceOf(Object).isRequired,
  itemAmounts: PropTypes.instanceOf(Object).isRequired
};

export default AdditionalFees;
