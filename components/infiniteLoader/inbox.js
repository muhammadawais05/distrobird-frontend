import PropTypes from "prop-types";
import { Virtuoso } from "react-virtuoso";
import { useMemo, useCallback } from "react";

import useIsClient from "../hooks/useIsClient";

const InboxVirtuoso = ({
  loading,
  loadMore,
  skeleton,
  loaderRef,
  contentIds,
  getItemStyles,
  alignToBottom,
  isReachingEnd,
  isReachingStart,
  renderContentRow,
  loadingIndicator,
  noContentRenderer,
  initialTopMostItemIndex
}) => {
  const isClient = useIsClient();

  const getIndicator = useCallback(
    (done) => {
      if (!done && loading && contentIds.length) return loadingIndicator ? loadingIndicator() : skeleton(1);

      return null;
    },
    [contentIds.length, loading, loadingIndicator, skeleton]
  );

  const getItem = useCallback(
    ({ children, ...props }) => {
      return (
        <div {...props} style={getItemStyles(props)}>
          {children}
        </div>
      );
    },
    [getItemStyles]
  );

  const components = useMemo(() => {
    const obj = { Item: getItem, Footer: () => getIndicator(isReachingEnd) };

    if (isReachingStart !== undefined) obj.Header = () => getIndicator(isReachingStart);

    return obj;
  }, [getIndicator, isReachingEnd, isReachingStart, getItem]);

  // NOTE: Using the top/bottom StateChange callback because start/end reached callbacks get fired only once.
  // It's possible to reset (for now) the endReached to fire again by changing the data reference but the data prop is only recognized
  // when virtuoso is not in grouped mode. In grouped mode, hoping the author will allow to reset the callbacks if
  // groupCounts reference is changed. This approach is likely a more predictable option than using stateChange which fires a lot.
  // The plan would be to have a local copy of the groupCounts and update the local reference anytime the start/end Reached is fired.
  // see https://github.com/petyosi/react-virtuoso/issues/291

  const atBottomStateChange = useCallback(
    (atBottom) => atBottom && !loading && !isReachingEnd && loadMore("bottom"),
    [loading, loadMore, isReachingEnd]
  );

  const atTopStateChange = useCallback(
    (atTop) => atTop && !loading && !isReachingStart && loadMore("top"),
    [loading, loadMore, isReachingStart]
  );

  const computeItemKey = useCallback((i) => contentIds[i], [contentIds]);

  const renderSkeleton = () => {
    // (!isReachingEnd || (isReachingStart !== undefined && !isReachingStart))
    return !isClient || (!contentIds.length && loading) ? skeleton() : undefined;
  };

  const renderView = () => {
    // NOTE: Using this here instead of the package's EmptyPlaceholder so the empty state design doesnt need to change
    return !contentIds.length && !loading ? (
      noContentRenderer()
    ) : (
      <Virtuoso
        overscan={10}
        ref={loaderRef}
        components={components}
        alignToBottom={alignToBottom}
        itemContent={renderContentRow}
        totalCount={contentIds.length}
        computeItemKey={computeItemKey}
        atBottomStateChange={atBottomStateChange}
        initialTopMostItemIndex={initialTopMostItemIndex}
        atTopStateChange={isReachingStart !== undefined ? atTopStateChange : undefined}
      />
    );
  };

  return renderSkeleton() || renderView();
};

InboxVirtuoso.defaultProps = {
  loaderRef: undefined,
  alignToBottom: false,
  isReachingStart: undefined,
  initialTopMostItemIndex: 0,
  loadingIndicator: undefined
};

InboxVirtuoso.propTypes = {
  alignToBottom: PropTypes.bool,
  isReachingStart: PropTypes.bool,
  loadingIndicator: PropTypes.func,
  loading: PropTypes.bool.isRequired,
  loadMore: PropTypes.func.isRequired,
  skeleton: PropTypes.func.isRequired,
  loaderRef: PropTypes.instanceOf(Object),
  getItemStyles: PropTypes.func.isRequired,
  isReachingEnd: PropTypes.bool.isRequired,
  initialTopMostItemIndex: PropTypes.number,
  renderContentRow: PropTypes.func.isRequired,
  noContentRenderer: PropTypes.func.isRequired,
  contentIds: PropTypes.instanceOf(Array).isRequired
};

export default InboxVirtuoso;
