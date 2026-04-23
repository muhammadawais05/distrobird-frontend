import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo } from "react";
import { Field } from "react-final-form";

import StripeCard from "./stripeCard";
import getPath from "../../config/url";
import { useWithSWR } from "../swr/withSWR";
import SuspenseComponent from "../suspense";
import getCards from "../../actions/cards/getCards";
import LineSkeleton from "../skeletons/common/line";
import BillingAddressFields from "./billingAddressFields";
import SelectInput from "../inputs/selectInput/selectInput";
import { capitalize, cardImageLabel } from "../../lib/object";

const Card = ({ auth, form, online, values, getCards, cardError }) => {
  const baseUrl = useMemo(() => {
    return getPath("getCardsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization.id]);

  const { data } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetcher: getCards
  });

  const defaultOptions = useMemo(() => {
    return Object.values(data?.card || {}).map((card) => {
      return {
        value: card.id,
        label: `${capitalize(cardImageLabel(card.attributes.brand))} **********${card.attributes.last_four}`
      };
    });
  }, [data]);

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      data={data}
      skeleton={() => (
        <>
          <div className="input-group">
            <label className="input-label">
              <div className="label-text">
                <LineSkeleton height={15} width={100} />
              </div>
            </label>
            <LineSkeleton height={33} />
          </div>
        </>
      )}
      component={() => (
        <>
          {values.card ? (
            <div className="input-group">
              <label className="input-label">
                <div className="label-text">Select card</div>
              </label>
              <Field
                name="card"
                auth={auth}
                online={online}
                component={SelectInput}
                options={defaultOptions}
                className="select-option"
              />
              <a className="form-link addition" onClick={() => form.change("card", undefined)}>
                + Add new card
              </a>
            </div>
          ) : (
            <>
              <div className="input-group">
                <label className="input-label">
                  <div className="label-text">Add card</div>
                </label>
                <StripeCard cardError={cardError} />
                {defaultOptions.length ? (
                  <a className="form-link addition" onClick={() => form.change("card", defaultOptions[0])}>
                    Use existing card
                  </a>
                ) : null}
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
          )}
        </>
      )}
    />
  );
};

Card.propTypes = {
  online: PropTypes.bool.isRequired,
  getCards: PropTypes.func.isRequired,
  cardError: PropTypes.string.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getCards })(Card);
