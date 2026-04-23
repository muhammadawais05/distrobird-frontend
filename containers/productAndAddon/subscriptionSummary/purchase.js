import PropTypes from "prop-types";

import { numberWithCommas } from "../../../lib/number";
import { formatTableDate } from "../../../lib/dateUtil";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const Purchase = ({ auth, stbppsData, platformSubscriptionData }) => {
  const subscription = Object.values(platformSubscriptionData?.platform_subscription || {})[0];
  const stbpp = Object.values(stbppsData?.subscription_tier_billable_platform_product || {})[0];
  const plan = Object.values(platformSubscriptionData?.platform_plan || {})[0];

  const licenseAmount = () => {
    const {
      attributes: { amount, restrictions }
    } = stbpp;
    const discount = restrictions.discount?.[plan.attributes.interval];
    let numberOfMonths = plan.attributes.interval === "month" ? 1 : 12;
    if (discount?.months_free) numberOfMonths -= discount.months_free;
    return amount * numberOfMonths;
  };

  const renderSkeleton = () => (
    <>
      <hr className="billing-divider" />
      <div className="billing-item-sm-items">
        <div className="billing-item-sm-item-card">
          <h6 className="sm-title">
            <LineSkeleton width={150} height={20} />
          </h6>
          <p className="sm-text-content">
            <LineSkeleton width={100} height={15} />
          </p>
        </div>
        <div className="billing-item-sm-item-card">
          <h6 className="sm-title">
            <LineSkeleton width={150} height={20} />
          </h6>
          <p className="sm-text-content">
            <LineSkeleton width={110} height={15} />
          </p>
        </div>
        <div className="billing-item-sm-item-card">
          <h6 className="sm-title">
            <LineSkeleton width={150} height={20} />
          </h6>
          <p className="sm-text-content">
            <LineSkeleton width={160} height={15} />
          </p>
        </div>
      </div>
    </>
  );

  const renderPurchase = () =>
    subscription ? (
      <>
        <hr className="billing-divider" />
        <div className="billing-item-sm-items">
          <div className="billing-item-sm-item-card">
            <h6 className="sm-title">Initial purchase</h6>
            <p className="sm-text-content">{formatTableDate(subscription.attributes.created_at)}</p>
          </div>
          <div className="billing-item-sm-item-card">
            <h6 className="sm-title">Unit price</h6>
            <p className="sm-text-content">{`US ${numberWithCommas(licenseAmount() / 100.0)}`}</p>
          </div>
          <div className="billing-item-sm-item-card">
            <h6 className="sm-title">Recurring bill</h6>
            <p
              className={`sm-text-content${
                subscription.attributes.data.cancel_at_period_end ? " has-text-danger" : ""
              }`}
            >{`${subscription.attributes.data.cancel_at_period_end ? "Cancels" : "Renews"} on ${formatTableDate(
              subscription.attributes.data.current_period_end
            )}`}</p>
          </div>
        </div>
      </>
    ) : null;

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      skeleton={renderSkeleton}
      component={renderPurchase}
      data={stbppsData ? platformSubscriptionData : undefined}
    />
  );
};

Purchase.defaultProps = {
  stbppsData: undefined,
  platformSubscriptionData: undefined
};

Purchase.propTypes = {
  stbppsData: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  platformSubscriptionData: PropTypes.instanceOf(Object)
};

export default Purchase;
