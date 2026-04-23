import PropTypes from "prop-types";
import { FormSpy } from "react-final-form";

import ChooseItem from "./chooseItem";
import ChosenItem from "./chosenItem";

const WidgetDetails = ({
  form,
  items,
  paymentForm,
  itemAmounts,
  setShowRelayConfirmationPage
}) => (
  <FormSpy subscription={{ values: true }}>
    {({ values }) => (
      <section className="payment-details column is-6">
        {values.item_id ? (
          <ChosenItem
            form={form}
            items={items}
            values={values}
            paymentForm={paymentForm}
            itemAmounts={itemAmounts}
            showBackButton={Object.values(items).length > 1}
          />
        ) : (
          <ChooseItem
            form={form}
            items={items}
            paymentForm={paymentForm}
            itemAmounts={itemAmounts}
            setShowRelayConfirmationPage={setShowRelayConfirmationPage}
          />
        )}
      </section>
    )}
  </FormSpy>
);

WidgetDetails.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired,
  items: PropTypes.instanceOf(Object).isRequired,
  paymentForm: PropTypes.instanceOf(Object).isRequired,
  itemAmounts: PropTypes.instanceOf(Object).isRequired,
  setShowRelayConfirmationPage: PropTypes.func.isRequired
};

export default WidgetDetails;
