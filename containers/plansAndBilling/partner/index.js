import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo } from "react";

import getPath from "../../../config/url";
import Image from "../../../components/image";
import { numberWithCommas } from "../../../lib/number";
import { useWithSWR } from "../../../components/swr/withSWR";
import SuspenseComponent from "../../../components/suspense";
import useAppName from "../../../components/hooks/useAppName";
import { capitalize, cardImageLabel } from "../../../lib/object";
import LineSkeleton from "../../../components/skeletons/common/line";
import { cardHasExpired, cardImages } from "../../../lib/resourceUtil/cards";
import { formatTableDate, formatTableDateTime } from "../../../lib/dateUtil";
import getPlatformSubscriptions from "../../../actions/platformSubscriptions/getPlatformSubscriptions";

const Partner = ({ auth, online, canView, getPlatformSubscriptions }) => {
  const appName = useAppName();

  const platformSubscriptionsBaseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("platformSubscriptionsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id]);

  const platformSubscriptionParams = useMemo(
    () => ({
      filter_by: "white_label"
    }),
    []
  );

  const fetchOn = () => canView;

  const { data } = useWithSWR({
    auth,
    online,
    fetchOn,
    fetcher: getPlatformSubscriptions,
    params: platformSubscriptionParams,
    baseUrl: platformSubscriptionsBaseUrl
  });

  const platformSubscription = Object.values(data?.platform_subscription || {})[0];
  const card = Object.values(data?.card || {})[0];
  const platformPlan = Object.values(data?.platform_plan || {})[0];

  const renderSubscriptionSkeleton = () => (
    <div className="billing-flex-item fl-start wider">
      <div className="billing-product-card-header">
        <h6>
          <b>
            <LineSkeleton width={200} height={20} />
          </b>
        </h6>
      </div>
      <p className="billing-flex-text">
        <LineSkeleton width={120} height={20} />
        <br />
        <LineSkeleton width={150} height={20} />
        <br />
        <LineSkeleton width={300} height={20} />
      </p>
    </div>
  );

  const renderSubscription = () => {
    if (!platformSubscription) return null;

    return (
      <div className="billing-flex-item fl-start wider">
        <div className="billing-product-card-header">
          <h6>
            <b>Since {formatTableDateTime(platformSubscription.attributes.created_at, "MMMM YYYY")}</b>
          </h6>
        </div>
        <p className="billing-flex-text">
          <b>{numberWithCommas(platformPlan.attributes.amount / 100.0)}</b>{" "}
          {`billed ${
            platformPlan.attributes.interval_count === 1
              ? `${platformPlan.attributes.interval}ly`
              : `every ${platformPlan.attributes.interval_count} ${platformPlan.attributes.interval}s`
          }`}
          <br />
          Markup percentage: 8%
          <br />
          {"Billing cycle: "}
          <>{formatTableDate(platformSubscription.attributes.data.current_period_start)}</>
          {" - "}
          <>{formatTableDate(platformSubscription.attributes.data.current_period_end)}</>
        </p>
      </div>
    );
  };

  const renderCardSkeleton = () => (
    <div className="billing-flex-item fl-start wider">
      <div className="billing-product-card-header">
        <h6>
          <b>
            <LineSkeleton width={200} height={20} />
          </b>
        </h6>
      </div>
      <div className="billing-main-info">
        <LineSkeleton width={30} height={27} />
        &nbsp; &nbsp;
        <span>
          <LineSkeleton width={200} height={20} />
          <br />
          <LineSkeleton width={250} height={20} />
        </span>
      </div>
    </div>
  );

  const renderCard = () => {
    if (!card) return null;

    const { attributes } = card;
    const expired = cardHasExpired(attributes.exp_month, attributes.exp_year);

    return (
      <div className="billing-flex-item fl-start wider">
        <div className="billing-product-card-header">
          <h6>
            <b>Payment method (card)</b>
          </h6>
        </div>
        <div className="billing-main-info">
          <Image alt="" src={`/images/${cardImages[cardImageLabel(attributes.brand)]}.svg`} />
          <span>
            {capitalize(cardImageLabel(attributes.brand))}:&nbsp;
            <b>{`****${attributes.last_four}`}</b>
            <br />
            <span className="muted">{`${expired ? "Expired" : "Expires"} ${attributes.exp_month}/${
              attributes.exp_year
            }${attributes.is_default ? " . Default" : ""}`}</span>
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="billing-content-wrapper">
      <div>
        <div className="table-options-wrapper">
          <div className="table-options-group level has-text">
            <div className="level-left filters-section delete-contacts has-text">
              <div className="level-item">
                <p className="filter-text">
                  {`View all information related to your white-label partnership with ${appName}`}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="billing-flex-container">
          <SuspenseComponent
            hasData
            auth={auth}
            data={data}
            component={renderSubscription}
            skeleton={renderSubscriptionSkeleton}
          />
          <SuspenseComponent hasData auth={auth} data={data} component={renderCard} skeleton={renderCardSkeleton} />
        </div>
      </div>
    </div>
  );
};

Partner.propTypes = {
  online: PropTypes.bool.isRequired,
  canView: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getPlatformSubscriptions: PropTypes.func.isRequired
};

export default connect(null, {
  getPlatformSubscriptions
})(Partner);
