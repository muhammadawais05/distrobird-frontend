import PropTypes from "prop-types";

import { numberWithCommas } from "../../../../../lib/number";

const ExistingCoupon = ({ coupon }) => {
  return (
    <div className="input-group">
      <label className="input-label" htmlFor="existing-coupon">
        <div className="label-text">Applied coupon</div>
      </label>
      <div className="checkout-items-wrapper inline">
        <div className="checkout-items-top">
          <div className="checkout-item-group no-borders">
            <div className="checkout-item-top">
              <div className="checkout-item-left">{coupon.attributes.name}</div>
              <div className="checkout-item-right">{`${coupon.attributes.name}(${
                coupon.attributes.details.percent_off
                  ? `${coupon.attributes.details.percent_off}%`
                  : numberWithCommas(coupon.attributes.details.amount_off / 100)
              } off)`}</div>
            </div>
            <div className="checkout-item-bottom">
              <div className="checkout-item-left">{`Type: ${
                coupon.attributes.details.percent_off ? "percentage" : "amount"
              }`}</div>
              {coupon.attributes.details.duration === "repeating" ? (
                <div className="checkout-item-right">{`Duration: ${coupon.attributes.details.duration_in_months}`}</div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

ExistingCoupon.propTypes = {
  coupon: PropTypes.instanceOf(Object).isRequired
};

export default ExistingCoupon;
