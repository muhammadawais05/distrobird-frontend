import PropTypes from "prop-types";

import SubscriptionSummary from "../subscriptionSummary";

const Summary = ({
  auth,
  stbppsData,
  removeCoupon,
  activateSubscription,
  toggleShowCouponModal,
  platformSubscriptionData,
  toggleShowCancellationModal,
  toggleShowPaymentMethodModal
}) => {
  return (
    <div className="billing-flex-container-ext">
      <SubscriptionSummary
        auth={auth}
        stbppsData={stbppsData}
        removeCoupon={removeCoupon}
        activateSubscription={activateSubscription}
        toggleShowCouponModal={toggleShowCouponModal}
        platformSubscriptionData={platformSubscriptionData}
        toggleShowCancellationModal={toggleShowCancellationModal}
        toggleShowPaymentMethodModal={toggleShowPaymentMethodModal}
      />
    </div>
  );
};

Summary.defaultProps = {
  stbppsData: undefined,
  platformSubscriptionData: undefined
};

Summary.propTypes = {
  removeCoupon: PropTypes.func.isRequired,
  stbppsData: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  activateSubscription: PropTypes.func.isRequired,
  toggleShowCouponModal: PropTypes.func.isRequired,
  toggleShowCancellationModal: PropTypes.func.isRequired,
  platformSubscriptionData: PropTypes.instanceOf(Object),
  toggleShowPaymentMethodModal: PropTypes.func.isRequired
};

export default Summary;
