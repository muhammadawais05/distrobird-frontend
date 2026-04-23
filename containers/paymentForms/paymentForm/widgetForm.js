import { useState } from "react";
import PropTypes from "prop-types";
import { Field, FormSpy } from "react-final-form";

import Cards from "./cards";
import Email from "./email";
import Login from "./login";
import Confirmation from "./confirmation";
import CustomFormFields from "./customFormFields";
import PasswordShow from "../../common/passwordShow";
import { numberWithCommas } from "../../../lib/number";
import Checkbox from "../../../components/inputs/checkbox";
import TextInput from "../../../components/inputs/textInput";
import useAppName from "../../../components/hooks/useAppName";
import StripeCard from "../../../components/payment/stripeCard";
import PhoneNumberField from "../../../components/fields/phoneNumberField";
import { checkPassword, validatePassword } from "../../../lib/resourceUtil/auth";
// import PasswordCheckSection from "../../../components/auth/passwordCheckSection";
import BillingAddressFields from "../../../components/payment/billingAddressFields";
import { additionalFeeValue, withTransactionFee } from "../../../lib/resourceUtil/products";

const WidgetForm = ({
  user,
  form,
  cards,
  items,
  logout,
  getCards,
  disabled,
  cardError,
  userExists,
  paymentForm,
  itemAmounts,
  checkUserExists,
  asyncValidating,
  setAsyncValidating,
  showRelayConfirmationPage
}) => {
  const appName = useAppName();

  const [inputType, setInputType] = useState("password");
  const [passwordValueCheck, setPasswordValueCheck] = useState({});
  const [showPasswordCheck, setShowPasswordCheck] = useState(false);

  const checkPasswordValue = (value) => {
    setPasswordValueCheck(checkPassword(value));
  };

  const getTotalAmount = (values) => {
    const { amount, item_id, item_amount_id } = values;

    if (!item_id) return;

    const withoutAdditionalFee = item_amount_id
      ? itemAmounts[item_amount_id].attributes.amount
      : amount
      ? amount * 100
      : 0;
    if (!withoutAdditionalFee) return;

    const {
      attributes: { charge_additional_fee, additional_fees }
    } = items[item_id];

    let withItemAdditionalFees = withoutAdditionalFee;
    if (charge_additional_fee) {
      withItemAdditionalFees += additional_fees.reduce(
        (total, fee) => additionalFeeValue(fee, withoutAdditionalFee),
        0
      );
    }

    const withPaymentFormAdditionalFees = withItemAdditionalFees;
    // This will be useful when we begin to support multi item payments
    // if (paymentForm.attributes.charge_additional_fee) {
    //   withPaymentFormAdditionalFees += paymentForm.attributes.additional_fees.reduce(
    //     (total, fee) => {
    //       if (fee.type === "amount") {
    //         return fee.value;
    //       } else if (fee.type === "percent") {
    //         return (fee.value / 100.0) * withItemAdditionalFees;
    //       }
    //     },
    //     0
    //   );
    // }

    const totalAmount =
      values.cover_transaction_fee && !values.recurring
        ? withTransactionFee(withPaymentFormAdditionalFees)
        : withPaymentFormAdditionalFees;

    return (totalAmount / 100.0).toFixed(2);
  };

  const buttonText = (values) => {
    const totalAmount = getTotalAmount(values);
    if (totalAmount) return `Pay ${numberWithCommas(totalAmount)}`;

    return "Pay";
  };

  const customStyles = () => ({
    backgroundColor: paymentForm.attributes.theme_color
  });

  return (
    <div className="payment-form column is-6">
      {showRelayConfirmationPage ? (
        <Confirmation user={user} />
      ) : (
        <FormSpy>
          {({ values }) => (
            <>
              <div className="payment-user-details-wrapper">
                {user ? (
                  <Cards form={form} user={user} cards={cards} values={values} logout={logout} />
                ) : (
                  <>
                    <Email
                      form={form}
                      userExists={userExists}
                      checkUserExists={checkUserExists}
                      setAsyncValidating={setAsyncValidating}
                    />
                    {userExists ? (
                      <Login
                        getCards={getCards}
                        email={values.email}
                        customStyles={customStyles()}
                        asyncValidating={asyncValidating}
                      />
                    ) : (
                      ""
                    )}
                    <div className="input-group">
                      <PhoneNumberField
                        requiredField
                        name="phone_number"
                        change={form.change}
                        id="widget_phone_number"
                        labelText="Phone number"
                        inputClassName="input-text"
                      />
                    </div>
                  </>
                )}
                <CustomFormFields />
                {values.card ? (
                  ""
                ) : (
                  <>
                    <div className="input-group">
                      <label className="input-label">Name on card</label>
                      <Field
                        name="name"
                        className="input-text"
                        component={TextInput}
                        validate={(value) => (value ? undefined : "This is required")}
                      />
                    </div>
                    <div className="input-group">
                      <label className="input-label">Card Information</label>
                      <StripeCard cardError={cardError} nameOnCardFieldName="name" />
                    </div>
                    {paymentForm.attributes.collect_billing_address ? (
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
                  </>
                )}
                {userExists ? (
                  ""
                ) : (
                  <>
                    <div className="input-group">
                      <p className="payment-info-text top">Choose a password to track all your payments</p>
                      <div className="has-icon">
                        <Field
                          hideErrorText
                          type="password"
                          name={inputType}
                          component={TextInput}
                          className="input-text"
                          validate={(value) => {
                            if (!value) return undefined;
                            checkPasswordValue(value);
                            return validatePassword(value);
                          }}
                          onChange={(event) => {
                            const {
                              target: { value }
                            } = event;
                            form.change("password", value);
                            setShowPasswordCheck(!!value);
                          }}
                        />
                        <PasswordShow inputType={inputType} setInputType={setInputType} />
                      </div>
                    </div>
                    {/*ToDo put this back when David provides password confirmation classes*/}
                    {/*{showPasswordCheck && (*/}
                    {/*  <PasswordCheckSection*/}
                    {/*    passwordValueCheck={passwordValueCheck}*/}
                    {/*  />*/}
                    {/*)}*/}
                  </>
                )}
                {paymentForm.attributes.allow_customer_cover_transaction_fee && !values.recurring && (
                  <div className="checkbox-group top">
                    <Field
                      type="checkbox"
                      component={Checkbox}
                      className="checkbox"
                      name="cover_transaction_fee"
                      label="Cover transaction fee"
                      labelclassname="checkbox-label"
                    />
                  </div>
                )}
              </div>
              <button type="submit" disabled={disabled} style={customStyles()} className="button is-link">
                {buttonText(values)}
              </button>
              <footer className="embed-footer">
                <p className="embed-footer-text">
                  Powered by{" "}
                  <a className="embed-footer-link" target="_blank">
                    {appName}
                  </a>
                </p>
                {paymentForm.attributes.check_tos ? (
                  <>
                    <span className="separator">|</span>
                    <a target="_blank" rel="noopener noreferrer" href={paymentForm.attributes.tos_link}>
                      Terms
                    </a>
                  </>
                ) : (
                  ""
                )}
              </footer>
            </>
          )}
        </FormSpy>
      )}
    </div>
  );
};

WidgetForm.defaultProps = {
  user: undefined,
  showRelayConfirmationPage: false
};

WidgetForm.propTypes = {
  logout: PropTypes.func.isRequired,
  user: PropTypes.instanceOf(Object),
  disabled: PropTypes.bool.isRequired,
  getCards: PropTypes.func.isRequired,
  userExists: PropTypes.bool.isRequired,
  cardError: PropTypes.string.isRequired,
  showRelayConfirmationPage: PropTypes.bool,
  asyncValidating: PropTypes.bool.isRequired,
  checkUserExists: PropTypes.func.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  setAsyncValidating: PropTypes.func.isRequired,
  cards: PropTypes.instanceOf(Object).isRequired,
  items: PropTypes.instanceOf(Object).isRequired,
  paymentForm: PropTypes.instanceOf(Object).isRequired,
  itemAmounts: PropTypes.instanceOf(Object).isRequired
};

export default WidgetForm;
