import PropTypes from "prop-types";

import Image from "../../../components/image";
import { capitalize } from "../../../lib/object";
import SuspenseComponent from "../../../components/suspense";
import { statusColors } from "../../../lib/resourceUtil/billing";
import LineSkeleton from "../../../components/skeletons/common/line";

const Status = ({ auth, activateSubscription, platformSubscriptionData, toggleShowCancellationModal }) => {
  const subscription = Object.values(platformSubscriptionData?.platform_subscription || {})[0];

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

  const renderSubscriptionStatus = () => (
    <div>
      <h6 className="sm-title">Subscription status</h6>
      <p className="sm-text-content">
        {subscription ? (
          <>
            <Image
              alt=""
              className="check-img"
              src={`/images/${statusColors[subscription.attributes.status]}-circle-check.svg`}
            />
            &nbsp;
            {capitalize(subscription.attributes.status.split("_").join(" "))}
          </>
        ) : (
          "Not subscribed"
        )}
      </p>
      <div className="sm-links">
        {subscription ? (
          <a
            className={`${subscription.attributes.data.cancel_at_period_end ? "" : "has-text-danger"}`}
            onClick={
              subscription.attributes.data.cancel_at_period_end ? activateSubscription : toggleShowCancellationModal
            }
          >
            {subscription.attributes.data.cancel_at_period_end ? "Stop cancellation" : "Cancel subscription"}
          </a>
        ) : null}
      </div>
    </div>
  );

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      skeleton={renderSkeleton}
      data={platformSubscriptionData}
      component={renderSubscriptionStatus}
    />
  );
};

Status.defaultProps = {
  platformSubscriptionData: undefined
};

Status.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  activateSubscription: PropTypes.func.isRequired,
  platformSubscriptionData: PropTypes.instanceOf(Object),
  toggleShowCancellationModal: PropTypes.func.isRequired
};

export default Status;
