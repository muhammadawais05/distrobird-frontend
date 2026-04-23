import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useRef, useState, useEffect, useMemo } from "react";
import { useStripe, useElements } from "@stripe/react-stripe-js";

import getPath from "../../config/url";
import { parse422Errors } from "../../lib/object";
import FormLabel from "../../components/formLabel";
import getCards from "../../actions/cards/getCards";
import { numberWithCommas } from "../../lib/number";
import { FORM_WITH_VALUES } from "../../config/form";
import Checkbox from "../../components/inputs/checkbox";
import SuspenseComponent from "../../components/suspense";
import { createToken } from "../../lib/resourceUtil/cards";
import StripeCard from "../../components/payment/stripeCard";
import SelectField from "../../components/fields/selectField";
import { creditOptions } from "../../lib/resourceUtil/billing";
import useOrgBalance from "../../components/hooks/useOrgBalance";
import LineSkeleton from "../../components/skeletons/common/line";
import getAccountReloads from "../../actions/accountReloads/getAccountReloads";
import BillingAddressFields from "../../components/payment/billingAddressFields";
import addCreditToOrganization from "../../actions/organizations/addCreditToOrganization";

const AddCreditModal = ({
  auth,
  online,
  getCards,
  getAccountReloads,
  closeAddCreditModal,
  addCreditToOrganization
}) => {
  const [cards, setCards] = useState();
  const [error, setError] = useState(false);
  const [cardError, setCardError] = useState();
  const [accountReload, setAccountReload] = useState();

  const stripe = useStripe();
  const elements = useElements();

  const finalForm = useRef();

  const { orgBalance } = useOrgBalance();

  useEffect(() => {
    if (cards || !auth.organization?.id) return;

    const baseUrl = getPath("getCardsPath", {
      organization_id: auth.organization.id
    }).as;

    getCards(baseUrl).then((res) => setCards(Object.values(res.card || {})));
  });

  useEffect(() => {
    if (accountReload !== undefined || !auth.organization?.id) return;

    const baseUrl = getPath("getAccountReloadsPath", {
      organization_id: auth.organization.id
    }).as;

    getAccountReloads(baseUrl).then((res) => setAccountReload(Object.values(res.account_reload || {})[0] || null));
  });

  const defaultCard = useMemo(() => {
    return (cards || []).find(({ attributes }) => attributes.is_default);
  }, [cards]);

  const cardOptions = useMemo(() => {
    if (cards) {
      return cards.map((card) => {
        const obj = {
          value: card.id,
          label: `xxxx xxxx xxxx ${card.attributes.last_four}`
        };

        if (card.attributes.is_default) finalForm.current.change("card", obj);
        return obj;
      });
    }
    return undefined;
  }, [cards]);

  const amountOptions = useRef(Object.values(creditOptions));

  const autoRechargeLimitOptions = useRef(Object.values(creditOptions));

  useEffect(() => {
    if (accountReload !== undefined) {
      if (accountReload?.attributes?.auto_recharge) {
        if (!cards) return undefined;

        const card = cards.find(({ attributes: { id } }) => {
          return id === accountReload.attributes.card_id;
        });

        finalForm.current.change(
          "card",
          card
            ? {
                value: card.id,
                label: `xxxx xxxx xxxx ${card.attributes.last_four}`
              }
            : cardOptions[0]
        );

        finalForm.current.change("amount", creditOptions[accountReload.attributes.recharge_by]);

        finalForm.current.change("auto_recharge", accountReload.attributes.auto_recharge);

        finalForm.current.change(
          "recharge_from",
          creditOptions[accountReload.attributes.recharge_from] || amountOptions.current[0]
        );
      } else {
        finalForm.current.change("amount", amountOptions.current[0]);
      }
    }
    return undefined;
  }, [accountReload, cardOptions, cards]);

  const submit = async (values) => {
    if (!online) return undefined;

    const params = {
      amount: values.amount.value,
      auto_recharge: values.auto_recharge
    };
    if (params.auto_recharge) {
      params.recharge_from = values.recharge_from.value;
    }
    if (values.card) {
      params.card_id = values.card.value;
    } else {
      const stripeData = await createToken(values, elements, stripe, (err) => setCardError(err));
      if (!stripeData) return undefined; // ToDo check that button is re-enabled

      params.stripe_data = stripeData;
    }

    return addCreditToOrganization(params)
      .then(closeAddCreditModal)
      .catch((err) => {
        return parse422Errors(err, setError);
      });
  };

  const loading = !cards || accountReload === undefined;

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_WITH_VALUES}
      render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
        finalForm.current = form;
        const { card, auto_recharge, amount, recharge_from } = values;

        return (
          <form onSubmit={handleSubmit}>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">Account balance top-up</div>
              <div className="close-button" onClick={closeAddCreditModal}></div>
            </header>
            {error && <p className="error-toast">{error.detail}</p>}
            <div className="unlink-template-notification">
              <div className="unlink-msg-wrapper">
                <p>
                  Your current account balance is <b>{numberWithCommas(orgBalance)}</b>, add credits below to continue.
                </p>
              </div>
            </div>
            <div className="relay-modal-body form-body no-scroll">
              <div className="input-group">
                <label className="input-label">
                  <div className="label-text">Recharge balance with</div>
                </label>
                <SuspenseComponent
                  hasData
                  auth={auth}
                  data={loading ? undefined : amount}
                  skeleton={() => <LineSkeleton height={32} />}
                  component={() => (
                    <SelectField
                      name="amount"
                      className="select-option"
                      onChange={(option) => {
                        if (option.value === amount.value) return;
                        form.change("amount", option);
                        autoRechargeLimitOptions.current = amountOptions.current.filter((opt) => {
                          if (opt.value <= option.value) return option;
                          return undefined;
                        });
                        if (recharge_from.value < option.value) {
                          form.change(
                            "recharge_from",
                            autoRechargeLimitOptions.current[autoRechargeLimitOptions.current.length - 1]
                          );
                        }
                      }}
                      options={amountOptions.current}
                    />
                  )}
                />
              </div>
              <SuspenseComponent
                hasData
                auth={auth}
                data={loading ? undefined : amount}
                skeleton={() => (
                  <div className="input-group">
                    <LineSkeleton width={100} height={15} />
                    <LineSkeleton height={32} />
                    <LineSkeleton width={200} height={15} />
                  </div>
                )}
                component={() =>
                  card ? (
                    <div className="input-group">
                      <label className="input-label">
                        <div className="label-text">Select card</div>
                      </label>
                      <SelectField name="card" options={cardOptions} className="select-option" />
                      <a className="form-link addition" onClick={() => form.change("card", undefined)}>
                        + Add new card
                      </a>
                    </div>
                  ) : (
                    <>
                      <div className="input-group">
                        <FormLabel label="Card information" />
                        <StripeCard cardError={cardError} />
                        {cardOptions?.length ? (
                          <a
                            className="form-link addition"
                            onClick={() =>
                              form.change("card", {
                                value: defaultCard.id,
                                label: `xxxx xxxx xxxx ${defaultCard.attributes.last_four}`
                              })
                            }
                          >
                            Use existing card
                          </a>
                        ) : (
                          ""
                        )}
                      </div>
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
                    </>
                  )
                }
              />
              <div className="input-group">
                <div className="checkbox-group">
                  <SuspenseComponent
                    hasData
                    auth={auth}
                    data={loading ? undefined : amount}
                    skeleton={() => (
                      <>
                        <LineSkeleton width={25} height={25} />
                        &nbsp;
                        <LineSkeleton width={100} height={15} />
                      </>
                    )}
                    component={() => (
                      <Field
                        component={Checkbox}
                        name="auto_recharge"
                        className="checkbox"
                        label="Enable auto-recharge"
                        labelclassname="checkbox-label"
                      />
                    )}
                  />
                </div>
                {auto_recharge && (
                  <div className="input-sub-group offset is-marginless">
                    <label className="input-label" htmlFor="recharge-balance-select">
                      When balance falls below
                    </label>
                    <SelectField
                      name="recharge_from"
                      className="select-option"
                      options={autoRechargeLimitOptions.current}
                    />
                  </div>
                )}
              </div>
            </div>
            <footer className="relay-modal-footer">
              <button type="button" disabled={submitting} className="button is-outlined" onClick={closeAddCreditModal}>
                Cancel
              </button>
              <button
                type="submit"
                disabled={!stripe || !online || submitting || hasValidationErrors}
                className={`button is-link${submitting ? "is-loading-custom" : ""}`}
              >
                Save
              </button>
            </footer>
          </form>
        );
      }}
    />
  );
};

AddCreditModal.propTypes = {
  online: PropTypes.bool.isRequired,
  getCards: PropTypes.func.isRequired,
  getAccountReloads: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  closeAddCreditModal: PropTypes.func.isRequired,
  addCreditToOrganization: PropTypes.func.isRequired
};

AddCreditModal.propTypes = {
  online: PropTypes.bool.isRequired,
  getCards: PropTypes.func.isRequired,
  getAccountReloads: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  closeAddCreditModal: PropTypes.func.isRequired,
  addCreditToOrganization: PropTypes.func.isRequired
};

export default connect(null, {
  getCards,
  getAccountReloads,
  addCreditToOrganization
})(AddCreditModal);
