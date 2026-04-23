import PropTypes from "prop-types";
import { Virtuoso } from "react-virtuoso";
import { useMemo, useCallback } from "react";

import useIsClient from "../hooks/useIsClient";

const OVERSCAN = 10;

const UngroupedTable = ({
  loading,
  loadMore,
  skeleton,
  loaderRef,
  contentIds,
  getItemStyles,
  isReachingEnd,
  renderContentRow,
  noContentRenderer
}) => {
  const isClient = useIsClient();

  const getFooter = useCallback(
    () => (!isReachingEnd && loading && contentIds.length ? skeleton(1) : null),
    [loading, skeleton, isReachingEnd, contentIds.length]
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

  const components = useMemo(
    () => {
      const obj = { Footer: getFooter, EmptyPlaceholder: noContentRenderer };

      if (getItemStyles) obj.Item = getItem;

      return obj;
    },
    // NOTE: we should probably cache the external props in parent component
    [getFooter, noContentRenderer, getItemStyles, getItem]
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
        skeleton()
      ) : (
        <>
          <Virtuoso
            ref={loaderRef}
            overscan={OVERSCAN}
            components={components}
            itemContent={renderContentRow}
            totalCount={contentIds.length}
            atBottomStateChange={atBottomStateChange}
          />
        </>
      )}
    </>
  );
};

UngroupedTable.defaultProps = {
  loaderRef: undefined,
  getItemStyles: undefined,
  noContentRenderer: undefined
};

UngroupedTable.propTypes = {
  getItemStyles: PropTypes.func,
  noContentRenderer: PropTypes.func,
  loading: PropTypes.bool.isRequired,
  loadMore: PropTypes.func.isRequired,
  skeleton: PropTypes.func.isRequired,
  loaderRef: PropTypes.instanceOf(Object),
  isReachingEnd: PropTypes.bool.isRequired,
  renderContentRow: PropTypes.func.isRequired,
  contentIds: PropTypes.instanceOf(Array).isRequired
};

export default UngroupedTable;
