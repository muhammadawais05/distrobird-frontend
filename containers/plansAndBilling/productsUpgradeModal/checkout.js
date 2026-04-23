import PropTypes from "prop-types";

import ProductsSummary from "./summary";
import Card from "../../../components/payment/card";

const Checkout = ({ auth, form, online, stripe, values, cardError, productMatrix }) => {
  return (
    <div className="relay-modal-body form-body no-scroll">
      <ProductsSummary withTaxes values={values} productMatrix={productMatrix} />
      <Card form={form} auth={auth} stripe={stripe} online={online} values={values} cardError={cardError} />
    </div>
  );
};

Checkout.defaultProps = {
  stripe: undefined
};

Checkout.propTypes = {
  online: PropTypes.bool.isRequired,
  stripe: PropTypes.instanceOf(Object),
  cardError: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  productMatrix: PropTypes.instanceOf(Object).isRequired
};

export default Checkout;
