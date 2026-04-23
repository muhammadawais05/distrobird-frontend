import PropTypes from "prop-types";

import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const LicensesSummary = ({
  auth,
  stbppsData,
  toggleShowCouponModal,
  platformSubscriptionData,
  toggleShowBuyLicensesModal,
  toggleShowAssignLicenseModal
}) => {
  const subscription = Object.values(platformSubscriptionData?.platform_subscription || {})[0];

  const renderSkeleton = () => (
    <>
      <h2 className="billing-title">
        <LineSkeleton width={150} height={20} />
      </h2>
      <div className="billing-item-card">
        <span className="billing-item-info">
          <LineSkeleton width={120} height={20} />
        </span>
        <div className="c-progress-bar" />
        <div className="progress-label">
          <div className="progress-label-item">
            <div className="progress-sq available">
              <LineSkeleton width={60} height={15} />
            </div>
            <div className="progress-sq available">
              <LineSkeleton width={60} height={15} />
            </div>
          </div>
        </div>
        <div className="buttons">
          <LineSkeleton width={120} height={37} />
          &nbsp;
          <LineSkeleton width={120} height={37} />
        </div>
        <LineSkeleton width={90} height={20} />
      </div>
    </>
  );

  const renderSummary = () => (
    <>
      <h2 className="billing-title">Licenses</h2>
      <div className="billing-item-card">
        <span className="billing-item-info">
          <span>
            {subscription?.attributes?.licenses_count
              ? `${subscription.attributes.assigned_licenses_count}/${subscription.attributes.licenses_count}`
              : "0/0"}
          </span>
          &nbsp; assigned
        </span>
        <div className="c-progress-bar">
          <div
            className="c-progress-bar-meter"
            style={{
              width: subscription?.attributes?.licenses_count
                ? `${
                    (subscription.attributes.assigned_licenses_count / subscription.attributes.licenses_count) * 100.0
                  }%`
                : "100%"
            }}
          />
        </div>
        <div className="progress-label">
          <div className="progress-label-item">
            <div className="progress-sq assigned">Assigned</div>
            <div className="progress-sq available">Available</div>
          </div>
        </div>
        <div className="buttons">
          <button type="button" onClick={toggleShowBuyLicensesModal} className="button is-rounded is-dark is-medium">
            <b>Buy licenses</b>
          </button>
          {subscription ? (
            <>
              &nbsp;
              <button
                type="button"
                onClick={() => toggleShowAssignLicenseModal()}
                className="button is-outlined is-rounded is-medium"
              >
                Assign license
              </button>
            </>
          ) : null}
        </div>

        {subscription ? (
          <a onClick={toggleShowCouponModal} className="has-text-dark btn-link">
            <b>Apply coupon</b>
          </a>
        ) : null}
      </div>
    </>
  );

  return (
    <div className="billing-item-left">
      <SuspenseComponent
        hasData
        auth={auth}
        component={renderSummary}
        skeleton={renderSkeleton}
        data={platformSubscriptionData ? stbppsData : undefined}
      />
    </div>
  );
};

LicensesSummary.defaultProps = {
  stbppsData: undefined,
  platformSubscriptionData: undefined
};

LicensesSummary.propTypes = {
  stbppsData: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  toggleShowCouponModal: PropTypes.func.isRequired,
  toggleShowBuyLicensesModal: PropTypes.func.isRequired,
  platformSubscriptionData: PropTypes.instanceOf(Object),
  toggleShowAssignLicenseModal: PropTypes.func.isRequired
};

export default LicensesSummary;
