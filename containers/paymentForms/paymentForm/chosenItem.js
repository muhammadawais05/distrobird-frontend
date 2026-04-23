import PropTypes from "prop-types";

import ItemImage from "./itemImage";
import ItemAmount from "./itemAmount";
import ItemNameAndDesc from "./itemNameAndDesc";
import ItemAdditionalFees from "./additionalFees";

const ChosenItem = ({
  form,
  items,
  values,
  paymentForm,
  itemAmounts,
  showBackButton
}) => {
  const item = items[values.item_id];
  const {
    attributes: { image }
  } = item;
  return (
    <>
      {showBackButton ? (
        <a
          className="payment-back-link"
          onClick={() => {
            form.change("item_id", undefined);
            form.change("amount", undefined);
            form.change("item_amount_id", undefined);
            form.change("recurring", false);
            form.change("interval_count", undefined);
            form.change("interval_unit", undefined);
          }}
        >
          <i className="fas fa-angle-left" />{" "}
          <span className="payment-back-link-text">Back</span>
        </a>
      ) : (
        ""
      )}
      <div className={`payment-item-wrapper${image[0] ? "" : " no-img"}`}>
        {image[0] ? "" : <ItemNameAndDesc item={item} />}
        <ItemImage coverImage={image[0]} />
        {image[0] ? <ItemNameAndDesc item={item} /> : ""}
      </div>
      <ItemAmount
        form={form}
        items={items}
        values={values}
        itemAmounts={itemAmounts}
      />
      <ItemAdditionalFees
        items={items}
        values={values}
        paymentForm={paymentForm}
        itemAmounts={itemAmounts}
      />
    </>
  );
};

ChosenItem.propTypes = {
  showBackButton: PropTypes.bool.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  items: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  paymentForm: PropTypes.instanceOf(Object).isRequired,
  itemAmounts: PropTypes.instanceOf(Object).isRequired
};

export default ChosenItem;
