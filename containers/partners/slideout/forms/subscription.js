import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";
import { useEffect, useRef, useState } from "react";
import { useStripe, useElements } from "@stripe/react-stripe-js";

import getPath from "../../../../config/url";
import FormLabel from "../../../../components/formLabel";
import { FORM_WITH_VALUES } from "../../../../config/form";
import { formatTableDate } from "../../../../lib/dateUtil";
import { stringifyUrlAndParams } from "../../../../lib/object";
import { createToken } from "../../../../lib/resourceUtil/cards";
import showPartner from "../../../../actions/partners/showPartner";
import StripeCard from "../../../../components/payment/stripeCard";
import NumberInput from "../../../../components/inputs/numberInput";
import SelectField from "../../../../components/fields/selectField";
import createWhiteLabelSubscription from "../../../../actions/platformSubscriptions/createWhiteLabelSubscription";
import updateWhiteLabelSubscription from "../../../../actions/platformSubscriptions/updateWhiteLabelSubscription";
import cancelWhiteLabelSubscription from "../../../../actions/platformSubscriptions/cancelWhiteLabelSubscription";
import { subscriptionIntervals, whiteLabelSubscriptionInitialValues } from "../../../../lib/resourceUtil/partners";

const Subscription = ({
  online,
  partner,
  showPartner,
  createWhiteLabelSubscription,
  updateWhiteLabelSubscription,
  cancelWhiteLabelSubscription
}) => {
  const finalForm = useRef([]);
  const initialValues = useRef();
  const cardOptions = useRef([]);

  const [data, setData] = useState();
  const [cardError, setCardError] = useState();
  const [cancelling, setCancelling] = useState(false);
  const [fetchedData, setFetchedData] = useState(false);

  const stripe = useStripe();
  const elements = useElements();

  const platformSubscription = Object.values(data?.platform_subscription || {})[0];

  const isWhiteLabel = partner?.attributes.partner_type === "white_label";

  useEffect(() => {
    if (!partner || fetchedData || !online) return;

    const url = stringifyUrlAndParams(
      getPath("adminPartnerShowPath", {
        id: partner.id
      }).as,
      { type: "for_white_label_subscription" }
    );

    showPartner(url).then((response) => {
      if (response.card) {
        cardOptions.current = Object.values(response.card).map((card) => {
          return {
            value: card.id,
            label: `xxxx xxxx xxxx ${card.attributes.last_four}`
          };
        });
      }
      setData(response);
      setFetchedData(true);
      initialValues.current = whiteLabelSubscriptionInitialValues(data);
    });
  }, [partner, fetchedData, online, showPartner, data]);

  const submit = async (values) => {
    if (!online) return;

    const params = {
      partner_id: partner.id,
      id: platformSubscription?.id
    };
    if (values.card) {
      params.card_id = values.card.value;
    } else {
      const stripeData = await createToken(values, elements, stripe, (error) => setCardError(error));
      if (!stripeData) return; // ToDo check that button is re-enabled

      setCardError(undefined);
      params.stripe_data = stripeData;
    }
    const { interval, amount } = initialValues.current;
    if (parseFloat(values.amount) !== parseFloat(amount) || interval.value !== values.interval.value) {
      params.amount = values.amount * 100;
      params.interval = values.interval.value;
    }

    const action = platformSubscription ? updateWhiteLabelSubscription : createWhiteLabelSubscription;
    return action(params).then(() => {
      finalForm.current.initialize(values);
    });
  };

  const cancel = () => {
    if (!online) return;

    setCancelling(true);
    cancelWhiteLabelSubscription({
      id: platformSubscription.id,
      partner_id: partner.id
    })
      .then(() => {
        setData(undefined);
        finalForm.current.initialize(whiteLabelSubscriptionInitialValues());
      })
      .finally(() => {
        setCancelling(false);
      });
  };

  if (!isWhiteLabel || !fetchedData) return "";

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_WITH_VALUES}
      initialValues={initialValues.current}
      render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
        finalForm.current = form;
        return (
          <>
            <div className="input-group">
              <label className="input-label" htmlFor="partner-subscription-type">
                <div className="label-text">Subscription amount</div>
              </label>
              <div className="static-input-group">
                <div className="static-content left">$</div>
                <Field
                  min={1}
                  name="amount"
                  decimalPlaces={2}
                  component={NumberInput}
                  className="input-text static-left"
                  validate={(val) => (val ? undefined : "Required")}
                />
              </div>
            </div>
            <div className="input-group">
              <label className="input-label" htmlFor="partner-subscription-type">
                <div className="label-text">Subscription type</div>
              </label>
              <SelectField name="interval" options={subscriptionIntervals} />
            </div>
            {values.card ? (
              <div className="input-group">
                <label className="input-label">
                  <div className="label-text">Select card</div>
                </label>
                <SelectField name="card" className="select-option" options={cardOptions.current} />
                <a className="form-link addition" onClick={() => form.change("card", undefined)}>
                  + Add new card
                </a>
              </div>
            ) : (
              <div className="input-group">
                <FormLabel label="Card information" />
                <StripeCard cardError={cardError} />
                {cardOptions.current.length ? (
                  <a className="form-link addition" onClick={() => form.change("card", cardOptions.current[0])}>
                    Use existing card
                  </a>
                ) : (
                  ""
                )}
              </div>
            )}
            <div className="user-info-block input-group">
              <button
                onClick={handleSubmit}
                className="button is-link is-fullwidth"
                disabled={!online || cancelling || submitting || hasValidationErrors}
              >
                {platformSubscription ? "Update Subscription" : "Create subscription"}
              </button>
            </div>
            {platformSubscription && (
              <>
                <div className="user-info-block input-group">
                  <button
                    type="button"
                    onClick={cancel}
                    className="button is-danger is-fullwidth"
                    disabled={!online || submitting || cancelling}
                  >
                    Cancel subscription
                  </button>
                </div>
                <div className="user-info-block has-static-input">
                  <div className="user-info-head">Current billing cycle</div>
                  <div className="user-info">
                    <>{formatTableDate(platformSubscription.attributes.data.current_period_start)}</>
                    {" - "}
                    <>{formatTableDate(platformSubscription.attributes.data.current_period_end)}</>
                  </div>
                </div>
              </>
            )}
          </>
        );
      }}
    />
  );
};

Subscription.propTypes = {
  online: PropTypes.bool.isRequired,
  showPartner: PropTypes.func.isRequired,
  partner: PropTypes.instanceOf(Object).isRequired,
  createWhiteLabelSubscription: PropTypes.func.isRequired,
  updateWhiteLabelSubscription: PropTypes.func.isRequired,
  cancelWhiteLabelSubscription: PropTypes.func.isRequired
};

Subscription.propTypes = {
  online: PropTypes.bool.isRequired,
  showPartner: PropTypes.func.isRequired,
  partner: PropTypes.instanceOf(Object).isRequired,
  createWhiteLabelSubscription: PropTypes.func.isRequired,
  updateWhiteLabelSubscription: PropTypes.func.isRequired,
  cancelWhiteLabelSubscription: PropTypes.func.isRequired
};

export default connect(null, {
  showPartner,
  createWhiteLabelSubscription,
  updateWhiteLabelSubscription,
  cancelWhiteLabelSubscription
})(Subscription);
