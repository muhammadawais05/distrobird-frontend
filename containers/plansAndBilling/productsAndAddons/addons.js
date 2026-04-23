import PropTypes from "prop-types";

import Addon from "./addon";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const Addons = ({ auth, addons }) => {
  const renderSkeleton = () => {
    return (
      <>
        {[1, 2].map((key) => (
          <div key={key} className="billing-flex-item wider is-purchased">
            <div className="billing-product-card-header">
              <h6>
                <b>
                  <LineSkeleton height={14} width={150} />
                </b>
              </h6>
            </div>
            <p className="billing-product-item addons-pricing">
              <b>
                <LineSkeleton height={14} width={70} />
              </b>
            </p>
            <p className="billing-product-item">
              <LineSkeleton height={14} width={300} />
              <LineSkeleton height={14} width={100} />
            </p>

            <LineSkeleton height={40} width={300} />
          </div>
        ))}
      </>
    );
  };

  const renderAddons = () => {
    return (
      <>
        {addons.map((addon) => {
          return <Addon auth={auth} addon={addon} key={addon.stbppId} />;
        })}
      </>
    );
  };

  return (
    <div className="billing-flex-container">
      <SuspenseComponent
        hasData
        auth={auth}
        component={renderAddons}
        skeleton={renderSkeleton}
        data={addons.length ? addons : undefined}
      />
    </div>
  );
};

Addons.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  addons: PropTypes.instanceOf(Array).isRequired
};

export default Addons;
