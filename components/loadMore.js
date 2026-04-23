import PropTypes from "prop-types";
import { useCallback, useEffect, useMemo } from "react";

import SuspenseComponent from "./suspense";
import useWithSwrPages from "./swr/withSwrPages";
import { doNothing, perPage } from "../lib/object";

const LoadMore = ({
  auth,
  onData,
  params,
  online,
  baseUrl,
  callback,
  renderRow,
  setCallbacks,
  resourceName,
  resourceLoader,
  getResourceIds,
  renderSkeleton,
  renderLoadMore,
  renderEmptyState
}) => {
  // NOTE: Just to be sure baseUrl has value
  const fetchOn = useCallback(() => baseUrl.trim() && auth.organization, [auth.organization, baseUrl]);

  const { data, loadMore, isReachingEnd, isLoadingMore, isLoadingInitialData } = useWithSwrPages({
    auth,
    onData,
    online,
    params,
    fetchOn,
    baseUrl,
    setCallbacks,
    resource: resourceName,
    fetcher: resourceLoader
  });

  const resourceIds = useMemo(() => {
    return getResourceIds ? getResourceIds(data) : Object.keys(data[resourceName] || {}).reverse();
  }, [data, resourceName, getResourceIds]);

  const renderResourceItems = useCallback(() => {
    // emptyState should only show up if there are really no items returned. Shouldn't show up on initial get.
    return resourceIds.length ? resourceIds.map((id) => renderRow(id, data)) : renderEmptyState(resourceName);
  }, [data, renderEmptyState, renderRow, resourceIds, resourceName]);

  useEffect(() => {
    if (callback) callback(isLoadingMore, data);
  }, [callback, data, isLoadingMore]);

  const renderBottom = () => {
    // NOTE: don't show this when initially loading data
    if (isLoadingMore && !isLoadingInitialData) return renderLoadMore(resourceIds.length, true);

    if (!isReachingEnd && resourceIds.length > 0 && !(resourceIds.length % (params.per_page || perPage))) {
      return <span onClick={loadMore}>{renderLoadMore(resourceIds.length, false)}</span>;
    }

    return "";
  };

  return (
    <>
      {/* NOTE: can virtualize this in the future */}
      <SuspenseComponent
        hasData
        auth={auth}
        skeleton={renderSkeleton}
        component={renderResourceItems}
        data={data && Object.keys(data).length ? data : undefined}
      />

      {renderBottom()}
    </>
  );
};

LoadMore.defaultProps = {
  params: {},
  onData: doNothing,
  callback: undefined,
  setCallbacks: doNothing,
  getResourceIds: undefined
};

LoadMore.propTypes = {
  onData: PropTypes.func,
  callback: PropTypes.func,
  setCallbacks: PropTypes.func,
  getResourceIds: PropTypes.func,
  online: PropTypes.bool.isRequired,
  baseUrl: PropTypes.string.isRequired,
  renderRow: PropTypes.func.isRequired,
  params: PropTypes.instanceOf(Object),
  resourceName: PropTypes.string.isRequired,
  resourceLoader: PropTypes.func.isRequired,
  renderSkeleton: PropTypes.func.isRequired,
  renderLoadMore: PropTypes.func.isRequired,
  renderEmptyState: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default LoadMore;
