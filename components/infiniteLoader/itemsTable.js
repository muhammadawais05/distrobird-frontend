import PropTypes from "prop-types";
import { useRef } from "react";

import UngroupedTable from "./ungroupedTable";

const ItemsTable = ({
  loading,
  loadMore,
  skeleton,
  loaderRef,
  contentIds,
  isReachingEnd,
  renderContentRow,
  noContentRenderer
}) => {
  const getItemStyles = useRef((props) => {
    return {
      paddingRight: "2.4rem",
      paddingTop: props["data-index"] === 0 ? "2.4rem" : undefined,
      paddingBottom: props["data-index"] === contentIds.length - 1 ? "5.6rem" : "2.4rem"
    };
  });

  return (
    <UngroupedTable
      loading={loading}
      loadMore={loadMore}
      skeleton={skeleton}
      loaderRef={loaderRef}
      contentIds={contentIds}
      isReachingEnd={isReachingEnd}
      renderContentRow={renderContentRow}
      getItemStyles={getItemStyles.current}
      noContentRenderer={noContentRenderer}
    />
  );
};

ItemsTable.defaultProps = {
  loaderRef: undefined
};

ItemsTable.propTypes = {
  loading: PropTypes.bool.isRequired,
  loadMore: PropTypes.func.isRequired,
  skeleton: PropTypes.func.isRequired,
  loaderRef: PropTypes.instanceOf(Object),
  isReachingEnd: PropTypes.bool.isRequired,
  renderContentRow: PropTypes.func.isRequired,
  noContentRenderer: PropTypes.func.isRequired,
  contentIds: PropTypes.instanceOf(Array).isRequired
};

export default ItemsTable;
