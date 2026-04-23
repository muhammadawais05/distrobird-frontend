import PropTypes from "prop-types";

// import { appName } from "../../lib/object";
// import Invoice from "../../containers/invoices/invoice/show";
// import PaymentWidgetLayout from "../../components/layout/payment";

// import invoiceStyles from "../../components/css/invoice";

const Component = ({ online }) => (
  <>
    {/* <PaymentWidgetLayout online={online} title={`${appName} | Invoice`}>
      <Invoice online={online} />
    </PaymentWidgetLayout>
    <style jsx>{invoiceStyles}</style> */}
  </>
);

Component.propTypes = {
  online: PropTypes.bool.isRequired
};

export default Component;
