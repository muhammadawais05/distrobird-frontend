import PropTypes from "prop-types";

import CREDS from "../../../config/creds";
import { capitalize } from "../../../lib/object";
import { numberWithCommas } from "../../../lib/number";

const ProductsSummary = ({ values, productMatrix, withTaxes }) => {
  const licenseAmount = (stbpp) => {
    const {
      attributes: { amount, restrictions }
    } = stbpp;
    const discount = restrictions.discount?.[values.products[stbpp.id].billing_frequency.value];
    let numberOfMonths = values.products[stbpp.id].billing_frequency.value === "month" ? 1 : 12;
    if (discount?.months_free) numberOfMonths -= discount.months_free;
    return amount * numberOfMonths * values.products[stbpp.id].quantity;
  };

  const addonAmmount = (stbpp) => {
    const {
      attributes: {
        amount,
        restrictions: { num_of_units: minimum }
      }
    } = stbpp;
    if (minimum) {
      return amount * values.addons[stbpp.id].quantity;
    }
    return amount;
  };

  let total = 0;

  const totalWithTaxes = () => {
    if (withTaxes) {
      return (CREDS.platformTaxRate / 100.0) * total + total;
    }
    return total;
  };

  return (
    <div className="checkout-items-wrapper">
      <div className="checkout-items-top">
        {Object.keys(values.products).map((stbppId) => {
          if (!values.products[stbppId].checked) return null;

          const product = values.products[stbppId];
          const stbpp = productMatrix.groups[product.groupId].stbpps[stbppId];
          const amount = licenseAmount(stbpp);
          total += amount;
          return (
            <div key={stbppId} className="checkout-item-group">
              <div className="checkout-item-top">
                <div className="checkout-item-left">
                  {`${capitalize(productMatrix.products[stbppId].productName)} (${capitalize(
                    productMatrix.products[stbppId].tierName
                  )})`}
                </div>
                <div className="checkout-item-right">{`${numberWithCommas(amount / 100.0)} USD/${
                  product.billing_frequency.value === "month" ? "mo" : "yr"
                }`}</div>
              </div>
              <div className="checkout-item-bottom">
                <div className="checkout-item-left">{capitalize(productMatrix.products[stbppId].tierName)}</div>
                <div className="checkout-item-right">
                  for <b>{product.quantity}</b>
                  {` seats billed ${product.billing_frequency.value === "month" ? "monthly" : "annually"}`}
                </div>
              </div>
            </div>
          );
        })}
        {Object.keys(values.addons).map((stbppId) => {
          if (!values.addons[stbppId].checked) return null;

          const addon = values.addons[stbppId];
          const { stbpp } = productMatrix.addons[stbppId];
          const amount = addonAmmount(stbpp);
          total += amount;
          return (
            <div key={stbppId} className="checkout-item-group">
              <div className="checkout-item-top">
                <div className="checkout-item-left">{`${capitalize(productMatrix.addons[stbppId].addonName)}`}</div>
                <div className="checkout-item-right">{`${numberWithCommas(amount / 100.0)} USD/mo`}</div>
              </div>
              <div className="checkout-item-bottom">
                <div className="checkout-item-left" />
                <div className="checkout-item-right">
                  {stbpp.attributes.restrictions.num_of_units ? (
                    <>
                      for <b>{addon.quantity * stbpp.attributes.restrictions.num_of_units}</b>{" "}
                      {productMatrix.addons[stbppId].addonName.toLowerCase()}
                    </>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
        {withTaxes && (
          <div className="checkout-item-group">
            <div className="checkout-item-top">
              <div className="checkout-item-left">Taxes &amp; fees</div>
              <div className="checkout-item-right">
                <b>{`${CREDS.platformTaxRate}%`}</b>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="checkout-items-bottom">
        <div className="checkout-item-group ">
          <div className="checkout-item-top">
            <div className="checkout-item-left" />
            <div className="checkout-item-right" />
          </div>
        </div>
        <div className="checkout-item-group for-total">
          <div className="checkout-item-top">
            <div className="checkout-item-left">
              <b>Total</b>
            </div>
            <div className="checkout-item-right">
              <b>{`${numberWithCommas(totalWithTaxes() / 100.0)} USD`}</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

ProductsSummary.defaultProps = {
  withTaxes: false
};

ProductsSummary.propTypes = {
  withTaxes: PropTypes.bool,
  values: PropTypes.instanceOf(Object).isRequired,
  productMatrix: PropTypes.instanceOf(Object).isRequired
};

export default ProductsSummary;
