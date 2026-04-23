import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useMemo, useState } from "react";
import { useStripe, useElements } from "@stripe/react-stripe-js";

import Summary from "./summary";
// import ExistingCoupon from "./existingCoupon";
import BillingFrequency from "./billingFrequency";
import NumberOfLicenses from "./numberOfLicenses";
import Card from "../../../../../components/payment/card";
import { FORM_WITH_VALUES } from "../../../../../config/form";
import { createToken } from "../../../../../lib/resourceUtil/cards";
import buyLicenses from "../../../../../actions/licenses/buyLicenses";
import { periodOptions } from "../../../../../lib/resourceUtil/billing";
import { capitalize, cardImageLabel, dispatchOtherReplay } from "../../../../../lib/object";

const BuyLicenseModal = ({
  auth,
  card,
  stbpp,
  online,
  coupon,
  buyLicenses,
  platformPlan,
  afterBuyLicenses,
  platformSubscription,
  toggleShowBuyLicensesModal
}) => {
  const [cardError, setCardError] = useState("");

  const stripe = useStripe();
  const elements = useElements();

  const initialValues = useMemo(() => {
    const values = {};

    if (card) {
      values.card = {
        value: card.id,
        label: `${capitalize(cardImageLabel(card.attributes.brand))} **********${card.attributes.last_four}`
      };
    }
    values.billing_frequency =
      periodOptions[platformPlan ? platformPlan.attributes.interval : stbpp.attributes.restrictions.plans[0]];
    values.quantity = platformSubscription ? 1 : stbpp.attributes.restrictions.min_licenses;
    return values;
  }, [
    card,
    platformPlan,
    platformSubscription,
    stbpp.attributes.restrictions.plans,
    stbpp.attributes.restrictions.min_licenses
  ]);

  const onSubmit = async (values) => {
    if (!online) return undefined;

    const params = {
      subscription_tier_billable_platform_products: {
        [stbpp.id]: {
          quantity: values.quantity,
          interval: values.billing_frequency.value
        }
      }
    };

    if (values.card) {
      params.card_id = values.card.value;
    } else {
      const stripeData = await createToken(values, elements, stripe, (error) => setCardError(error));
      if (!stripeData) return undefined;

      params.stripe_data = stripeData;
    }

    dispatchOtherReplay(buyLicenses, params);

    return buyLicenses(params).then(afterBuyLicenses).catch();
  };

  return (
    <Form
      onSubmit={onSubmit}
      initialValues={initialValues}
      subscription={FORM_WITH_VALUES}
      render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => (
        <>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Buy license</div>
            <div className="close-button" onClick={toggleShowBuyLicensesModal} />
          </header>
          <div className="relay-modal-body form-body">
            <div className="input-group">
              <div className="single-line">
                <BillingFrequency stbpp={stbpp} platformSubscription={platformSubscription} />
                <NumberOfLicenses
                  form={form}
                  stbpp={stbpp}
                  values={values}
                  platformSubscription={platformSubscription}
                />
              </div>
            </div>
            <Card form={form} auth={auth} stripe={stripe} online={online} values={values} cardError={cardError} />
            {/* {coupon ? <ExistingCoupon coupon={coupon} /> : null} */}
            <Summary values={values} stbpp={stbpp} coupon={coupon} />
          </div>
          <footer className="relay-modal-footer">
            <button type="button" className="button is-outlined" onClick={toggleShowBuyLicensesModal}>
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!stripe || !online || submitting || hasValidationErrors}
              className={`button is-link${submitting ? " is-loading-custom" : ""}`}
            >
              Buy
            </button>
          </footer>
        </>
      )}
    />
  );
};

BuyLicenseModal.defaultProps = {
  card: undefined,
  coupon: undefined,
  platformPlan: undefined,
  platformSubscription: undefined
};

BuyLicenseModal.propTypes = {
  online: PropTypes.bool.isRequired,
  card: PropTypes.instanceOf(Object),
  coupon: PropTypes.instanceOf(Object),
  buyLicenses: PropTypes.func.isRequired,
  platformPlan: PropTypes.instanceOf(Object),
  afterBuyLicenses: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  stbpp: PropTypes.instanceOf(Object).isRequired,
  platformSubscription: PropTypes.instanceOf(Object),
  toggleShowBuyLicensesModal: PropTypes.func.isRequired
};

export default connect(null, { buyLicenses })(BuyLicenseModal);
