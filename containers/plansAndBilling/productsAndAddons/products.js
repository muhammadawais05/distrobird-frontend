import PropTypes from "prop-types";

import Product from "./product";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const Products = ({ auth, productMatrix, organizationStat }) => {
  const { groups } = productMatrix || {};
  const products = Object.values(productMatrix?.products || {});

  const renderSkeleton = () => {
    return (
      <>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((key) => (
          <div key={key} className="table-row">
            <div className="table-cell">
              <LineSkeleton width={30} height={14} />
            </div>
            <div className="table-cell">
              <LineSkeleton width={150} height={14} />
            </div>
            <div className="table-cell">
              <LineSkeleton width={150} height={14} />
            </div>
            <div className="table-cell">
              <LineSkeleton width={150} height={14} />
            </div>
            <div className="table-cell">
              <LineSkeleton width={150} height={14} />
            </div>
            <div className="table-cell">
              <LineSkeleton width={70} height={14} />
            </div>
          </div>
        ))}
      </>
    );
  };

  const renderTableRows = () => {
    let position = 0;

    return (
      <>
        {products.map((product) => {
          position += 1;
          return (
            <Product
              auth={auth}
              product={product}
              position={position}
              key={product.stbppId}
              group={groups[product.id]}
              organizationStat={organizationStat}
            />
          );
        })}
      </>
    );
  };

  return (
    <div className="table-wrapper no-gutters">
      <div className="table auto-h is-fullwidth is-hoverable">
        <div className="table-header">
          <div className="table-row">
            <div className="table-cell">S/N</div>
            <div className="table-cell is-long">Product</div>
            <div className="table-cell is-long">Assigned licenses</div>
            <div className="table-cell">Available licenses</div>
            <div className="table-cell">Subscription Status</div>
            <div className="table-cell is-short">Action</div>
          </div>
        </div>
        <div className="table-body">
          <SuspenseComponent
            hasData
            auth={auth}
            skeleton={renderSkeleton}
            component={renderTableRows}
            data={products.length ? products : undefined}
          />
        </div>
      </div>
    </div>
  );
};

Products.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  productMatrix: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Products;
