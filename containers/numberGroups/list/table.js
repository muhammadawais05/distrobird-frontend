import PropTypes from "prop-types";
import { useMemo, useCallback } from "react";

import TableRow from "./tableRow";
import EmptyState from "../../../components/empty";
import Checkbox from "../../../components/inputs/checkbox";
import { tableRowHeight, getPolymorphicType } from "../../../lib/object";
import GroupedTable from "../../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../../components/skeletons/table/regularTable";

const NumberGroupTable = ({
  auth,
  data,
  online,
  height,
  loadMore,
  selectAll,
  checkedItems,
  isReachingEnd,
  isLoadingMore,
  handleSelectAll,
  toggleEditModal,
  infiniteLoaderRef,
  removeNumberGroups,
  canEditNumberGroups,
  handleCheckBoxChange,
  setSelectedNumberGroupId
}) => {
  const renderEmptyState = useCallback(() => <EmptyState type="number-group" />, []);

  const renderSkeleton = useCallback((rows = 4) => <RegularTableSkeleton rows={rows} columns={5} />, []);

  const numberGroupIds = useMemo(() => {
    return Object.keys(data?.number_group || {}).reverse();
  }, [data?.number_group]);

  const groupCounts = useMemo(() => {
    return numberGroupIds.length ? [numberGroupIds.length] : [];
  }, [numberGroupIds.length]);

  const onSelectAll = useCallback((e) => handleSelectAll(e, numberGroupIds), [handleSelectAll, numberGroupIds]);
  const onCheckBoxChange = useCallback(
    (e) => handleCheckBoxChange(e, numberGroupIds),
    [handleCheckBoxChange, numberGroupIds]
  );

  const renderNumberGroupHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">
            <Checkbox name="all" checked={selectAll} onChange={onSelectAll} />
          </div>
          <div className="table-cell">Name</div>
          <div className="table-cell">Assigned To</div>
          <div className="table-cell">Sizes</div>
          <div className="table-cell">Actions</div>
        </div>
      </div>
    );
  }, [onSelectAll, selectAll]);

  const renderNumberGroupRow = useCallback(
    (index) => {
      const numberGroup = data.number_group[numberGroupIds[index]];
      const numbersCount = numberGroup.attributes.numbers_count;
      const assignableType = getPolymorphicType(numberGroup.attributes.assignable_type, false);
      const assignable = data[assignableType][numberGroup.attributes.assignable_id.toString()];

      return (
        <TableRow
          auth={auth}
          index={index}
          online={online}
          selectAll={selectAll}
          assignable={assignable}
          numberGroup={numberGroup}
          checkedItems={checkedItems}
          numbersCount={numbersCount}
          toggleEditModal={toggleEditModal}
          onCheckBoxChange={onCheckBoxChange}
          removeNumberGroups={removeNumberGroups}
          canEditNumberGroups={canEditNumberGroups}
          setSelectedNumberGroupId={setSelectedNumberGroupId}
        />
      );
    },
    [
      data,
      auth,
      online,
      selectAll,
      checkedItems,
      numberGroupIds,
      toggleEditModal,
      onCheckBoxChange,
      removeNumberGroups,
      canEditNumberGroups,
      setSelectedNumberGroupId
    ]
  );

  return (
    <div className="table-wrapper">
      <div className="table is-fullwidth is-hoverable" style={{ height: `calc(100vh - ${height}px)` }}>
        <div className="table-body">
          <GroupedTable
            loadMore={loadMore}
            loading={isLoadingMore}
            skeleton={renderSkeleton}
            groupCounts={groupCounts}
            contentIds={numberGroupIds}
            loaderRef={infiniteLoaderRef}
            isReachingEnd={isReachingEnd}
            fixedItemHeight={tableRowHeight}
            noContentRenderer={renderEmptyState}
            groupContent={renderNumberGroupHeader}
            renderContentRow={renderNumberGroupRow}
          />
        </div>
      </div>
    </div>
  );
};

NumberGroupTable.defaultProps = { removeNumberGroups: undefined };

NumberGroupTable.propTypes = {
  online: PropTypes.bool.isRequired,
  removeNumberGroups: PropTypes.func,
  height: PropTypes.number.isRequired,
  loadMore: PropTypes.func.isRequired,
  selectAll: PropTypes.bool.isRequired,
  isReachingEnd: PropTypes.bool.isRequired,
  isLoadingMore: PropTypes.bool.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  toggleEditModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  data: PropTypes.instanceOf(Object).isRequired,
  canEditNumberGroups: PropTypes.bool.isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  setSelectedNumberGroupId: PropTypes.func.isRequired,
  infiniteLoaderRef: PropTypes.instanceOf(Object).isRequired
};

export default NumberGroupTable;
