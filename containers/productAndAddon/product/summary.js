import PropTypes from "prop-types";

import LicensesSummary from "./licensesSummary";
import SubscriptionSummary from "../subscriptionSummary";

const Summary = ({
  auth,
  stbppsData,
  removeCoupon,
  activateSubscription,
  toggleShowCouponModal,
  platformSubscriptionData,
  toggleShowBuyLicensesModal,
  toggleShowCancellationModal,
  toggleShowPaymentMethodModal,
  toggleShowAssignLicenseModal,
  toggleShowBillingFrequencyModal
}) => {
  return (
    <div className="billing-flex-container-ext">
      <LicensesSummary
        auth={auth}
        stbppsData={stbppsData}
        toggleShowCouponModal={toggleShowCouponModal}
        platformSubscriptionData={platformSubscriptionData}
        toggleShowBuyLicensesModal={toggleShowBuyLicensesModal}
        toggleShowAssignLicenseModal={toggleShowAssignLicenseModal}
      />
      <SubscriptionSummary
        auth={auth}
        stbppsData={stbppsData}
        removeCoupon={removeCoupon}
        activateSubscription={activateSubscription}
        toggleShowCouponModal={toggleShowCouponModal}
        platformSubscriptionData={platformSubscriptionData}
        toggleShowBuyLicensesModal={toggleShowBuyLicensesModal}
        toggleShowCancellationModal={toggleShowCancellationModal}
        toggleShowPaymentMethodModal={toggleShowPaymentMethodModal}
        toggleShowBillingFrequencyModal={toggleShowBillingFrequencyModal}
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
  toggleShowBuyLicensesModal: PropTypes.func.isRequired,
  toggleShowCancellationModal: PropTypes.func.isRequired,
  platformSubscriptionData: PropTypes.instanceOf(Object),
  toggleShowPaymentMethodModal: PropTypes.func.isRequired,
  toggleShowAssignLicenseModal: PropTypes.func.isRequired,
  toggleShowBillingFrequencyModal: PropTypes.func.isRequired
};

export default Summary;
