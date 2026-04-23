import PropTypes from "prop-types";

import PaymentFormTos from "./tos";
import PaymentFormTheme from "./theme";
import PaymentFormConfirmationPage from "./confirmation";

const PaymentFormPreferencesTab = ({ form }) => (
  <>
    <PaymentFormConfirmationPage />
    <PaymentFormTos />
    <PaymentFormTheme form={form} />
  </>
);

PaymentFormPreferencesTab.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired
};

export default PaymentFormPreferencesTab;
