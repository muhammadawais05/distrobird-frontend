import PropTypes from "prop-types";
import { Form, Field } from "react-final-form";
import StripeCard from "../../../components/payment/stripeCard";

import { FORM_SUBSCRIPTION } from "../../../config/form";
import TextInput from "../../../components/inputs/textInput";
import BillingAddressFields from "../../../components/payment/billingAddressFields";

const PaymentForm = ({ submit, prevTab, amounts, invoice, disabled, cardError }) => {
  return (
    <section className="invoice-payment-form">
      <Form
        onSubmit={submit}
        subscription={FORM_SUBSCRIPTION}
        render={({ hasValidationErrors, submitting, handleSubmit }) => (
          <>
            <div className="input-group">
              <label className="input-label">Name on card</label>
              <Field
                name="name"
                className="input-text"
                component={TextInput}
                validate={(value) => (value ? undefined : "Required")}
              />
            </div>
            <div className="input-group">
              <label className="input-label">Card Information</label>
              <StripeCard cardError={cardError} nameOnCardFieldName="name" />
            </div>
            {invoice.attributes.request_address ? (
              <div className="input-group">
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
              </div>
            ) : (
              ""
            )}
            <button
              type="button"
              onClick={handleSubmit}
              className="button is-link"
              disabled={hasValidationErrors || submitting || disabled}
            >
              {`Pay ${amounts.total}`}
            </button>
            <a className="invoice-back-link" onClick={prevTab}>
              Return to invoice details
            </a>
          </>
        )}
      />
    </section>
  );
};

PaymentForm.defaultProps = { cardError: "" };

PaymentForm.propTypes = {
  cardError: PropTypes.string,
  submit: PropTypes.func.isRequired,
  prevTab: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired,
  amounts: PropTypes.instanceOf(Object).isRequired,
  invoice: PropTypes.instanceOf(Object).isRequired
};

export default PaymentForm;
