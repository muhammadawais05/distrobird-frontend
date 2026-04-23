import PropTypes from "prop-types";

import { capitalize } from "../../../lib/object";
import { numberWithCommas } from "../../../lib/number";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const BillingFrequency = ({ auth, stbppsData, platformSubscriptionData, toggleShowBillingFrequencyModal }) => {
  const plan = Object.values(platformSubscriptionData?.platform_plan || {})[0];
  const stbpp = Object.values(stbppsData?.subscription_tier_billable_platform_product || {})[0];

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
            <LineSkeleton width={70} height={15} />
          </b>
        </a>
      </div>
    </div>
  );

  const renderBillingFrequency = () => (
    <div>
      <h6 className="sm-title">Billing frequency</h6>
      <p className="sm-text-content">
        {plan ? (
          <>{`${capitalize(`${plan.attributes.interval}ly`)} US ${numberWithCommas(
            (plan.attributes.amount * plan.attributes.quantity) / 100.0
          )}`}</>
        ) : (
          "No selected plan"
        )}
      </p>
      <div className="sm-links">
        {plan && (stbpp.attributes.restrictions.plans || []).length > 1 ? (
          <a onClick={toggleShowBillingFrequencyModal}>Edit</a>
        ) : null}
      </div>
    </div>
  );

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      skeleton={renderSkeleton}
      component={renderBillingFrequency}
      data={stbppsData ? platformSubscriptionData : undefined}
    />
  );
};

BillingFrequency.defaultProps = {
  stbppsData: undefined,
  platformSubscriptionData: undefined
};

BillingFrequency.propTypes = {
  stbppsData: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  platformSubscriptionData: PropTypes.instanceOf(Object),
  toggleShowBillingFrequencyModal: PropTypes.func.isRequired
};

export default BillingFrequency;
