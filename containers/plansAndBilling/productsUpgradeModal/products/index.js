import PropTypes from "prop-types";

import Product from "./product";
import ProductNames from "./names";
import SuspenseComponent from "../../../../components/suspense";
import LineSkeleton from "../../../../components/skeletons/common/line";

const Products = ({ auth, form, values, productMatrix, currentSubStep }) => {
  const renderSkeleton = () => {
    return (
      <>
        {[0, 1, 2].map((idx) => (
          <div key={`product-upgrade-skeleton-${idx}`} className="subscription-product-block is-opened">
            <div className="product-block-head">
              <label className="product-block-name-desc">
                <h6 className="product-block-name">
                  <LineSkeleton height={25} width={150} />
                </h6>
                <p className="product-block-desc">
                  <LineSkeleton height={20} />
                </p>
              </label>
            </div>
            <hr className="product-block-divider" />
            <div className="product-block-body">
              <div className="product-plan-toggle-summary">
                <a className="product-plan-toggle">
                  <LineSkeleton height={10} width={60} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </>
    );
  };

  const renderProducts = () => {
    const { stbpps } = Object.values(productMatrix.groups)[currentSubStep - 1];

    return (
      <>
        {Object.values(stbpps).map((stbpp) => {
          if (productMatrix.products[stbpp.id].tierName.toLowerCase() === "free") return null;

          return <Product form={form} stbpp={stbpp} key={stbpp.id} values={values} productMatrix={productMatrix} />;
        })}
      </>
    );
  };

  return (
    <>
      <ProductNames auth={auth} productMatrix={productMatrix} currentSubStep={currentSubStep} />
      <div className="relay-modal-body form-body no-scroll">
        <div className="input-group">
          <label className="input-label">
            <div className="label-text">Choose a product</div>
          </label>
          <SuspenseComponent
            hasData
            auth={auth}
            data={values.products}
            skeleton={renderSkeleton}
            component={renderProducts}
          />
        </div>
      </div>
    </>
  );
};

Products.defaultProps = {
  productMatrix: undefined
};

Products.propTypes = {
  currentSubStep: PropTypes.number.isRequired,
  productMatrix: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default Products;
