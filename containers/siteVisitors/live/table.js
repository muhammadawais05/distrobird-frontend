import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useEffect, useCallback, useMemo } from "react";

import TableRow from "../tableRow";
import EmptyState from "../../../components/empty";
import { tableRowHeight } from "../../../lib/object";
import Checkbox from "../../../components/inputs/checkbox";
import useWithSwrPages from "../../../components/swr/withSwrPages";
import GroupedTable from "../../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../../components/skeletons/table/regularTable";
import { useSiteVisitStateContext } from "../../../components/contexts/siteVisitor";
import getOnlineSiteVisitors from "../../../actions/siteVisitors/getOnlineSiteVisitors";

const SiteVisitorLiveTable = ({
  auth,
  online,
  canView,
  baseUrl,
  onReset,
  selectAll,
  pageParams,
  FIELDLABELS,
  FIELDVALUES,
  checkedItems,
  setIndexData,
  setCallbacks,
  retrieveRowInfo,
  handleSelectAll,
  handleCheckBoxChange,
  getOnlineSiteVisitors,
  displaySiteVisitorInfo
}) => {
  const { refreshCounter } = useSiteVisitStateContext();

  const fetchOn = useCallback(() => {
    if (canView) return true;

    throw new Error("cannot view site visitors");
  }, [canView]);

  const { data, loadMore, isRefreshing, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    fetchOn,
    setCallbacks,
    params: { pageParams },
    resource: "site_visitor",
    fetcher: getOnlineSiteVisitors
  });

  useEffect(() => setIndexData(data), [data, setIndexData]);

  const siteVisitorIds = useMemo(() => {
    return Object.keys(data?.site_visitor || {});
  }, [data?.site_visitor]);

  const groupCounts = useMemo(() => {
    return siteVisitorIds.length ? [siteVisitorIds.length] : [];
  }, [siteVisitorIds.length]);

  const onSelectAll = useCallback((event) => handleSelectAll(event, siteVisitorIds), [handleSelectAll]);
  // TODO: Look into the dependencies
  useEffect(() => {
    if (refreshCounter && !isRefreshing) onReset();
  }, [onReset, refreshCounter]);

  const onCheckBoxChange = useCallback(
    (event) => {
      handleCheckBoxChange(event, siteVisitorIds);
    },
    [handleCheckBoxChange, siteVisitorIds]
  );

  const renderEmptyState = useCallback(() => <EmptyState type="live-visit" />, []);

  const renderSkeleton = useCallback((rows = 5) => <RegularTableSkeleton rows={rows} columns={12} />, []);

  const renderSiteVisitorHeader = useCallback(
    () => (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">
            <Checkbox name="all" checked={selectAll} onChange={onSelectAll} />
          </div>
          {FIELDLABELS.map((fieldLabel) => (
            <div key={fieldLabel} className="table-cell">
              {fieldLabel}
            </div>
          ))}
        </div>
      </div>
    ),
    [FIELDLABELS, onSelectAll, selectAll]
  );

  const renderSiteVisitorRow = useCallback(
    (index) => {
      const { name, attributes, channelInfo, lastSiteVisit, companyDetails } = retrieveRowInfo(siteVisitorIds[index]);

      return (
        <TableRow
          name={name}
          index={index}
          selectAll={selectAll}
          attributes={attributes}
          FIELDVALUES={FIELDVALUES}
          channelInfo={channelInfo}
          checkedItems={checkedItems}
          lastSiteVisit={lastSiteVisit}
          companyDetails={companyDetails}
          siteVisitorIds={siteVisitorIds}
          retrieveRowInfo={retrieveRowInfo}
          onCheckBoxChange={onCheckBoxChange}
          displaySiteVisitorInfo={displaySiteVisitorInfo}
          checked={checkedItems.get(attributes.id.toString())}
        />
      );
    },
    [retrieveRowInfo, siteVisitorIds, selectAll, FIELDVALUES, checkedItems, onCheckBoxChange, displaySiteVisitorInfo]
  );

  return (
    <div className="table-wrapper">
      {isRefreshing ? (
        <div className="loader-wrapper">
          <div className="lds-ring">
            <div />
            <div />
            <div />
            <div />
          </div>
        </div>
      ) : (
        <>
          <div className="table is-fullwidth is-hoverable fixed-width">
            <div className="table-body">
              <GroupedTable
                loadMore={loadMore}
                loading={isLoadingMore}
                skeleton={renderSkeleton}
                groupCounts={groupCounts}
                contentIds={siteVisitorIds}
                isReachingEnd={isReachingEnd}
                fixedItemHeight={tableRowHeight}
                noContentRenderer={renderEmptyState}
                groupContent={renderSiteVisitorHeader}
                renderContentRow={renderSiteVisitorRow}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

SiteVisitorLiveTable.defaultProps = {
  baseUrl: undefined
};

SiteVisitorLiveTable.propTypes = {
  baseUrl: PropTypes.string,
  online: PropTypes.bool.isRequired,
  canView: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  setIndexData: PropTypes.func.isRequired,
  setCallbacks: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  retrieveRowInfo: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  onReset: PropTypes.instanceOf(Object).isRequired,
  getOnlineSiteVisitors: PropTypes.func.isRequired,
  displaySiteVisitorInfo: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  pageParams: PropTypes.instanceOf(Object).isRequired,
  FIELDLABELS: PropTypes.instanceOf(Object).isRequired,
  FIELDVALUES: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getOnlineSiteVisitors })(SiteVisitorLiveTable);
