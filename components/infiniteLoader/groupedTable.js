import PropTypes from "prop-types";
import { GroupedVirtuoso } from "react-virtuoso";
import { useMemo, useCallback } from "react";

import useIsClient from "../hooks/useIsClient";
import { tableRowHeight } from "../../lib/object";

const OVERSCAN = 10;

const GroupedTable = ({
  loading,
  loadMore,
  skeleton,
  loaderRef,
  contentIds,
  groupCounts,
  groupContent,
  isReachingEnd,
  fixedItemHeight,
  renderContentRow,
  noContentRenderer
}) => {
  const isClient = useIsClient();

  const getFooter = useCallback(
    () => (!isReachingEnd && loading && contentIds.length ? skeleton(1) : null),
    [loading, skeleton, isReachingEnd, contentIds.length]
  );

  const getItem = useCallback(({ children, ...props }) => {
    return (
      <div {...props} style={props["data-index"] === 1 ? { marginTop: 46 - tableRowHeight } : undefined}>
        {children}
      </div>
    );
  }, []);

  const components = useMemo(
    () => ({
      Item: getItem,
      Footer: getFooter,
      EmptyPlaceholder: noContentRenderer
    }),
    // NOTE: we should probably cache the external props in parent component
    [getItem, getFooter, noContentRenderer]
  );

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

  return (
    <>
      {!isClient || (!contentIds.length && !isReachingEnd) ? (
        <>
          {groupContent()}
          {skeleton()}
        </>
      ) : (
        <GroupedVirtuoso
          ref={loaderRef}
          overscan={OVERSCAN}
          components={components}
          groupCounts={groupCounts}
          groupContent={groupContent}
          itemContent={renderContentRow}
          totalCount={contentIds.length}
          fixedItemHeight={fixedItemHeight}
          atBottomStateChange={atBottomStateChange}
        />
      )}
    </>
  );
};

GroupedTable.defaultProps = {
  loaderRef: undefined,
  fixedItemHeight: undefined,
  noContentRenderer: undefined
};

GroupedTable.propTypes = {
  fixedItemHeight: PropTypes.number,
  noContentRenderer: PropTypes.func,
  loading: PropTypes.bool.isRequired,
  loadMore: PropTypes.func.isRequired,
  skeleton: PropTypes.func.isRequired,
  loaderRef: PropTypes.instanceOf(Object),
  groupContent: PropTypes.func.isRequired,
  isReachingEnd: PropTypes.bool.isRequired,
  renderContentRow: PropTypes.func.isRequired,
  contentIds: PropTypes.instanceOf(Array).isRequired,
  groupCounts: PropTypes.instanceOf(Array).isRequired
};

export default GroupedTable;
