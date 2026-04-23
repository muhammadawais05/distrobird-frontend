import dayjs from "dayjs";
import PropTypes from "prop-types";
import { useEffect, useCallback, useMemo } from "react";

import EmptyState from "../../components/empty";
import Checkbox from "../../components/inputs/checkbox";
import useWithSwrPages from "../../components/swr/withSwrPages";
import { tableRowHeight, getPolymorphicType } from "../../lib/object";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";

const NumberTable = ({
  auth,
  online,
  height,
  params,
  baseUrl,
  selectAll,
  checkedItems,
  resourceType,
  setIndexData,
  resourceLoader,
  canViewNumbers,
  handleSelectAll,
  resetCheckboxes,
  setActionCallbacks,
  handleCheckBoxChange
}) => {
  const fetchOn = () => {
    if (canViewNumbers) return true;

    throw new Error("cannot view numbers");
  };

  const renderEmptyState = useCallback(() => <EmptyState type="number" />, []);

  const renderSkeleton = useCallback(
    (rows = 4) => <RegularTableSkeleton rows={rows} columns={resourceType === "number" ? 6 : 4} />,
    [resourceType]
  );

  const { data, loadMore, isReachingEnd, isLoadingMore } = useWithSwrPages({
    auth,
    online,
    params,
    baseUrl,
    fetchOn,
    resource: resourceType,
    fetcher: resourceLoader,
    setCallbacks: setActionCallbacks
  });

  const numberIds = useMemo(() => {
    return Object.keys(data?.number || {});
  }, [data?.number]);

  const groupCounts = useMemo(() => {
    return numberIds.length ? [numberIds.length] : [];
  }, [numberIds.length]);

  const onSelectAll = useCallback((e) => handleSelectAll(e, numberIds), [handleSelectAll, numberIds]);
  const onCheckBoxChange = useCallback((e) => handleCheckBoxChange(e, numberIds), [handleCheckBoxChange, numberIds]);

  useEffect(() => setIndexData(data), [data, setIndexData]);

  // TODO: Add to all pages with checkboxed tables
  useEffect(() => {
    if (selectAll && Object.keys(data?.number || {}).length === 0) resetCheckboxes();
  }, [data?.number, selectAll, resetCheckboxes]);

  const renderNumberHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">
            <Checkbox name="all" checked={selectAll} onChange={onSelectAll} />
          </div>
          <div className="table-cell">Numbers</div>
          <div className="table-cell">Provisioned</div>
          <div className="table-cell">Messages</div>
          <div className="table-cell">Calls</div>
          {resourceType === "number" && <div className="table-cell">Number group</div>}
          <div className="table-cell">Assigned to</div>
        </div>
      </div>
    );
  }, [onSelectAll, resourceType, selectAll]);

  const renderNumberRow = useCallback(
    (index) => {
      const number = data.number[numberIds[index]];
      const assignableType = getPolymorphicType(number.attributes.assignable_type, false);
      const assignable = data[assignableType];

      return (
        <div key={number.id} className={`table-row ${checkedItems.get(number.id) ? "selected" : ""}`}>
          <div className="table-cell">
            <Checkbox
              _index={index}
              name={number.id}
              onChange={onCheckBoxChange}
              disabled={number.attributes.status !== "active"}
              checked={number.attributes.status !== "active" ? false : checkedItems.get(number.id) || selectAll}
            />
          </div>
          <div className="table-cell">
            {number.attributes.friendly_name || number.attributes.source}
            {number.attributes.status === "active" ? "" : ` -- ${number.attributes.status}`}
          </div>
          <div className="table-cell">{dayjs(number.attributes.created_at).format("MM/DD/YYYY")}</div>
          <div className="table-cell">0 messages</div>
          <div className="table-cell">0 calls</div>
          {resourceType === "number" && (
            <div className="table-cell">
              {number.attributes.number_group_id
                ? data.number_group[number.attributes.number_group_id.toString()]?.attributes?.name || "--"
                : "--"}
            </div>
          )}
          <div className="table-cell">
            {assignable[number.attributes.assignable_id.toString()]?.attributes?.name || "--"}
          </div>
        </div>
      );
    },
    [checkedItems, data, numberIds, onCheckBoxChange, resourceType, selectAll]
  );

  return (
    <div className="table-wrapper">
      <div className="table is-fullwidth is-hoverable" style={{ height: `calc(100vh - ${height}px)` }}>
        <div className="table-body">
          <GroupedTable
            loadMore={loadMore}
            contentIds={numberIds}
            loading={isLoadingMore}
            skeleton={renderSkeleton}
            groupCounts={groupCounts}
            isReachingEnd={isReachingEnd}
            fixedItemHeight={tableRowHeight}
            groupContent={renderNumberHeader}
            renderContentRow={renderNumberRow}
            noContentRenderer={renderEmptyState}
          />
        </div>
      </div>
    </div>
  );
};

NumberTable.propTypes = {
  online: PropTypes.bool.isRequired,
  height: PropTypes.number.isRequired,
  baseUrl: PropTypes.string.isRequired,
  selectAll: PropTypes.bool.isRequired,
  setIndexData: PropTypes.func.isRequired,
  resourceType: PropTypes.string.isRequired,
  canViewNumbers: PropTypes.bool.isRequired,
  resourceLoader: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  setActionCallbacks: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  params: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired
};

export default NumberTable;
