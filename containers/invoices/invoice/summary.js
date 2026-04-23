import PropTypes from "prop-types";
import { numberWithCommas } from "../../../lib/number";

const InvoiceSummary = ({
  items,
  amounts,
  nextTab,
  invoice,
  disabled,
  itemAmounts,
  invoiceItems
}) => {
  const { amount, additionalFee, total } = amounts;
  return (
    <>
      <section className="invoice-table">
        <div className="invoice-table-header">
          <div className="invoice-table-cell">Item</div>
          <div className="invoice-table-cell">Qty</div>
          <div className="invoice-table-cell for-price">Price</div>
          <div className="invoice-table-cell">Total</div>
        </div>
        {Object.values(invoiceItems).map(invoiceItem => {
          const {
            item_amount_id,
            quantity,
            item_id,
            amount
          } = invoiceItem.attributes;
          const item = items[item_id];
          const price =
            (item_amount_id && itemAmounts[item_amount_id]
              ? itemAmounts[item_amount_id].attributes.amount
              : amount) / 100.0;
          const total =
            item_amount_id && itemAmounts[item_amount_id]
              ? price * quantity
              : price;
          return (
            <div key={invoiceItem.id} className="invoice-table-row">
              <div className="invoice-table-cell">
                <span className="invoice-item">{item.attributes.name}</span>
                <span className="invoice-item-desc">
                  {item.attributes.description}
                </span>
              </div>
              <div className="invoice-table-cell">{quantity}</div>
              <div className="invoice-table-cell for-price">
                {numberWithCommas(price)}
              </div>
              <div className="invoice-table-cell">
                {numberWithCommas(total)}
              </div>
            </div>
          );
        })}
        <div className="invoice-subtotal-wrapper">
          <div className="invoice-subtotal-row">
            <span className="invoice-subtotal-item">Subtotal</span>
            <span className="invoice-subtotal-amount">{amount}</span>
          </div>
          <div className="invoice-subtotal-row">
            <span className="invoice-subtotal-item">Additional Fees</span>
            <span className="invoice-subtotal-amount">{additionalFee}</span>
          </div>
        </div>
        <div className="invoice-total-wrapper">
          <div className="invoice-total-row">
            <span className="invoice-total-item">Total</span>
            <span className="invoice-total">{total}</span>
          </div>
        </div>
      </section>
      <footer className="invoice-footer">
        <p className="sender-message">{invoice.attributes.message}</p>
        <button
          type="button"
          onClick={nextTab}
          disabled={disabled}
          className="button is-link"
        >
          Pay with card
        </button>
      </footer>
    </>
  );
};

InvoiceSummary.propTypes = {
  nextTab: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired,
  items: PropTypes.instanceOf(Object).isRequired,
  amounts: PropTypes.instanceOf(Object).isRequired,
  invoice: PropTypes.instanceOf(Object).isRequired,
  itemAmounts: PropTypes.instanceOf(Object).isRequired,
  invoiceItems: PropTypes.instanceOf(Object).isRequired
};

export default InvoiceSummary;
