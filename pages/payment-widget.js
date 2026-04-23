import PropTypes from "prop-types";

// import { appName } from "../lib/object";
// import PaymentWidgetLayout from "../components/layout/payment";
// import PaymentWidget from "../containers/paymentForms/paymentForm/show";

// import relayModalsStyles from "../components/css/relay-modals";
// import paymentWidgetStyles from "../components/css/payment-widget";

const Component = ({ online }) => (
  <>
    {/* <PaymentWidgetLayout online={online} title={`${appName} | Payment Widget`}>
      <PaymentWidget online={online} />
    </PaymentWidgetLayout>
    <style jsx>{paymentWidgetStyles}</style>
    <style jsx>{relayModalsStyles}</style> */}
  </>
);

Component.propTypes = {
  online: PropTypes.bool.isRequired
};

export default Component;
