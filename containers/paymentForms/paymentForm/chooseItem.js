import pluralize from "pluralize";
import PropTypes from "prop-types";
import { Field } from "react-final-form";

import { intervalUnitObject, intervalUnitVerbs } from "../../../lib/resourceUtil/paymentWidget";
import plainBlackBackgroundImage from "../../public/images/plain-black-background.jpg";
import { numberWithCommas } from "../../../lib/number";

const subscriptionModel = (item) => {
  if (item.attributes.payment_frequency === "one_time") return "Billed one time";
  if (item.attributes.payment_frequency === "allow_customer_specify_payment_frequency") {
    return "Recurring payment option available";
  }
  if (item.attributes.payment_frequency === "recurring_payment") {
    const {
      attributes: { interval_count, interval_unit }
    } = item;
    return `Billed every${interval_count > 1 ? ` ${interval_count}` : ""}  ${pluralize(
      intervalUnitObject[interval_unit],
      interval_count
    )}`;
  }
};

const itemImageStyle = (item) => {
  const url = item.attributes.image?.[0]?.url || plainBlackBackgroundImage;
  return { backgroundImage: `url(${url})` };
};

const ChooseItem = ({ form, items, paymentForm, itemAmounts, setShowRelayConfirmationPage }) => {
  const onChange = (item) => {
    const { attributes } = item;
    const { item_amount_ids } = attributes;
    form.change("item_id", item.id);
    form.change("recurring", attributes.payment_frequency === "recurring_payment");
    form.change(
      "interval_count",
      attributes.payment_frequency === "recurring_payment" ? attributes.interval_count : undefined
    );
    form.change(
      "interval_unit",
      attributes.payment_frequency === "recurring_payment"
        ? intervalUnitObject[intervalUnitVerbs[attributes.interval_unit]]
        : undefined
    );
    if (item_amount_ids.length) {
      const id = item_amount_ids[0];
      const item_amount = itemAmounts[id];
      form.change("item_amount_id", id);
      form.change("amount", item_amount.attributes.amount / 100.0);
    }
    setShowRelayConfirmationPage(false);
  };

  return (
    <>
      <h4 className="payment-form-header">{paymentForm.name}</h4>
      <p className="payment-form-subheader">
        <span>Select an option below</span> <i className="fas fa-angle-right" />
      </p>
      {Object.values(items).map((item) => {
        const { item_amount_ids } = item.attributes;
        return (
          <Field
            name="item_id"
            key={item.id}
            validate={(item) => (item ? undefined : "Item is required")}
            render={() => (
              <div key={item.id} className="payment-form-item" onClick={() => onChange(item)}>
                <div className="item-image" style={itemImageStyle(item)} />
                <div className="item-details">
                  <div className="item-name-price">
                    <h6 className="item-name">{item.attributes.name}</h6>
                    <p className="item-price">
                      {item_amount_ids.length === 1
                        ? numberWithCommas(itemAmounts[item_amount_ids[0]].attributes.amount / 100.0)
                        : ""}
                    </p>
                  </div>
                  <p className="item-subscription-model">{subscriptionModel(item)}</p>
                </div>
              </div>
            )}
          />
        );
      })}
    </>
  );
};

ChooseItem.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired,
  items: PropTypes.instanceOf(Object).isRequired,
  paymentForm: PropTypes.instanceOf(Object).isRequired,
  itemAmounts: PropTypes.instanceOf(Object).isRequired,
  setShowRelayConfirmationPage: PropTypes.func.isRequired
};

export default ChooseItem;
