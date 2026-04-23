import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useState, useMemo, useCallback } from "react";
import { useStripe, useElements } from "@stripe/react-stripe-js";

import Card from "../../components/payment/card";
import { FORM_WITH_VALUES } from "../../config/form";
import { createToken } from "../../lib/resourceUtil/cards";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { capitalize, cardImageLabel, dispatchOtherReplay } from "../../lib/object";
import replacePaymentMethod from "../../actions/platformSubscriptions/replacePaymentMethod";

const ReplaceCardModal = ({
  auth,
  card,
  close,
  online,
  afterSave,
  openToastr,
  platformSubscription,
  replacePaymentMethod
}) => {
  const [cardError, setCardError] = useState();

  const stripe = useStripe();
  const elements = useElements();

  const initialValues = useMemo(
    () => ({
      card: {
        value: card.id,
        label: `${capitalize(cardImageLabel(card.attributes.brand))} **********${card.attributes.last_four}`
      }
    }),
    [card]
  );

  const submit = useCallback(
    async (values) => {
      if (!online) return undefined;

      const params = { id: platformSubscription.id };
      if (values.card) {
        params.card_id = values.card.value;
      } else {
        const stripeData = await createToken(values, elements, stripe, (error) => setCardError(error));
        if (!stripeData) return undefined;

        params.stripe_data = stripeData;
      }

      dispatchOtherReplay(replacePaymentMethod, params);

      return replacePaymentMethod(params)
        .then((res) => {
          afterSave(res);
          openToastr(
            generalNotification({
              resource: "cards",
              notificationText: "Card replaced successfully"
            })
          );
        })
        .catch();
    },
    [online, platformSubscription.id, replacePaymentMethod, elements, stripe, afterSave, openToastr]
  );

  return (
    <Form
      onSubmit={submit}
      initialValues={initialValues}
      subscription={FORM_WITH_VALUES}
      render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => (
        <>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Replace card</div>
            <div className="close-button" onClick={close}></div>
          </header>
          <div className="relay-modal-body form-body">
            <Card form={form} auth={auth} online={online} values={values} cardError={cardError} />
          </div>
          <footer className="relay-modal-footer ">
            <button type="button" onClick={close} disabled={submitting} className="button is-outlined">
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className={`button is-link ${submitting ? " is-loading-custom" : ""}`}
              disabled={!online || submitting || hasValidationErrors || values.card?.value === card.id}
            >
              {submitting ? "Saving" : "Save"}
            </button>
          </footer>
        </>
      )}
    />
  );
};

ReplaceCardModal.propTypes = {
  close: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  afterSave: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  card: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  replacePaymentMethod: PropTypes.func.isRequired,
  platformSubscription: PropTypes.instanceOf(Object).isRequired
};

ReplaceCardModal.propTypes = {
  close: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  afterSave: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  card: PropTypes.instanceOf(Object).isRequired,
  replacePaymentMethod: PropTypes.func.isRequired,
  platformSubscription: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { openToastr, replacePaymentMethod })(ReplaceCardModal);
