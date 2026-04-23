import PropTypes from "prop-types";

import FreeProduct from "./freeProduct";
import PricedProduct from "./pricedProduct";
import { productIsFree } from "../../../../lib/resourceUtil/billing";

const Product = ({ auth, frequency, setFrequency, productHash, productAmount }) => {
  if (productIsFree(productHash)) {
    return <FreeProduct auth={auth} productHash={productHash} />;
  }

  return (
    <PricedProduct
      auth={auth}
      frequency={frequency}
      productHash={productHash}
      setFrequency={setFrequency}
      productAmount={productAmount}
    />
  );
};

Product.defaultProps = {
  frequency: undefined
};

Product.propTypes = {
  frequency: PropTypes.string,
  setFrequency: PropTypes.func.isRequired,
  productAmount: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  productHash: PropTypes.instanceOf(Object).isRequired
};

export default Product;
