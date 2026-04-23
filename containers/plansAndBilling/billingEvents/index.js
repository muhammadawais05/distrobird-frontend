import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useCallback } from "react";

import getPath from "../../../config/url";
import EmptyState from "../../../components/empty";
import { tableRowHeight } from "../../../lib/object";
import { numberWithCommas } from "../../../lib/number";
import { formatTableDateTime } from "../../../lib/dateUtil";
import useWithSwrPages from "../../../components/swr/withSwrPages";
import { billingEventsMapping } from "../../../lib/resourceUtil/billing";
import GroupedTable from "../../../components/infiniteLoader/groupedTable";
import getBillingEvents from "../../../actions/billingEvents/getBillingEvents";
import RegularTableSkeleton from "../../../components/skeletons/table/regularTable";

const BillingEvents = ({ auth, online, canView, getBillingEvents }) => {
  const infiniteLoaderRef = useRef();

  const fetchOn = () => canView;

  const billingEventsUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("billingEventsPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const { data, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    fetchOn,
    resource: "billing_event",
    fetcher: getBillingEvents,
    baseUrl: billingEventsUrl
  });

  const billingEventIds = useMemo(() => Object.keys(data?.billing_event || {}).reverse(), [data?.billing_event]);

  const groupCounts = useMemo(() => {
    return billingEventIds.length ? [billingEventIds.length] : [];
  }, [billingEventIds.length]);

  const renderSkeleton = useCallback((rows = 5) => <RegularTableSkeleton rows={rows} columns={5} />, []);

  const renderEmptyState = useCallback(() => <EmptyState type="billing-events" />, []);

  const renderBillingEventsHeader = useCallback(
    () => (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">S/N</div>
          <div className="table-cell">Date</div>
          <div className="table-cell">Amount</div>
          <div className="table-cell">Purpose</div>
        </div>
      </div>
    ),
    []
  );

  const renderBillingEventRow = useCallback(
    (index) => {
      const {
        attributes: { amount, created_at: createdAt, event_type: eventType }
      } = data.current.billing_event[billingEventIds.current[index]];

      return (
        <div className="table-row">
          <div className="table-cell has-btn is-long">{index + 1}</div>
          <div className="table-cell">{formatTableDateTime(createdAt, "h:mm A DD/MM/YYYY")}</div>
          <div className="table-cell">{numberWithCommas(amount / 100000.0)}</div>
          <div className="table-cell">
            <span className="table-label">{billingEventsMapping[eventType]}</span>
          </div>
        </div>
      );
    },
    [billingEventIds, data]
  );

  return (
    <div className="billing-content-wrapper">
      <div>
        <div className="table-options-wrapper">
          <div className="table-options-group level has-text">
            <div className="level-left filters-section delete-contacts has-text">
              <div className="level-item">
                <p className="filter-text">View your organization's billing events</p>
              </div>
            </div>
          </div>
        </div>
        <div className="table-wrapper no-gutters">
          <div style={{ height: "50vh" }} className="table auto-h fixed-width is-fullwidth is-hoverable">
            <div className="table-body">
              <GroupedTable
                loadMore={loadMore}
                loading={isLoadingMore}
                skeleton={renderSkeleton}
                groupCounts={groupCounts}
                contentIds={billingEventIds}
                loaderRef={infiniteLoaderRef}
                isReachingEnd={isReachingEnd}
                fixedItemHeight={tableRowHeight}
                noContentRenderer={renderEmptyState}
                groupContent={renderBillingEventsHeader}
                renderContentRow={renderBillingEventRow}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

BillingEvents.propTypes = {
  online: PropTypes.bool.isRequired,
  canView: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getBillingEvents: PropTypes.func.isRequired
};

export default connect(null, { getBillingEvents })(BillingEvents);
