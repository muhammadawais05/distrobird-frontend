import PropTypes from "prop-types";

import CREDS from "../../../config/creds";
import { numberWithCommas } from "../../../lib/number";

const Summary = ({ stbpp, values }) => {
  const {
    attributes: { amount, restrictions }
  } = stbpp;

  const licenseAmount = () => {
    const discount = restrictions.discount?.[values.billing_frequency.value];
    let numberOfMonths = values.billing_frequency.value === "month" ? 1 : 12;
    if (discount?.months_free) numberOfMonths -= discount.months_free;
    return amount * numberOfMonths;
  };

  const licensesAmount = licenseAmount() * values.quantity;

  const licensesAmountWithTaxes = (CREDS.platformTaxRate / 100.0) * licensesAmount + licensesAmount;

  return (
    <div className="input-group">
      <div className="single-line-child">
        <label className="input-label" htmlFor="ti-coupon">
          <div className="label-text">Bill summary</div>
        </label>
        <div className="relay-modal-info-container">
          <div className="relay-modal-info-item">
            <span className="muted">Total license bill</span>
            <span>{`US ${numberWithCommas(licensesAmount / 100.0)}`}</span>
          </div>
          <div className="relay-modal-info-item">
            <span>Taxes &amp; fees</span>
            <span>
              <b>{`${CREDS.platformTaxRate}%`}</b>
            </span>
          </div>
          <div className="relay-modal-info-item total">
            <span>
              <b>Estimated total license bill</b>
            </span>
            <span>
              <b className="">{`US ${numberWithCommas(licensesAmountWithTaxes / 100.0)}`}</b>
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
