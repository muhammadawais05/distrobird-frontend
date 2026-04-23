import PropTypes from "prop-types";
import { useMemo, useEffect, useCallback } from "react";

import TableRow from "./tableRow";
import TableHeader from "./tableHeader";
import Portal from "../../components/portal";
import EmptyState from "../../components/empty";
import { tableRowHeight } from "../../lib/object";
import withCheckboxes from "../hocs/withCheckboxes";
import SegmentCreateModal from "../segments/createModal";
import LocalSlideOut from "../../components/slideOut/localSlideOut";
import QueryBuilder from "../../components/queryBuilder/queryBuilder";
import usePeopleList from "../../components/hooks/people/usePeopleList";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import useActionsBar from "../../components/hooks/people/useActionsBar";
import { useGroupsDispatchContext } from "../../components/contexts/groups";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";

const EXTRA_CLASSES = ["profile-details"];

const PeopleList = ({
  auth,
  params,
  online,
  selectAll,
  checkedItems,
  getCheckedIds,
  resetCheckboxes,
  handleSelectAll,
  organizationStat,
  selectAllDbItems,
  attrSelectorNodeId,
  headerActionsNodeId,
  handleCheckBoxChange
}) => {
  const groupsDispatch = useGroupsDispatchContext();

  const {
    data,
    filters,
    loadMore,
    filterHeight,
    filterBoxRef,
    isReachingEnd,
    isLoadingMore,
    updateFilters,
    onPersonSelect,
    attrsToDisplay,
    resourceFilters,
    renderImportModal,
    infiniteLoaderRef,
    openPersonSlideout,
    personSlideoutData,
    renderAttrSelector,
    renderActionsDropdown,
    generateCustomAttrsData,
    mergeContactSlideoutData,
    openMergeContactsSlideout
  } = usePeopleList({ auth, params, online });

  const { renderActionsBar } = useActionsBar({
    auth,
    data,
    online,
    filters,
    checkedItems,
    getCheckedIds,
    groupsDispatch,
    resetCheckboxes,
    selectAllDbItems,
    organizationStat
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

  // TODO: check this is also on all the other tables...maybe make this a hook
  useEffect(() => {
    if (selectAll) onCheckSelectAll({ target: { checked: true } });
  }, [data, selectAll, onCheckSelectAll]);

  const renderTableRow = useCallback(
    (index) => {
      const person = data.person[personIds[index]];
      const clearbitData = data.clearbit_data?.[person.attributes.clearbit_data_id];
      const defaultChannels = person.attributes.default_channel_ids.map((id) => data.channel[id]);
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
      {renderImportModal()}
      <Portal id={headerActionsNodeId}>{renderActionsDropdown()}</Portal>
      <Portal id={attrSelectorNodeId} childClass="custom-dropdown-el">
        {renderAttrSelector?.()}
      </Portal>
      <LocalSlideOut open={openPersonSlideout} extraClasses={EXTRA_CLASSES}>
        {personSlideoutData}
      </LocalSlideOut>
      <LocalSlideOut open={openMergeContactsSlideout}>{mergeContactSlideoutData}</LocalSlideOut>
      {renderActionsBar()}
      <section className="table-options-wrapper" ref={filterBoxRef}>
        <div className="table-options-group level">
          <div className="level-left filters-section transactions">
            <div className="level-item">
              <QueryBuilder
                auth={auth}
                onChange={updateFilters}
                attributes={resourceFilters}
                loadingData={resourceFilters.length === 0}
              />
            </div>
            <div className="level-item">
              {filters?.filters?.filterGroups && filters.filters.filterGroups.length > 0 && (
                <SegmentCreateModal auth={auth} validFilters online={online} filters={filters.filters} />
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
    </>
  );
};

PeopleList.defaultProps = {
  params: {}
};

PeopleList.propTypes = {
  online: PropTypes.bool.isRequired,
  params: PropTypes.instanceOf(Object),
  selectAll: PropTypes.bool.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  // resetCheckboxes: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  selectAllDbItems: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  attrSelectorNodeId: PropTypes.string.isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  headerActionsNodeId: PropTypes.string.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(PeopleList);
