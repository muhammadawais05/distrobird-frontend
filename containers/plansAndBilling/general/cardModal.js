import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useState, useRef } from "react";
import { useStripe, useElements } from "@stripe/react-stripe-js";

import Image from "../../../components/image";
import FormLabel from "../../../components/formLabel";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import updateCard from "../../../actions/cards/updateCard";
import createCard from "../../../actions/cards/createCard";
import Checkbox from "../../../components/inputs/checkbox";
import { countriesObject } from "../../../config/countries";
import TextInput from "../../../components/inputs/textInput";
import StripeCard from "../../../components/payment/stripeCard";
import NumberInput from "../../../components/inputs/numberInput";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import { cardImageLabel, dispatchOtherReplay } from "../../../lib/object";
import { cardImages, createToken } from "../../../lib/resourceUtil/cards";
import BillingAddressFields from "../../../components/payment/billingAddressFields";

const CardModal = ({ card, close, online, afterSave, openToastr, updateCard, createCard }) => {
  const [cardError, setCardError] = useState();

  const stripe = useStripe();
  const elements = useElements();

  const initialValues = useRef({
    id: card?.id,
    name: card?.attributes.name,
    exp_year: card?.attributes.exp_year,
    default: card?.attributes.is_default,
    exp_month: card?.attributes.exp_month,
    city: card?.attributes.billing_address.city,
    state: card?.attributes.billing_address.state,
    address: card?.attributes.billing_address.address,
    zip_code: card?.attributes.billing_address.zip_code,
    country: countriesObject[card?.attributes.billing_address.country]
  });

  const submit = async (values) => {
    if (!online) return undefined;

    const params = { id: values.id, default: values.default };
    if (params.id) {
      params.name = values.name;
      params.address_city = values.city;
      params.exp_year = values.exp_year;
      params.exp_month = values.exp_month;
      params.address_state = values.state;
      params.address_zip = values.zip_code;
      params.address_line1 = values.address;
      params.address_country = values.country.value;
    } else {
      const cardData = await createToken(values, elements, stripe, (error) => setCardError(error));
      if (!cardData) return undefined; // ToDo check that button is re-enabled

      params.stripe_data = cardData;
    }

    const saveCard = card ? updateCard : createCard;

    dispatchOtherReplay(saveCard, params);

    return saveCard(params).then((res) => {
      openToastr(
        generalNotification({
          resource: "cards",
          notificationText: `Card ${card ? "updated" : "added"} successfully`
        })
      );
      afterSave(res);
    });
  };

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_SUBSCRIPTION}
      initialValues={initialValues.current}
      render={({ form, submitting, handleSubmit, hasValidationErrors }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Add payment method</div>
            <div className="close-button" onClick={close}></div>
          </header>
          <div className="relay-modal-body form-body no-scroll">
            <div className="input-group">
              <FormLabel label="Name on card" />
              <Field
                name="name"
                component={TextInput}
                className="input-text"
                validate={(val) => (val?.trim() ? undefined : "Required")}
              />
            </div>
            <div className="input-group">
              <FormLabel label="Card information" />
              {card ? (
                <div className="card-info-field">
                  <div className="input-icon-group">
                    <input
                      readOnly
                      type="text"
                      maxLength="20"
                      className="input-text"
                      id="payment-card-info"
                      placeholder={`     ****    ****    ****    ${card.attributes.last_four}`}
                    />
                    <div className="payment-icons-wrapper">
                      <div className="payment-icon">
                        <Image src={`/images/${cardImages[cardImageLabel(card.attributes.brand)]}.svg`} alt="" />
                      </div>
                    </div>
                  </div>
                  <Field
                    max={12}
                    isInteger
                    name="exp_month"
                    placeholder="MM"
                    id="card-expiry"
                    className="input-text"
                    component={NumberInput}
                    validate={(val) => (parseInt(val) ? undefined : "Required")}
                  />
                  <Field
                    isInteger
                    max={9999}
                    id="card-cvc"
                    name="exp_year"
                    placeholder="YYYY"
                    className="input-text"
                    component={NumberInput}
                    validate={(val) => (parseInt(val, 10) ? undefined : "Required")}
                  />
                </div>
              ) : (
                <StripeCard cardError={cardError} />
              )}
            </div>
            <div>
              <BillingAddressFields
                nameOfCityField="city"
                nameOfStateField="state"
                placeholder="Select Country"
                nameOfAddressField="address"
                idOfCityField="payment-city"
                nameOfCountryField="country"
                idOfStateField="payment-state"
                idOfCountryField="payment-country"
                idOfAddressField="payment-address"
              />
              <div className="input-sub-group">
                <div className="checkbox-group">
                  <Field
                    name="default"
                    component={Checkbox}
                    className="checkbox"
                    labelclassname="checkbox-label"
                    label="Set as default payment method"
                    disabled={!!card?.attributes.is_default}
                    onChange={(event) => {
                      if (card?.attributes.is_default) return;
                      form.change("default", event.target.checked);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
          <footer className="relay-modal-footer ">
            <button type="button" onClick={close} disabled={submitting} className="button is-outlined">
              Cancel
            </button>
            <button
              type="submit"
              className={`button is-link ${submitting ? " is-loading-custom" : ""}`}
              disabled={submitting || hasValidationErrors || !online}
            >
              {submitting ? "Saving" : "Save"}
            </button>
          </footer>
        </form>
      )}
    />
  );
};

CardModal.defaultProps = {
  card: null
};

CardModal.propTypes = {
  close: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  card: PropTypes.instanceOf(Object),
  afterSave: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  updateCard: PropTypes.func.isRequired,
  createCard: PropTypes.func.isRequired
};

export default connect(null, { openToastr, updateCard, createCard })(CardModal);
