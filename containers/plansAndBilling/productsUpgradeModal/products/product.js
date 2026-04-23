import PropTypes from "prop-types";
import { useMemo, useState, useEffect } from "react";

import Image from "../../../../components/image";
import { capitalize } from "../../../../lib/object";
import { numberWithCommas } from "../../../../lib/number";
import NumberInput from "../../../../components/inputs/numberInput";
import { periodOptions } from "../../../../lib/resourceUtil/billing";
import counterSubImage from "../../../../public/images/counter-sub.svg";
import counterAddImage from "../../../../public/images/counter-add.svg";
import SelectInput from "../../../../components/inputs/selectInput/selectInput";

const Product = ({ form, stbpp, values, productMatrix }) => {
  const [showPlans, setShowPlans] = useState(false);

  const toggleShowPlans = () => setShowPlans((show) => !show);

  const {
    checked,
    quantity,
    billing_frequency: { value: billingFrequency }
  } = values.products[stbpp.id];

  const onCheckboxChange = () => {
    const products = { ...values.products };
    products[stbpp.id].checked = !checked;
    form.change("products", products);
  };

  const onBillingFrequencyChange = (value) => {
    const products = { ...values.products };
    products[stbpp.id].billing_frequency = value;
    form.change("products", products);
  };

  const onLicensesChange = (value) => {
    if (!value) return undefined;

    const minLicenses = stbpp.attributes.restrictions.min_licenses;
    const maxLicenses = stbpp.attributes.restrictions.max_licenses;

    if ((minLicenses && value < minLicenses) || (maxLicenses && value > maxLicenses)) {
      return undefined;
    }

    const products = { ...values.products };
    products[stbpp.id].quantity = value;
    form.change("products", products);

    return undefined;
  };

  const licenseAmount = () => {
    const {
      attributes: { amount, restrictions }
    } = stbpp;
    const discount = restrictions.discount?.[billingFrequency];
    let numberOfMonths = billingFrequency === "month" ? 1 : 12;
    if (discount?.months_free) numberOfMonths -= discount.months_free;
    return amount * numberOfMonths * quantity;
  };

  const options = useMemo(() => {
    const { plans } = stbpp.attributes.restrictions;
    return plans.map((plan) => periodOptions[plan]);
  }, [stbpp.attributes.restrictions]);

  useEffect(() => {
    setShowPlans(checked);
  }, [checked]);

  return (
    <div className="subscription-product-block is-opened">
      <div className="product-block-head">
        <input type="checkbox" checked={checked} onChange={onCheckboxChange} className="product-block-checkbox" />
        <label onClick={onCheckboxChange} className="product-block-name-desc">
          <h6 className="product-block-name">
            <b>{`${capitalize(productMatrix.products[stbpp.id].productName)} (${capitalize(
              productMatrix.products[stbpp.id].tierName
            )})`}</b>
          </h6>
          <p className="product-block-desc">
            {productMatrix.groups[stbpp.attributes.billable_id].platformFeatureGroup.attributes.description}
          </p>
        </label>
      </div>
      <hr className="product-block-divider" />
      <div className="product-block-body">
        <div className="product-plan-toggle-summary">
          <a onClick={toggleShowPlans} className="product-plan-toggle">
            {showPlans ? "Hide plans" : "Show plans"}
          </a>
          {checked && (
            <p className="product-plan-summary">
              <span className="product-plan-seats">{`${quantity} seats`}</span> •{" "}
              <span className="product-plan">{`${capitalize(productMatrix.products[stbpp.id].tierName)} plan`}</span> •{" "}
              <span className="product-plan-price-min">
                <b>{`${numberWithCommas(licenseAmount() / 100.0)} USD`}</b>
              </span>
            </p>
          )}
        </div>
        {showPlans && (
          <div className="product-plan-wrapper">
            <div className="input-sub-group">
              <label className="input-label">
                <div className="label-text">Subscription type</div>
              </label>
              <SelectInput
                options={options}
                name="billing_frequency"
                className="select-option"
                onChange={onBillingFrequencyChange}
                value={values.products[stbpp.id].billing_frequency}
              />
            </div>
            <div className="input-sub-group">
              <label className="input-label">
                <div className="label-text">Number of seats</div>
              </label>
              <div className="counter-input-group">
                <div className="counter-action">
                  <Image
                    src={counterSubImage}
                    alt="counter reduce action icon"
                    onClick={() => onLicensesChange(quantity - 1)}
                  />
                </div>
                <NumberInput
                  name="quantity"
                  value={quantity}
                  className="input-text counter-input"
                  min={stbpp.attributes.restrictions.min_licenses}
                  onChange={(e) => onLicensesChange(e.target.value)}
                />
                <div className="counter-action">
                  <Image
                    src={counterAddImage}
                    alt="counter add action icon"
                    onClick={() => onLicensesChange(quantity + 1)}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

Product.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired,
  stbpp: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  productMatrix: PropTypes.instanceOf(Object).isRequired
};

export default Product;
