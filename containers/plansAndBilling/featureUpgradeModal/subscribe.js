import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useMemo, useCallback } from "react";

import Image from "../../../components/image";
import Card from "../../../components/payment/card";
import NumberInput from "../../../components/inputs/numberInput";
import { periodOptions } from "../../../lib/resourceUtil/billing";
import counterSubImage from "../../../public/images/counter-sub.svg";
import counterAddImage from "../../../public/images/counter-add.svg";
import SelectInput from "../../../components/inputs/selectInput/selectInput";
import { titleize } from "../../../lib/object";
import Summary from "./summary";

const Subscribe = ({
  auth,
  form,
  stripe,
  online,
  values,
  stbpps,
  cardError,
  platformFeaturesData,
  platformSubscriptionsByStbpp
}) => {
  const stbpp = stbpps[values.stbppId];
  const subscriptionTier = platformFeaturesData.subscription_tier[stbpp.attributes.subscription_tier_id];
  const minLicenses = stbpp.attributes.restrictions.min_licenses;
  const maxLicenses = stbpp.attributes.restrictions.max_licenses;
  const platformSubscription = platformSubscriptionsByStbpp[values.stbppId];
  const platformFeatureGroup = platformFeaturesData.platform_feature_group[stbpp.attributes.billable_id];
  const numOfLicenses = platformSubscription?.attributes?.licenses_count || 0;

  const options = useMemo(() => {
    const { plans } = stbpp.attributes.restrictions;
    return plans.map((plan) => periodOptions[plan]);
  }, [stbpp.attributes.restrictions]);

  const onQuantityChange = useCallback(
    (quantity) => {
      if (!quantity) return undefined;

      const newLicensesCount = numOfLicenses + quantity;
      if ((maxLicenses && newLicensesCount > maxLicenses) || (minLicenses && newLicensesCount < minLicenses))
        return undefined;

      form.change("quantity", quantity);
      return undefined;
    },
    [numOfLicenses, maxLicenses, minLicenses, form]
  );

  return (
    <>
      <div className="relay-modal-body-info">
        <h3 className="title">
          <span>
            {`${titleize(platformFeatureGroup.attributes.name)} (${titleize(subscriptionTier.attributes.name)})`}
          </span>
        </h3>
        {stbpp.attributes.restrictions.discount?.year?.months_free ? (
          <p className="info-text">Get two months free with annual subscription</p>
        ) : null}
      </div>
      <div className="input-group">
        <div className="subscription-product-block">
          <div className="product-plan-wrapper">
            <div className="input-sub-group">
              <label className="input-label">
                <div className="label-text">Subscription type</div>
              </label>
              <Field options={options} component={SelectInput} name="billing_frequency" className="select-option" />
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
                    onClick={() => onQuantityChange(values.quantity - 1)}
                  />
                </div>
                <NumberInput
                  name="quantity"
                  value={values.quantity}
                  className="input-text counter-input"
                  onChange={(e) => onQuantityChange(parseInt(e.target.value, 10))}
                />
                <div className="counter-action">
                  <Image
                    src={counterAddImage}
                    alt="counter add action icon"
                    onClick={() => onQuantityChange(values.quantity + 1)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr className="input-divider" />
      <Card form={form} auth={auth} stripe={stripe} online={online} values={values} cardError={cardError} />
      <hr className="input-divider" />
      <Summary stbpp={stbpp} values={values} />
    </>
  );
};

Subscribe.defaultProps = {
  stripe: undefined
};

Subscribe.propTypes = {
  online: PropTypes.bool.isRequired,
  stripe: PropTypes.instanceOf(Object),
  cardError: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  stbpps: PropTypes.instanceOf(Object).isRequired,
  platformFeaturesData: PropTypes.instanceOf(Object).isRequired,
  platformSubscriptionsByStbpp: PropTypes.instanceOf(Object).isRequired
};

export default Subscribe;
