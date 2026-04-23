import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useMemo, useState } from "react";
import { useStripe, useElements } from "@stripe/react-stripe-js";

import Summary from "./summary";
import Quantity from "./quantity";
// import ExistingCoupon from "./existingCoupon";
import Card from "../../../../components/payment/card";
import { FORM_WITH_VALUES } from "../../../../config/form";
import { createToken } from "../../../../lib/resourceUtil/cards";
import buyLicenses from "../../../../actions/licenses/buyLicenses";
import { periodOptions } from "../../../../lib/resourceUtil/billing";
import { capitalize, cardImageLabel, dispatchOtherReplay } from "../../../../lib/object";

const BuyModal = ({ auth, card, stbpp, online, coupon, buyLicenses, afterBuyAddon, toggleShowBuyModal }) => {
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
    values.billing_frequency = periodOptions.month;
    values.quantity = 1;
    return values;
  }, [card]);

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

    return buyLicenses(params).then(afterBuyAddon).catch();
  };

  return (
    <Form
      onSubmit={onSubmit}
      initialValues={initialValues}
      subscription={FORM_WITH_VALUES}
      render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => (
        <>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Purchase addon</div>
            <div className="close-button" onClick={toggleShowBuyModal} />
          </header>
          <div className="relay-modal-body form-body no-scroll">
            {stbpp.attributes.restrictions.num_of_units ? (
              <div className="input-group">
                <Quantity form={form} stbpp={stbpp} values={values} />
              </div>
            ) : null}
            <Card form={form} auth={auth} stripe={stripe} online={online} values={values} cardError={cardError} />
            {/* {coupon ? <ExistingCoupon coupon={coupon} /> : null} */}
            <Summary values={values} stbpp={stbpp} coupon={coupon} />
          </div>
          <footer className="relay-modal-footer">
            <button type="button" className="button is-outlined" onClick={toggleShowBuyModal}>
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="button is-link"
              disabled={!stripe || !online || submitting || hasValidationErrors}
            >
              Buy
            </button>
          </footer>
        </>
      )}
    />
  );
};

BuyModal.defaultProps = {
  card: undefined,
  coupon: undefined
};

BuyModal.propTypes = {
  online: PropTypes.bool.isRequired,
  card: PropTypes.instanceOf(Object),
  coupon: PropTypes.instanceOf(Object),
  buyLicenses: PropTypes.func.isRequired,
  afterBuyAddon: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  toggleShowBuyModal: PropTypes.func.isRequired,
  stbpp: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { buyLicenses })(BuyModal);
