import PropTypes from "prop-types";

import CREDS from "../../../../config/creds";
import { numberWithCommas } from "../../../../lib/number";

const Summary = ({ stbpp, values, coupon }) => {
  const {
    attributes: { amount }
  } = stbpp;

  const addonAmount = amount * values.quantity;

  const couponAmount = () => {
    if (coupon.attributes.details.amount_off) return coupon.attributes.details.amount_off;

    return (coupon.attributes.details.percent_off / 100.0) * addonAmount;
  };

  const addonAmountWithCoupon = coupon ? addonAmount - couponAmount() : addonAmount;

  const addonAmountWithTaxes = (CREDS.platformTaxRate / 100.0) * addonAmountWithCoupon + addonAmountWithCoupon;

  return (
    <div className="input-group  ">
      <div className="single-line-child">
        <label className="input-label" htmlFor="ti-coupon">
          <div className="label-text">Bill summary</div>
        </label>
        <div className="relay-modal-info-container">
          <div className="relay-modal-info-item">
            <span className="muted">Total addon bill</span>
            <span>{`US ${numberWithCommas(addonAmount / 100.0)}`}</span>
          </div>
          {coupon ? (
            <div className="relay-modal-info-item">
              <span>
                <b>{`${
                  coupon.attributes.details.percent_off
                    ? `${coupon.attributes.details.percent_off}%`
                    : `${numberWithCommas(coupon.attributes.details.amount_off / 100.0)}`
                } discount off`}</b>
                <span className="muted"> from coupon</span>
              </span>
              <span>
                <b className="has-text-green">{`US ${numberWithCommas(couponAmount() / 100.0)}`}</b>
              </span>
            </div>
          ) : null}
          <div className="relay-modal-info-item">
            <span>Taxes &amp; fees</span>
            <span>
              <b>{`${CREDS.platformTaxRate}%`}</b>
            </span>
          </div>
          <div className="relay-modal-info-item total">
            <span>
              <b>Estimated total bill</b>
            </span>
            <span>
              <b className="">{`US ${numberWithCommas(addonAmountWithTaxes / 100.0)}`}</b>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

Summary.defaultProps = {
  coupon: undefined
};

Summary.propTypes = {
  coupon: PropTypes.instanceOf(Object),
  stbpp: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default Summary;
