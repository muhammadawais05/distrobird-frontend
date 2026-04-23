import PropTypes from "prop-types";

import { numberWithCommas } from "../../../lib/number";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const Coupon = ({
  auth,
  removeCoupon,
  toggleShowCouponModal,
  platformSubscriptionData
}) => {
  const coupon = Object.values(
    platformSubscriptionData?.stripe_coupon || {}
  )[0];

  const platformSubscription = Object.values(
    platformSubscriptionData?.platform_subscription || {}
  )[0];

  const renderSkeleton = () => (
    <div>
      <h6 className="sm-title">
        <LineSkeleton width={150} height={20} />
      </h6>
      <p className="sm-text-content">
        <LineSkeleton width={160} height={20} />
      </p>
      <div className="sm-links">
        <a className="has-text-dark">
          <b>
            <LineSkeleton width={80} height={15} />
          </b>
        </a>
      </div>
    </div>
  );

  const renderCoupon = () => (
    <div>
      <h6 className="sm-title">Coupon</h6>
      <p className="sm-text-content">
        {coupon ? (
          <>
            {`${coupon.attributes.name} (${
              coupon.attributes.details.percent_off
                ? `${coupon.attributes.details.percent_off}%`
                : `${numberWithCommas(
                    coupon.attributes.details.amount_off / 100.0
                  )}`
            } off)`}
          </>
        ) : (
          "No coupon applied"
        )}
      </p>

      <div className="sm-links">
        {coupon ? (
          <a onClick={removeCoupon} className="has-text-danger">
            Remove
          </a>
        ) : (
          <>
            {platformSubscription ? (
              <div className="sm-links">
                <a onClick={toggleShowCouponModal}>Apply coupon</a>
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  );

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      component={renderCoupon}
      skeleton={renderSkeleton}
      data={platformSubscriptionData}
    />
  );
};

Coupon.defaultProps = {
  platformSubscriptionData: undefined
};

Coupon.propTypes = {
  removeCoupon: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  toggleShowCouponModal: PropTypes.func.isRequired,
  platformSubscriptionData: PropTypes.instanceOf(Object)
};

export default Coupon;
