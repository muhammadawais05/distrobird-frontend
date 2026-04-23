import PropTypes from "prop-types";
import { useRef } from "react";

import UngroupedTable from "./ungroupedTable";

const TasksTable = ({
  loading,
  loadMore,
  skeleton,
  loaderRef,
  contentIds,
  isReachingEnd,
  renderContentRow,
  noContentRenderer
}) => {
  const getItemStyles = useRef((obj) => {
    return {
      paddingLeft: "2.4rem",
      paddingRight: "2.4rem",
      paddingTop: obj["data-index"] === 0 ? "1rem" : undefined,
      paddingBottom:
        obj["data-index"] === contentIds.length - 1 ? "1rem" : undefined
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

TasksTable.defaultProps = {
  loaderRef: undefined
};

TasksTable.propTypes = {
  loading: PropTypes.bool.isRequired,
  loadMore: PropTypes.func.isRequired,
  skeleton: PropTypes.func.isRequired,
  loaderRef: PropTypes.instanceOf(Object),
  isReachingEnd: PropTypes.bool.isRequired,
  renderContentRow: PropTypes.func.isRequired,
  noContentRenderer: PropTypes.func.isRequired,
  contentIds: PropTypes.instanceOf(Array).isRequired
};

export default TasksTable;
