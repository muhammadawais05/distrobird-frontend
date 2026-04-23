import PropTypes from "prop-types";

import Card from "./card";
import Coupon from "./coupon";
import Status from "./status";
import Purchase from "./purchase";
import BillingFrequency from "./billingFrequency";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const SubscriptionSummary = ({
  auth,
  stbppsData,
  removeCoupon,
  activateSubscription,
  toggleShowCouponModal,
  platformSubscriptionData,
  toggleShowCancellationModal,
  toggleShowPaymentMethodModal,
  toggleShowBillingFrequencyModal
}) => {
  return (
    <div className="billing-item-right">
      <h2 className="billing-title">
        <SuspenseComponent
          hasData
          auth={auth}
          data={platformSubscriptionData}
          component={() => "Subscription & payment settings"}
          skeleton={() => <LineSkeleton width={300} height={20} />}
        />
      </h2>

      <div className="billing-item-sm-items">
        <Card
          auth={auth}
          platformSubscriptionData={platformSubscriptionData}
          toggleShowPaymentMethodModal={toggleShowPaymentMethodModal}
        />
        <BillingFrequency
          auth={auth}
          stbppsData={stbppsData}
          platformSubscriptionData={platformSubscriptionData}
          toggleShowBillingFrequencyModal={toggleShowBillingFrequencyModal}
        />
        <Status
          auth={auth}
          activateSubscription={activateSubscription}
          platformSubscriptionData={platformSubscriptionData}
          toggleShowCancellationModal={toggleShowCancellationModal}
        />
        <Coupon
          auth={auth}
          removeCoupon={removeCoupon}
          toggleShowCouponModal={toggleShowCouponModal}
          platformSubscriptionData={platformSubscriptionData}
        />
      </div>
      <Purchase auth={auth} stbppsData={stbppsData} platformSubscriptionData={platformSubscriptionData} />
    </div>
  );
};

SubscriptionSummary.defaultProps = {
  stbppsData: undefined,
  platformSubscriptionData: undefined,
  toggleShowBillingFrequencyModal: undefined
};

SubscriptionSummary.propTypes = {
  removeCoupon: PropTypes.func.isRequired,
  stbppsData: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  toggleShowBillingFrequencyModal: PropTypes.func,
  activateSubscription: PropTypes.func.isRequired,
  toggleShowCouponModal: PropTypes.func.isRequired,
  toggleShowCancellationModal: PropTypes.func.isRequired,
  platformSubscriptionData: PropTypes.instanceOf(Object),
  toggleShowPaymentMethodModal: PropTypes.func.isRequired
};

export default SubscriptionSummary;
