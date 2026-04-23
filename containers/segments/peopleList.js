import PropTypes from "prop-types";
import { useMemo, useEffect, useCallback } from "react";

import TableRow from "../people/tableRow";
import Portal from "../../components/portal";
import SegmentCreateModal from "./createModal";
import EmptyState from "../../components/empty";
import TableHeader from "../people/tableHeader";
import { tableRowHeight } from "../../lib/object";
import withCheckboxes from "../hocs/withCheckboxes";
import LocalSlideOut from "../../components/slideOut/localSlideOut";
import QueryBuilder from "../../components/queryBuilder/queryBuilder";
import usePeopleList from "../../components/hooks/segments/usePeopleList";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import useActionsBar from "../../components/hooks/segments/useActionsBar";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";

const EXTRA_CLASSES = ["profile-details"];

const PeopleList = ({
  id,
  auth,
  online,
  selectAll,
  setSegment,
  checkedItems,
  getCheckedIds,
  resetCheckboxes,
  handleSelectAll,
  selectAllDbItems,
  handleDestroyGroup,
  attrSelectorNodeId,
  headerActionsNodeId,
  handleCheckBoxChange
}) => {
  const {
    data,
    segment,
    filters,
    loadMore,
    segmentGroup,
    filterHeight,
    filterBoxRef,
    isReachingEnd,
    isLoadingMore,
    updateFilters,
    onPersonSelect,
    attrsToDisplay,
    resourceFilters,
    infiniteLoaderRef,
    personSlideoutData,
    openPersonSlideout,
    renderAttrSelector,
    renderActionsDropdown,
    generateCustomAttrsData
  } = usePeopleList({ id, auth, online, setSegment, checkedItems, getCheckedIds, resetCheckboxes, handleDestroyGroup });

  const { renderActionsBar } = useActionsBar({
    auth,
    data,
    online,
    filters,
    segment,
    checkedItems,
    getCheckedIds,
    resetCheckboxes,
    selectAllDbItems
  });

  const personIds = useMemo(() => {
    return Object.keys(data?.person || {}).reverse();
  }, [data?.person]);

  const groupCounts = useMemo(() => {
    return personIds.length ? [personIds.length] : [];
  }, [personIds.length]);

  const renderEmptyState = useCallback(() => <EmptyState type="people" />, []);
  const renderSkeleton = useCallback((rows = 4) => <RegularTableSkeleton rows={rows} columns={5} />, []);
  const onCheckSelectAll = useCallback((e) => handleSelectAll(e, personIds), [personIds, handleSelectAll]);
  const renderTableHeader = useCallback(
    () => <TableHeader selectAll={selectAll} attrsToDisplay={attrsToDisplay} onSelectAll={onCheckSelectAll} />,
    [selectAll, attrsToDisplay, onCheckSelectAll]
  );
  const onCheckBoxChange = useCallback((e) => handleCheckBoxChange(e, personIds), [personIds, handleCheckBoxChange]);

  useEffect(() => {
    if (selectAll) onCheckSelectAll({ target: { checked: true } });
  }, [data, selectAll, onCheckSelectAll]);

  const renderTableRow = useCallback(
    (index) => {
      const person = data.person[personIds[index]];
      const clearbitData = data.clearbit_data?.[person.attributes.clearbit_data_id];
      const defaultChannels = person.attributes.default_channel_ids.map((pid) => data.channel[pid]);
      return (
        <TableRow
          index={index}
          person={person}
          selectAll={selectAll}
          clearbitData={clearbitData}
          checkedItems={checkedItems}
          onPersonSelect={onPersonSelect}
          defaultChannels={defaultChannels}
          onCheckBoxChange={onCheckBoxChange}
          generateCustomAttrsData={generateCustomAttrsData}
        />
      );
    },
    [
      personIds,
      selectAll,
      data?.person,
      checkedItems,
      data?.channel,
      onPersonSelect,
      onCheckBoxChange,
      data?.clearbit_data,
      generateCustomAttrsData
    ]
  );

  return (
    <>
      <Portal id={headerActionsNodeId}>{renderActionsDropdown()}</Portal>
      <Portal id={attrSelectorNodeId}>{renderAttrSelector?.()}</Portal>
      <LocalSlideOut open={openPersonSlideout} extraClasses={EXTRA_CLASSES}>
        {personSlideoutData}
      </LocalSlideOut>
      {renderActionsBar()}
      <section className="tab-content-wrapper is-opened">
        <section className="table-options-wrapper" ref={filterBoxRef}>
          <div className="table-options-group level">
            <div className="level-left filters-section transactions">
              <div className="level-item">
                <QueryBuilder
                  auth={auth}
                  onChange={updateFilters}
                  attributes={resourceFilters}
                  initialFilters={segment?.attributes?.filters}
                  loadingData={resourceFilters.length === 0 || !segment}
                />
              </div>
              <div className="level-item">
                {filters?.filters?.filterGroups && filters.filters.filterGroups.length > 0 && (
                  <SegmentCreateModal
                    auth={auth}
                    validFilters
                    online={online}
                    resource={segment}
                    group={segmentGroup}
                    resourceType={"segment"}
                    filters={filters.filters}
                  />
                )}
              </div>
            </div>
            <div className="level-right">
              <div className="level-item" />
            </div>
          </div>
        </section>
        <div className="table-wrapper">
          <div
            style={{ height: `calc(100vh - ${filterHeight}px)` }}
            className="table fixed-width is-fullwidth is-hoverable"
          >
            <div className="table-body">
              <GroupedTable
                loadMore={loadMore}
                contentIds={personIds}
                loading={isLoadingMore}
                skeleton={renderSkeleton}
                groupCounts={groupCounts}
                isReachingEnd={isReachingEnd}
                loaderRef={infiniteLoaderRef}
                fixedItemHeight={tableRowHeight}
                groupContent={renderTableHeader}
                renderContentRow={renderTableRow}
                noContentRenderer={renderEmptyState}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

PeopleList.defaultProps = { id: undefined };

PeopleList.propTypes = {
  id: PropTypes.string,
  online: PropTypes.bool.isRequired,
  setSegment: PropTypes.func.isRequired,
  selectAll: PropTypes.bool.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  selectAllDbItems: PropTypes.bool.isRequired,
  handleDestroyGroup: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  attrSelectorNodeId: PropTypes.string.isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  headerActionsNodeId: PropTypes.string.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired
};

export default withCheckboxes(PeopleList);
