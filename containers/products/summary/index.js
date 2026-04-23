import PropTypes from "prop-types";

import LicensesSummary from "./licensesSummary";
import SubscriptionSummary from "./subscriptionSummary";

const Summary = ({
  auth,
  stbppsData,
  removeCoupon,
  toggleShowCouponModal,
  platformSubscriptionData,
  toggleShowBuyLicensesModal,
  toggleShowPaymentMethodModal,
  toggleShowAssignLicenseModal,
  toggleShowBillingFrequencyModal
}) => {
  return (
    <div className="billing-flex-container-ext">
      <LicensesSummary
        auth={auth}
        toggleShowCouponModal={toggleShowCouponModal}
        platformSubscriptionData={platformSubscriptionData}
        toggleShowBuyLicensesModal={toggleShowBuyLicensesModal}
        toggleShowAssignLicenseModal={toggleShowAssignLicenseModal}
      />
      <SubscriptionSummary
        auth={auth}
        stbppsData={stbppsData}
        removeCoupon={removeCoupon}
        platformSubscriptionData={platformSubscriptionData}
        toggleShowBuyLicensesModal={toggleShowBuyLicensesModal}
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
  toggleShowCouponModal: PropTypes.func.isRequired,
  toggleShowBuyLicensesModal: PropTypes.func.isRequired,
  platformSubscriptionData: PropTypes.instanceOf(Object),
  toggleShowPaymentMethodModal: PropTypes.func.isRequired,
  toggleShowAssignLicenseModal: PropTypes.func.isRequired,
  toggleShowBillingFrequencyModal: PropTypes.func.isRequired
};

export default Summary;
