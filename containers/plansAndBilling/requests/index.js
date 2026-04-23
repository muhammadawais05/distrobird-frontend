import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useCallback } from "react";

import getPath from "../../../config/url";
import EmptyState from "../../../components/empty";
import { formatTableDateTime } from "../../../lib/dateUtil";
import Dropdown from "../../../components/dropdowns/dropdown";
import { tableRowHeight, titleize } from "../../../lib/object";
import getRequests from "../../../actions/requests/getRequests";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import approveRequest from "../../../actions/requests/approveRequest";
import declineRequest from "../../../actions/requests/declineRequest";
import useWithSwrPages from "../../../components/swr/withSwrPages";
import GroupedTable from "../../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../../components/skeletons/table/regularTable";

const Requests = ({ auth, online, canView, getRequests, updatePrompt, approveRequest, declineRequest }) => {
  const infiniteLoaderRef = useRef();

  const fetchOn = () => canView;

  const requestsUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("requestsPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const { data, onDelete, isLoadingMore, loadMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    fetchOn,
    resource: "request",
    fetcher: getRequests,
    baseUrl: requestsUrl
  });

  const renderSkeleton = useCallback((rows = 5) => <RegularTableSkeleton rows={rows} columns={5} />, []);

  const requestIds = useMemo(() => Object.keys(data?.request || {}).reverse(), [data?.request]);

  const groupCounts = useMemo(() => {
    return requestIds.length ? [requestIds.length] : [];
  }, [requestIds.length]);

  const renderEmptyState = () => <EmptyState type="requests" />;

  const renderRequestsHeader = () => (
    <div className="table-header">
      <div className="table-row">
        <div className="table-cell">S/N</div>
        <div className="table-cell">Product requested</div>
        <div className="table-cell">Tier</div>
        <div className="table-cell">Requester</div>
        <div className="table-cell">Date requested</div>
      </div>
    </div>
  );

  const approve = (id) => {
    return approveRequest(id)
      .then((res) => {
        onDelete(Object.keys(res.request));
        updatePrompt({ open: false });
      })
      .catch();
  };

  const decline = (id) => {
    return declineRequest(id)
      .then(() => {
        onDelete(id);
        updatePrompt({ open: false });
      })
      .catch();
  };

  const onClickApprove = (id) =>
    updatePrompt({
      open: true,
      confirmText: "Approve",
      callback: () => approve(id),
      headerText: "Approve license request",
      message: "Assign license to requester?",
      disableWith: online ? undefined : "Approve"
    });

  const onClickDecline = (id) =>
    updatePrompt({
      open: true,
      confirmText: "Decline",
      callback: () => decline(id),
      headerText: "Decline license request",
      message: "Decline requested license?",
      disableWith: online ? undefined : "Decline"
    });

  const renderRequestRow = (index) => {
    const {
      attributes: {
        id,
        member_id: memberId,
        created_at: createdAt,
        subscription_tier_billable_platform_product_id: stbppId
      }
    } = data.request[requestIds.current[index]];
    const {
      attributes: { name }
    } = data.member[memberId];
    const {
      attributes: { billable_id: billableId, subscription_tier_id: subscriptionTierId }
    } = data.subscription_tier_billable_platform_product[stbppId];
    const {
      attributes: { name: tierName }
    } = data.subscription_tier[subscriptionTierId];
    const {
      attributes: { name: productName }
    } = data.platform_feature_group[billableId];

    return (
      <div className="table-row">
        <div className="table-cell has-btn is-long">{index + 1}</div>
        <div className="table-cell has-btn is-long">
          <span>{titleize(productName)}</span>
          <div className="dropdown">
            <Dropdown
              Child={({ closeDropdown }) => (
                <div className="dropdown-content">
                  <a className="dropdown-item" onClick={() => onClickApprove(id)}>
                    Approve request
                  </a>
                  <a onClick={() => onClickDecline(id)} className="dropdown-item has-text-danger">
                    Decline request
                  </a>
                </div>
              )}
              contentWrapperClassName="dropdown-menu is-opened"
              Trigger={({ onClick }) => (
                <a onClick={onClick} className="table-button">
                  <svg width="4" fill="none" height="18" viewBox="0 0 4 18" xmlns="http://www.w3.org/2000/svg">
                    <path
                      stroke="#999999"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M1 9C1 9.55228 1.44772 10 2 10C2.55228 10 3 9.55228 3 9C3 8.44772 2.55228 8 2 8C1.44772 8 1 8.44772 1 9Z"
                    />
                    <path
                      stroke="#999999"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M1 16C1 16.5523 1.44772 17 2 17C2.55228 17 3 16.5523 3 16C3 15.4477 2.55228 15 2 15C1.44772 15 1 15.4477 1 16Z"
                    />
                    <path
                      stroke="#999999"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M1 2C1 2.55228 1.44772 3 2 3C2.55228 3 3 2.55228 3 2C3 1.44772 2.55228 1 2 1C1.44772 1 1 1.44772 1 2Z"
                    />
                  </svg>
                </a>
              )}
            />
          </div>
        </div>
        <div className="table-cell">{titleize(tierName)}</div>
        <div className="table-cell">{name}</div>
        <div className="table-cell">{formatTableDateTime(createdAt, "h:mm A DD/MM/YYYY")}</div>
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
                  Request are made from members of your organisation for license assignments
                </p>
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
                contentIds={requestIds}
                groupCounts={groupCounts}
                skeleton={renderSkeleton}
                loaderRef={infiniteLoaderRef}
                isReachingEnd={isReachingEnd}
                fixedItemHeight={tableRowHeight}
                groupContent={renderRequestsHeader}
                renderContentRow={renderRequestRow}
                noContentRenderer={renderEmptyState}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Requests.propTypes = {
  online: PropTypes.bool.isRequired,
  canView: PropTypes.bool.isRequired,
  getRequests: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  getRequests,
  updatePrompt,
  approveRequest,
  declineRequest
})(Requests);
