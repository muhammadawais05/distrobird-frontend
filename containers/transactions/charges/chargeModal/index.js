import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useEffect, useRef, useState } from "react";

import Item from "./item";
import Card from "./card";
import Customer from "./customer";
import ChargeModalFooter from "./chargeModalFooter";
import { FORM_WITH_VALUES } from "../../../../config/form";
import { checkMemberCan } from "../../../common/can/member";
import { dispatchOtherReplay } from "../../../../lib/object";
import showPerson from "../../../../actions/people/showPerson";
import { createToken } from "../../../../lib/resourceUtil/cards";
import { EDIT_PEOPLE } from "../../../../config/ability/constants";
import createTransaction from "../../../../actions/transactions/createTransaction";
import BillingAddressFields from "../../../../components/payment/billingAddressFields";
import { getPersonOption, extractChargeData } from "../../../../lib/resourceUtil/transactions";
import updateOrganizationStat from "../../../../actions/reports/organizationStats/updateOrganizationStat";

const CREATE_ACTIONS = [EDIT_PEOPLE];

const Component = ({
  auth,
  online,
  person,
  stripe,
  showPerson,
  afterCharge,
  closeChargeModal,
  organizationStat,
  createTransaction,
  updateOrganizationStat
}) => {
  const finalForm = useRef();
  const initialValues = useRef({
    pre_authorize: false,
    customer: person ? getPersonOption(person) : undefined
  });

  const [cardError, setCardError] = useState();
  const [fetchedCards, setFetchedCards] = useState(!person);

  useEffect(() => {
    if (fetchedCards || !online) return;

    const params = { id: person.id, type: "for_charge" };
    showPerson(params).then((response) => {
      if (response.card) {
        const cards = Object.values(response.card).map((card) => ({
          ...card.attributes,
          value: card.id,
          label: `xxxx xxxx xxxx ${card.attributes.last_four}`
        }));
        finalForm.current.change("card", cards[0]);
        finalForm.current.change("customer", {
          cards,
          ...getPersonOption(person)
        });
      }
      setFetchedCards(true);
    });
  }, [fetchedCards, online, person, showPerson]);

  const submit = async (values) => {
    if (!online) return;

    const chargeData = extractChargeData(values);
    if (!chargeData.card_id) {
      setCardError(undefined);
      const cardData = await createToken(values, stripe, (error) => setCardError(error));
      if (!cardData) return; // ToDo check that button is re-enabled
      chargeData.stripe_data = cardData;
    }

    dispatchOtherReplay(submit, values);

    return createTransaction(chargeData)
      .then((response) => {
        const { transactions_count, pre_authorized_transactions_count } = organizationStat;

        const { status } = Object.values(response.transaction)[0].attributes;

        const payload = {};
        if (status === "captured") {
          payload.transactions_count = transactions_count + 1;
        } else if (status === "pre_authorized") {
          payload.pre_authorized_transactions_count = pre_authorized_transactions_count + 1;
        }
        updateOrganizationStat(payload);

        if (afterCharge) afterCharge(response);
      })
      .catch((error) => {
        // ToDo show error notification
        console.log(error);
      });
  };

  const canCreateCustomer = checkMemberCan({ auth, actions: CREATE_ACTIONS });

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_WITH_VALUES}
      initialValues={initialValues.current}
      render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
        finalForm.current = form;
        return (
          <form onSubmit={handleSubmit}>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">Charge Customer</div>
              <div className="close-button" onClick={closeChargeModal}></div>
            </header>
            <div className="relay-modal-body form-body no-scroll">
              <Customer form={form} auth={auth} online={online} values={values} canCreate={canCreateCustomer} />
              <Item form={form} auth={auth} online={online} values={values} organizationStat={organizationStat} />
              <Card auth={auth} form={form} values={values} cardError={cardError} fetching={!fetchedCards} />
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
            <ChargeModalFooter
              online={online}
              submitting={submitting}
              closeChargeModal={closeChargeModal}
              hasValidationErrors={hasValidationErrors}
            />
          </form>
        );
      }}
    />
  );
};

Component.defaultProps = {
  person: null,
  stripe: null,
  afterCharge: null
};

Component.propTypes = {
  afterCharge: PropTypes.func,
  online: PropTypes.bool.isRequired,
  person: PropTypes.instanceOf(Object),
  stripe: PropTypes.instanceOf(Object),
  showPerson: PropTypes.func.isRequired,
  closeChargeModal: PropTypes.func.isRequired,
  createTransaction: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

const ChargeModal = connect(null, {
  createTransaction,
  showPerson,
  updateOrganizationStat
})(Component);

ChargeModal.defaultProps = {
  person: null,
  afterCharge: null
};

ChargeModal.propTypes = {
  afterCharge: PropTypes.func,
  online: PropTypes.bool.isRequired,
  person: PropTypes.instanceOf(Object), // eg { id: 1, attributes: { name: "Faith Adekunle", email: "faith.adekunle.a@gmail.com", phone_number: "08111111111" } }
  closeChargeModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default ChargeModal;
