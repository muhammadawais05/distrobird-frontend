import PropTypes from "prop-types";
import { useMemo, useEffect, useCallback } from "react";

import TableRow from "../../people/tableRow";
import Portal from "../../../components/portal";
import EmptyState from "../../../components/empty";
import TableHeader from "../../people/tableHeader";
import withCheckboxes from "../../hocs/withCheckboxes";
import { tableRowHeight, crumbsHeight } from "../../../lib/object";
import LocalSlideOut from "../../../components/slideOut/localSlideOut";
import QueryBuilder from "../../../components/queryBuilder/queryBuilder";
import GroupedTable from "../../../components/infiniteLoader/groupedTable";
import useActionsBar from "../../../components/hooks/people/useActionsBar";
import usePeopleList from "../../../components/hooks/workflows/usePeopleList";
import RegularTableSkeleton from "../../../components/skeletons/table/regularTable";

const EXTRA_CLASSES = ["profile-details"];

const Audiences = ({
  rule,
  auth,
  online,
  canRead,
  selectAll,
  checkedItems,
  getCheckedIds,
  resetCheckboxes,
  handleSelectAll,
  organizationStat,
  selectAllDbItems,
  attrSelectorNodeId,
  handleCheckBoxChange
}) => {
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
    infiniteLoaderRef,
    openPersonSlideout,
    personSlideoutData,
    renderAttrSelector,
    generateCustomAttrsData
  } = usePeopleList({ id: rule?.id, auth, online, canReadWorkflows: canRead });

  const getPersonId = useCallback(
    (rulePersonId) => data.rule_person[rulePersonId].attributes.person_id,
    [data?.rule_person]
  );

  const { renderActionsBar } = useActionsBar({
    auth,
    data,
    online,
    filters,
    getPersonId,
    checkedItems,
    getCheckedIds,
    resource: rule,
    resetCheckboxes,
    selectAllDbItems,
    organizationStat
  });

  const rulePersonIds = useMemo(() => {
    return Object.keys(data?.rule_person || {}).reverse();
  }, [data?.rule_person]);

  const groupCounts = useMemo(() => {
    return rulePersonIds.length ? [rulePersonIds.length] : [];
  }, [rulePersonIds.length]);
  const renderEmptyState = useCallback(() => <EmptyState type="workflow-audience" />, []);
  const renderSkeleton = useCallback((rows = 4) => <RegularTableSkeleton rows={rows} columns={5} />, []);
  const onCheckSelectAll = useCallback((e) => handleSelectAll(e, rulePersonIds), [rulePersonIds, handleSelectAll]);
  const renderTableHeader = useCallback(
    () => <TableHeader selectAll={selectAll} attrsToDisplay={attrsToDisplay} onSelectAll={onCheckSelectAll} />,
    [selectAll, attrsToDisplay, onCheckSelectAll]
  );
  const onCheckBoxChange = useCallback(
    (e) => handleCheckBoxChange(e, rulePersonIds),
    [rulePersonIds, handleCheckBoxChange]
  );

  useEffect(() => {
    if (selectAll) onCheckSelectAll({ target: { checked: true } });
  }, [data, selectAll, onCheckSelectAll]);

  const renderTableRow = useCallback(
    (index) => {
      const rulePerson = data.rule_person[rulePersonIds[index]];
      const person = data.person[rulePerson.attributes.person_id];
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
      selectAll,
      data?.person,
      checkedItems,
      rulePersonIds,
      data?.channel,
      onPersonSelect,
      onCheckBoxChange,
      data?.rule_person,
      data?.clearbit_data,
      generateCustomAttrsData
    ]
  );

  return (
    <>
      <Portal id={attrSelectorNodeId} childClass="custom-dropdown-el">
        {renderAttrSelector?.()}
      </Portal>
      <LocalSlideOut open={openPersonSlideout} extraClasses={EXTRA_CLASSES}>
        {personSlideoutData}
      </LocalSlideOut>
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
          </div>
          <div className="level-right">
            <div className="level-item" />
          </div>
        </div>
      </section>
      <div className="table-wrapper">
        <div
          style={{ height: `calc(100vh - ${filterHeight + crumbsHeight}px)` }}
          className="table fixed-width is-fullwidth is-hoverable"
        >
          <div className="table-body">
            <GroupedTable
              loadMore={loadMore}
              loading={isLoadingMore}
              skeleton={renderSkeleton}
              groupCounts={groupCounts}
              contentIds={rulePersonIds}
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

Audiences.defaultProps = {
  rule: undefined
};

Audiences.propTypes = {
  online: PropTypes.bool.isRequired,
  rule: PropTypes.instanceOf(Object),
  canRead: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  selectAllDbItems: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  attrSelectorNodeId: PropTypes.string.isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(Audiences);
